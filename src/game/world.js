// Map layout. (x, y) of a building is the centre of its base (the door).
export const WORLD = { width: 1800, height: 1300 }
export const SPAWN = { x: 900, y: 720 }

export const buildings = [
  { id: 'about', level: 'about', x: 330, y: 330, w: 190, h: 140, kind: 'house', label: 'ABOUT ME', sub: 'Level 01' },
  { id: 'skills', level: 'skills', x: 900, y: 290, w: 210, h: 130, kind: 'lab', label: 'SKILL ZONE', sub: 'Level 02' },
  { id: 'elvora', level: 'projects', project: 'elvora', x: 1360, y: 330, w: 170, h: 130, kind: 'project', label: 'ELVORA', sub: 'Level 03 · Project 01' },
  { id: 'lifeflow', level: 'projects', project: 'lifeflow', x: 1620, y: 330, w: 170, h: 130, kind: 'project', label: 'LIFEFlow', sub: 'Level 03 · Project 02' },
  { id: 'exam', level: 'projects', project: 'exam', x: 1360, y: 660, w: 170, h: 130, kind: 'project', label: 'EXAM SEATING', sub: 'Level 03 · Project 03' },
  { id: 'goway', level: 'projects', project: 'goway', x: 1620, y: 660, w: 170, h: 130, kind: 'project', label: 'GO-WAY', sub: 'Level 03 · Project 04' },
  { id: 'experience', level: 'experience', x: 330, y: 790, w: 200, h: 170, kind: 'office', label: 'EXPERIENCE ZONE', sub: 'Level 04' },
  { id: 'achievements', level: 'achievements', x: 640, y: 1140, w: 230, h: 140, kind: 'hall', label: 'ACHIEVEMENT ZONE', sub: 'Level 05' },
  { id: 'contact', level: 'contact', x: 1280, y: 1130, w: 150, h: 170, kind: 'beacon', label: 'CONTACT', sub: 'Final Level' }
]

export const paths = [
  // [x, y, width, height]
  [300, 410, 1350, 60], [870, 310, 60, 800], [300, 340, 60, 100], [1330, 340, 60, 100],
  [1590, 340, 60, 100], [300, 800, 60, 100], [300, 840, 630, 60], [1330, 670, 60, 90],
  [1590, 670, 60, 90], [900, 710, 750, 60], [610, 1160, 700, 60], [870, 1050, 60, 140]
]

export const ponds = [
  { x: 560, y: 590, w: 190, h: 120 },
  { x: 1500, y: 960, w: 220, h: 130 }
]

export const trees = [
  [110, 150], [180, 230], [110, 470], [120, 620], [130, 980], [220, 1100], [120, 1200], [380, 1180],
  [580, 190], [650, 130], [1140, 150], [1200, 260], [1730, 170], [1740, 500], [1720, 800], [1730, 1190],
  [520, 300], [1100, 600], [1180, 610], [790, 620], [480, 700], [1080, 900], [1150, 960], [420, 990],
  [1620, 1210], [1050, 1240], [800, 90], [1500, 110], [200, 700], [1440, 850]
]

// One collectible per skill, placed along the paths.
export const gemSpots = [
  [720, 440], [790, 440], [1000, 440], [1070, 440], [900, 520], [900, 600], [500, 440],
  [640, 440], [1180, 440], [1470, 440], [1040, 740], [1180, 740], [1490, 740], [900, 820],
  [900, 940], [760, 870], [600, 870], [450, 870], [780, 1190], [1040, 1190], [1150, 1190]
]
