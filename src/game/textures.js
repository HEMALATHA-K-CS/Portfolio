// All art is drawn in code on canvas textures: crisp, tiny to load, easy to recolour.
const C = {
  navy: '#0b1b3a', navy2: '#17305f', blue: '#2f6bff', sky: '#8fb2ff', ice: '#dbe7ff',
  white: '#ffffff', skin: '#c98e6b', hair: '#1c1412', leaf: '#3d7f8c', leaf2: '#56a0a8'
}

const SCALE = 2 // textures are drawn at 2x and displayed at half size

function make(scene, key, w, h, draw) {
  if (scene.textures.exists(key)) return
  const texture = scene.textures.createCanvas(key, w * SCALE, h * SCALE)
  const ctx = texture.getContext()
  ctx.scale(SCALE, SCALE)
  draw(ctx)
  texture.refresh()
}

function box(ctx, x, y, w, h, color, radius = 6) {
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, radius)
  ctx.fill()
}

function oval(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)
  ctx.fill()
}

function poly(ctx, points, color) {
  ctx.fillStyle = color
  ctx.beginPath()
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
  ctx.closePath()
  ctx.fill()
}

// Character frames: direction (down, up, left, right) x step (0 idle, 1, 2)
function hero(ctx, dir, step) {
  const lift = step === 0 ? [0, 0] : step === 1 ? [3, 0] : [0, 3]
  box(ctx, 13, 39 - lift[0], 6, 10, C.navy, 2)
  box(ctx, 23, 39 - lift[1], 6, 10, C.navy, 2)
  if (dir === 'down') box(ctx, 9, 10, 24, 24, C.hair, 11) // long hair behind
  box(ctx, 11, 24, 20, 18, C.blue, 7)
  if (dir === 'down') {
    box(ctx, 18, 25, 6, 10, C.white, 2)
    box(ctx, 7, 26, 5, 12, C.blue, 3)
    box(ctx, 30, 26, 5, 12, C.blue, 3)
  }
  oval(ctx, 21, 15, 11, 11, C.skin)
  if (dir === 'down') {
    ctx.fillStyle = C.hair
    ctx.beginPath()
    ctx.ellipse(21, 12, 12, 10, 0, Math.PI, Math.PI * 2)
    ctx.fill()
    oval(ctx, 17, 17, 1.5, 2, C.navy)
    oval(ctx, 25, 17, 1.5, 2, C.navy)
  } else if (dir === 'up') {
    box(ctx, 9, 3, 24, 30, C.hair, 12)
    box(ctx, 13, 31, 16, 9, C.navy2, 4) // backpack
  } else {
    const s = dir === 'left' ? 1 : -1
    const mx = (x) => (s === 1 ? x : 42 - x)
    box(ctx, Math.min(mx(19), mx(34)), 6, 15, 27, C.hair, 8)
    ctx.fillStyle = C.hair
    ctx.beginPath()
    ctx.ellipse(21, 12, 12, 9, 0, Math.PI, Math.PI * 2)
    ctx.fill()
    oval(ctx, mx(15), 17, 1.5, 2, C.navy)
    box(ctx, mx(21) - 2.5, 27, 5, 12, C.navy2, 3)
  }
}

function building(ctx, { w, h, kind }) {
  const top = 40 // extra room for roofs
  oval(ctx, w / 2, top + h, w / 2 + 6, 10, 'rgba(11,27,58,.18)')
  const door = () => {
    box(ctx, w / 2 - 18, top + h - 44, 36, 44, C.navy, 6)
    oval(ctx, w / 2 + 9, top + h - 21, 2.5, 2.5, C.sky)
  }
  const windows = (y, count) => {
    const gap = w / count
    for (let i = 0; i < count; i++) {
      const x = gap * i + gap / 2 - 13
      if (y + 24 > top + h - 46 && Math.abs(x + 13 - w / 2) < 34) continue
      box(ctx, x, y, 26, 22, C.ice, 4)
      box(ctx, x + 12, y, 2, 22, C.sky, 0)
    }
  }
  if (kind === 'house') {
    box(ctx, 14, top + 40, w - 28, h - 40, C.white)
    poly(ctx, [[0, top + 48], [w / 2, 4], [w, top + 48]], C.navy2)
    windows(top + 66, 3)
    door()
  } else if (kind === 'lab') {
    box(ctx, 8, top + 30, w - 16, h - 30, C.white)
    ctx.fillStyle = C.blue
    ctx.beginPath()
    ctx.ellipse(w / 2, top + 32, w / 2 - 30, 52, 0, Math.PI, Math.PI * 2)
    ctx.fill()
    box(ctx, 0, top + 28, w, 12, C.navy)
    windows(top + 54, 4)
    door()
  } else if (kind === 'project') {
    box(ctx, 6, top + 6, w - 12, h - 6, C.navy2, 10)
    box(ctx, 18, top + 20, w - 36, 54, C.ice)
    box(ctx, 18, top + 20, w - 36, 12, C.blue)
    for (let i = 0; i < 3; i++) box(ctx, 30, top + 40 + i * 10, w - 90 + i * 8, 5, C.sky, 2)
    door()
  } else if (kind === 'office') {
    box(ctx, 16, 8, w - 32, h + top - 8, C.white, 8)
    box(ctx, 10, 6, w - 20, 14, C.navy)
    windows(36, 4)
    windows(74, 4)
    windows(112, 4)
    door()
  } else if (kind === 'hall') {
    box(ctx, 10, top + 36, w - 20, h - 36, C.white)
    poly(ctx, [[0, top + 40], [w / 2, 6], [w, top + 40]], C.navy)
    for (let i = 0; i < 6; i++) box(ctx, 22 + i * ((w - 60) / 5), top + 46, 16, h - 46, C.ice, 3)
    oval(ctx, w / 2, top + 14, 14, 14, C.blue)
    oval(ctx, w / 2, top + 14, 6, 6, C.white)
    door()
  } else {
    poly(ctx, [[w / 2 - 44, top + h], [w / 2 - 22, 40], [w / 2 + 22, 40], [w / 2 + 44, top + h]], C.white)
    box(ctx, w / 2 - 32, 100, 64, 18, C.blue, 2)
    box(ctx, w / 2 - 30, 22, 60, 24, C.navy)
    oval(ctx, w / 2, 34, 9, 9, C.sky)
    oval(ctx, w / 2, 12, 5, 11, C.blue)
    door()
  }
}

export function createTextures(scene, buildings) {
  for (const dir of ['down', 'up', 'left', 'right'])
    for (let step = 0; step < 3; step++)
      make(scene, `hero-${dir}-${step}`, 42, 52, (ctx) => hero(ctx, dir, step))

  buildings.forEach((b) => make(scene, `b-${b.id}`, b.w, b.h + 52, (ctx) => building(ctx, b)))

  make(scene, 'tree', 60, 78, (ctx) => {
    oval(ctx, 30, 70, 22, 7, 'rgba(11,27,58,.16)')
    box(ctx, 26, 46, 8, 24, C.navy2, 3)
    oval(ctx, 30, 34, 27, 30, C.leaf)
    oval(ctx, 23, 26, 14, 15, C.leaf2)
  })
  make(scene, 'gem', 26, 30, (ctx) => {
    poly(ctx, [[13, 1], [25, 12], [13, 29], [1, 12]], C.blue)
    poly(ctx, [[13, 1], [19, 12], [13, 29], [7, 12]], '#6c97ff')
    poly(ctx, [[13, 1], [19, 12], [7, 12]], C.ice)
  })
  make(scene, 'check', 28, 28, (ctx) => {
    oval(ctx, 14, 14, 13, 13, C.blue)
    ctx.strokeStyle = C.white
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(8, 14)
    ctx.lineTo(12.5, 18.5)
    ctx.lineTo(20, 10)
    ctx.stroke()
  })
}
