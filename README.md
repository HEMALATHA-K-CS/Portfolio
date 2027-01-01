# Hema's Developer Journey

A playable 2D portfolio for Hemalatha K, built with React, Vite, Phaser 3, Motion, Lucide and LocalStorage. No backend.

## Run it
Needs Node.js 20.19 or newer.

    npm install
    npm run dev        # http://localhost:5173

## Build
    npm run build      # output in dist/
    npm run preview    # test the built site

## Controls
| Action | Keyboard | Touch |
|---|---|---|
| Move | WASD / arrows | joystick |
| Enter a building | E | E button or on-screen prompt |
| Pause | Esc / P | pause button |

## Architecture
- React owns the screens, menu, HUD and section dialogs.
- Phaser owns only the map: movement, collisions, gems and doors.
- They talk through `src/game/bus.js`; movement input is in `src/game/input.js`.

    src/
      components/   title screen, nav, HUD, dialog, touch controls
      game/         Phaser scene, map layout, drawn artwork, event bridge
      sections/     the six levels
      data/         ALL portfolio content (edit here)
      hooks/        keyboard and saved progress
      assets/       project illustrations
      styles/       CSS

## Before you share it
1. **Resume:** `public/resume.pdf` was generated from your details. Replace it with your own file (same name). Editing `src/data` does not update the PDF.
2. **Career goal:** check the sentence in `src/data/profile.js`; it was drafted for you.
3. **Project links:** fill `repoUrl` (and `liveUrl`, only if deployed) in `src/data/projects.js`.
4. **Certificates:** add images to `public/certificates/`, then set `image` in `src/data/achievements.js`.
5. **Links:** click LinkedIn and GitHub once to confirm they open your profiles.

## Upload to GitHub
Create an empty repository on github.com (no README), for example `portfolio`, then in this folder:

    git init
    git add .
    git commit -m "Add game-based portfolio"
    git branch -M main
    git remote add origin https://github.com/HEMALATHA-K-CS/portfolio.git
    git push -u origin main

## Deploy to Vercel
1. Sign in at vercel.com with GitHub.
2. Add New > Project, then import the repository.
3. Framework preset: Vite. Build command `npm run build`, output directory `dist`.
4. Click Deploy. Each later `git push` redeploys the site.
