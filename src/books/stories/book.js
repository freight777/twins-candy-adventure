// One book: an id, a title, a cover picture, a scene (the page colours, books.css .scene-*) and its pages, one per line:
//   art | text        art is emoji, or {key} for one of the little drawings; text is words and {pictures}
const page = (line) => { const i = line.indexOf('|'); return { art: line.slice(0, i).trim(), text: line.slice(i + 1).trim() }; };
export const B = (id, title, cover, scene, lines, stretch = false) => ({ id, title, cover, scene, stretch, pages: lines.trim().split('\n').map(page) });
