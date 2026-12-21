// The Library's books, in shelf order: stories from their own games first, then the other short-word books, then the later
// books with a few 4-letter stretch words. Every word is one a reader at the end of CKLA Kindergarten Unit 5 can sound out
// (2-3 letters, short vowels) or a tricky word she knows by heart (one two three a the blue yellow look). Anything longer is a
// picture, {unicorn}, and so are the words a story needs that she cannot read yet: {said} for talking, {laughs}, {oh_no}.
// All lowercase, like their class readers. Each book is a real little story of about 25 pages: 10-15 minutes for a child
// sounding out every word. tests/books.test.js checks every word, every picture, the stretch share and the length.
import { GAME_BOOKS, GAME_STRETCH } from './stories/games.js';
import { SHORT } from './stories/short.js';
import { LATER } from './stories/later.js';

const game = (b) => ({ ...b, game: true });                                          // shelved in their own row, first
export const BOOKS = [...GAME_BOOKS.map(game), ...SHORT, ...GAME_STRETCH.map(game), ...LATER];
