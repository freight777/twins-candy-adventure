// The pictures that stand in for words too long to sound out yet. In a book's text a picture is written {key}; the reader shows
// the emoji (the device's own, so it is always there offline) or a small drawing, and says its name when tapped (voice line
// bk_<key>, recorded by tools/voice-bank.mjs). Pure data: src/engine/lines.js reads it too.
export const PICS = {
  unicorn: ['🦄', 'unicorn'], mermaid: ['🧜‍♀️', 'mermaid'], princess: ['👸', 'princess'], santa: ['🎅', 'Santa'],
  clouds: ['☁️', 'clouds'], cookie: ['🍪', 'cookie'], sandiego: ['🌴', 'San Diego'],
  tree: ['🎄', 'Christmas tree'], christmas: ['🎄', 'Christmas'], presents: ['🎁', 'presents'], teddy: ['🧸', 'teddy bear'], drum: ['🥁', 'drum'],
  mountain: ['🏔️', 'mountain'], singing: ['🎶', 'singing'], heart: ['❤️', 'heart'],
  dollhouse: ['🏠', 'dollhouse'], cupcake: ['🧁', 'cupcake'], paintbrush: ['🖌️', 'paintbrush'],
  axolotl: [null, 'axolotl'], snail: ['🐌', 'snail'],
  dumpling: ['🥟', 'dumpling'], squishy: [null, 'squishy'], squishies: [null, 'squishies'],
  soccerball: ['⚽', 'soccer ball'], basketball: ['🏀', 'basketball'],
  castle: ['🏰', 'castle'], dress: ['👗', 'dress'], dance: ['💃', 'dance'], crown: ['👑', 'crown'], frog: ['🐸', 'frog'],
  waves: ['🌊', 'waves'], crab: ['🦀', 'crab'], sealion: ['🦭', 'sea lion'], shell: ['🐚', 'shell'], bucket: ['🪣', 'bucket'],
  roof: ['🏠', 'roof'], sleigh: ['🛷', 'sleigh'], mouse: ['🐭', 'mouse'],
};
