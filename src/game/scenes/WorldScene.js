import Phaser from 'phaser'
import { bus } from '../bus'
import { readDirection, resetInput } from '../input'
import { createTextures } from '../textures'
import { WORLD, SPAWN, buildings, paths, ponds, trees, gemSpots } from '../world'
import { allSkills } from '../../data/skills'

const SPEED = 240
const REACH = 70
const FONT = '"Space Grotesk Variable", system-ui, sans-serif'

export default class WorldScene extends Phaser.Scene {
  // initial: { position, collected, visited }
  constructor(initial) {
    super('world')
    this.initial = initial
  }

  create() {
    createTextures(this, buildings)
    this.facing = 'down'
    this.nearby = null
    this.lastSave = 0
    this.physics.world.setBounds(20, 20, WORLD.width - 40, WORLD.height - 40)
    this.drawGround()

    this.solids = this.physics.add.staticGroup()
    this.checks = {}
    this.buildBuildings()
    this.buildNature()

    const start = this.initial.position || SPAWN
    this.player = this.physics.add.image(start.x, start.y, 'hero-down-0').setScale(0.5 * 1.15)
    // body size is in texture pixels: a small box around the feet
    this.player.body.setSize(40, 24).setOffset(22, 78)
    this.player.setCollideWorldBounds(true)
    this.physics.add.collider(this.player, this.solids)

    this.buildGems()

    this.cameras.main.setBounds(0, 0, WORLD.width, WORLD.height)
    this.cameras.main.startFollow(this.player, true, 0.12, 0.12)
    this.fit()
    this.scale.on('resize', this.fit, this)

    const off = [
      bus.on('ui:pause', () => {
        resetInput()
        this.savePosition()
        this.scene.pause()
      }),
      bus.on('ui:resume', () => this.scene.resume()),
      bus.on('ui:visited', (visited) => this.showChecks(visited)),
      bus.on('ui:restart', () => this.restart())
    ]
    this.events.once('shutdown', () => off.forEach((fn) => fn()))
    this.events.once('destroy', () => off.forEach((fn) => fn()))

    this.showChecks(this.initial.visited)
    bus.emit('game:ready')
  }

  fit() {
    const { width, height } = this.scale
    const zoom = Phaser.Math.Clamp(Math.min(width / 1000, height / 700), 0.68, 1.3)
    // never zoom out so far that the map is smaller than the screen
    this.cameras.main.setZoom(Math.max(zoom, width / WORLD.width, height / WORLD.height))
  }

  drawGround() {
    const g = this.add.graphics().setDepth(-10)
    g.fillStyle(0xe6eefb).fillRect(0, 0, WORLD.width, WORLD.height)
    g.fillStyle(0xd7e3f7)
    for (let x = 30; x < WORLD.width; x += 60)
      for (let y = 30; y < WORLD.height; y += 60) g.fillCircle(x + ((y / 60) % 2) * 30, y, 2.5)
    g.fillStyle(0xc4d5f4)
    paths.forEach(([x, y, w, h]) => g.fillRoundedRect(x - 5, y - 5, w + 10, h + 10, 22))
    g.fillStyle(0xffffff)
    paths.forEach(([x, y, w, h]) => g.fillRoundedRect(x, y, w, h, 18))
    g.fillCircle(900, 740, 90)
    g.lineStyle(4, 0x2f6bff, 0.6).strokeCircle(900, 740, 68)
    g.lineStyle(20, 0x0b1b3a, 1).strokeRect(0, 0, WORLD.width, WORLD.height)
    ponds.forEach((p) => {
      g.fillStyle(0x8fb2ff).fillRoundedRect(p.x - 6, p.y - 6, p.w + 12, p.h + 12, 50)
      g.fillStyle(0x5f8ff5).fillRoundedRect(p.x, p.y, p.w, p.h, 46)
      g.lineStyle(3, 0xdbe7ff, 0.8)
      g.lineBetween(p.x + 40, p.y + 40, p.x + 90, p.y + 40)
      g.lineBetween(p.x + 90, p.y + 80, p.x + 150, p.y + 80)
    })
    this.label(900, 660, "HEMA'S DEVELOPER JOURNEY", 18, '#0b1b3a', -5)
    this.label(1490, 90, 'PROJECT WORLD', 24, '#1f55d6', -5)
  }

  label(x, y, text, size, color, depth, background) {
    return this.add
      .text(x, y, text, {
        fontFamily: FONT, fontSize: `${size}px`, fontStyle: 'bold', color,
        backgroundColor: background, padding: background ? { x: 10, y: 5 } : undefined
      })
      .setOrigin(0.5)
      .setResolution(2)
      .setDepth(depth)
  }

  addSolid(x, y, w, h) {
    const zone = this.add.zone(x, y, w, h)
    this.physics.add.existing(zone, true)
    this.solids.add(zone)
  }

  buildBuildings() {
    buildings.forEach((b) => {
      this.add.image(b.x, b.y, `b-${b.id}`).setOrigin(0.5, (b.h + 40) / (b.h + 52)).setScale(0.5).setDepth(b.y)
      this.addSolid(b.x, b.y - b.h / 2, b.w - 16, b.h)
      this.label(b.x, b.y - b.h - 68, b.label, 16, '#ffffff', 2000, '#0b1b3a')
      this.label(b.x, b.y - b.h - 44, b.sub, 13, '#1f55d6', 2000, '#ffffff')
      this.checks[b.id] = this.add.image(b.x + b.w / 2 - 6, b.y - b.h + 8, 'check').setScale(0.5).setDepth(2001).setVisible(false)
    })
  }

  buildNature() {
    trees.forEach(([x, y]) => {
      this.add.image(x, y, 'tree').setOrigin(0.5, 0.9).setScale(0.5).setDepth(y)
      this.addSolid(x, y - 8, 22, 16)
    })
    ponds.forEach((p) => this.addSolid(p.x + p.w / 2, p.y + p.h / 2, p.w, p.h))
  }

  buildGems() {
    this.gems = this.physics.add.staticGroup()
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    allSkills.forEach((skill, i) => {
      if (this.initial.collected.includes(skill)) return
      const [x, y] = gemSpots[i % gemSpots.length]
      const gem = this.gems.create(x, y, 'gem').setScale(0.5).setDepth(y)
      gem.body.setSize(26, 30)
      gem.body.position.set(x - 13, y - 15)
      gem.skill = skill
      if (!still) this.tweens.add({ targets: gem, y: y - 6, duration: 900, yoyo: true, repeat: -1, ease: 'Sine.inOut', delay: i * 70 })
    })
    this.physics.add.overlap(this.player, this.gems, (_, gem) => {
      this.tweens.killTweensOf(gem)
      const text = this.label(gem.x, gem.y - 20, `+ ${gem.skill}`, 16, '#0b1b3a', 3000, '#ffffff')
      this.tweens.add({ targets: text, y: text.y - 40, alpha: 0, duration: 1100, onComplete: () => text.destroy() })
      bus.emit('game:collect', gem.skill)
      gem.destroy()
    })
  }

  showChecks(visited) {
    buildings.forEach((b) => this.checks[b.id].setVisible(visited.includes(b.project || b.level)))
  }

  restart() {
    resetInput()
    this.initial = { position: null, collected: [], visited: [] }
    this.scene.restart()
  }

  savePosition() {
    bus.emit('game:position', { x: Math.round(this.player.x), y: Math.round(this.player.y) })
  }

  update(time) {
    const { x, y } = readDirection()
    this.player.setVelocity(x * SPEED, y * SPEED)
    const moving = Math.hypot(x, y) > 0.1
    if (moving) this.facing = Math.abs(x) > Math.abs(y) ? (x < 0 ? 'left' : 'right') : y < 0 ? 'up' : 'down'
    const step = moving ? 1 + (Math.floor(time / 160) % 2) : 0
    this.player.setTexture(`hero-${this.facing}-${step}`)
    this.player.setDepth(this.player.y + 20)

    let best = null
    let bestDistance = REACH
    buildings.forEach((b) => {
      const d = Phaser.Math.Distance.Between(this.player.x, this.player.y, b.x, b.y + 22)
      if (d < bestDistance) {
        best = b.id
        bestDistance = d
      }
    })
    if (best !== this.nearby) {
      this.nearby = best
      bus.emit('game:nearby', best)
    }

    if (time - this.lastSave > 600) {
      this.lastSave = time
      this.savePosition()
    }
  }
}
