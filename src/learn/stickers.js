// The sticker book's stickers (#47). Earned stickers live in each child's profile (profile.award); this is the catalogue:
// what each one looks like, its spoken name (clip stk_<id>), which game it belongs to (the hub's badges),
// and, for grown-ups, how. Any player on the device can earn any sticker. Secret ones (the easter eggs, #49) show as a question mark until found.
const S = (id, emoji, name, game, how, secret = false) => ({ id, emoji, name, game, how, secret });

export const STICKERS = [
  S('castle-crown', '\u{1F451}', 'Castle crown', 'candy', 'Reach the castle in Candy Adventure'),
  S('sound-catcher', '\u{1F442}', 'Sound catcher', 'candy', 'Catch four first-sound bubbles in the tunnel'),
  S('candy-counter', '\u{1F36C}', 'Candy counter', 'candy', 'Finish a counting mission in the chocolate meadow'),
  S('rainbow-castle', '\u{1F3F0}', 'Rainbow castle', 'uni', "Reach the Rainbow Castle in Uni's adventure"),
  S('house-party', '\u{1F3E1}', 'House party', 'uni', "Finish all five friends' house games"),
  S('mermaid-palace', '\u{1F531}', 'Mermaid palace', 'mermaid', 'Reach the Mermaid Palace'),
  S('kind-heart', '\u{1F49D}', 'Kind heart', 'mermaid', 'Help all three friends find what they lost'),
  S('frame-of-love', '\u{1F496}', 'Frame of love', 'mermaid', 'Fill a ten-frame with hearts'),
  S('sea-houses', '\u{1F420}', 'Sea house party', 'mermaid', "Finish all four friends' house games"),
  S('royal-feast', '\u{1F370}', 'Royal feast', 'princess', 'Serve ten dishes in Princess Kitchen'),
  S('derby-hero', '\u{1F3C6}', 'Home run hero', 'derby', 'Hit five home runs in one game'),
  S('derby-best', '\u{1F31F}', 'Best ever', 'derby', 'Beat your best number of home runs'),
  S('plinko-rainbow', '\u{1F308}', 'Rainbow jackpot', 'plinko', 'Land a ball in the x10 slot on Rainbow Plinko'),
  S('plinko-lagoon', '\u{1F41A}', 'Lagoon jackpot', 'plinko', 'Land a ball in the x10 slot on Mermaid Plinko'),
  S('plinko-super', '\u{1F4AF}', 'Super score', 'plinko', 'Score 20,000 points in one round of Sparkle Plinko'),
  S('match-unicorn-land', '\u{1F984}', 'Unicorn land', 'match', 'Finish a land behind the unicorn door in Sparkle Match'),
  S('match-mermaid-land', '\u{1F9DC}\u200D\u2640\uFE0F', 'Mermaid land', 'match', 'Finish a land behind the mermaid door in Sparkle Match'),
  S('match-unicorn-all', '\u{1F3C5}', 'Unicorn champion', 'match', 'Finish all ten unicorn lands'),
  S('match-mermaid-all', '\u{1F48E}', 'Mermaid champion', 'match', 'Finish all ten mermaid lands'),
  S('shelf-trophy', '\u{1F9E9}', 'Puzzle champ', 'shelf', 'Finish all 24 pages of a Puzzle Shelf book'),
  S('shelf-five', '\u{1F396}\uFE0F', 'Five trophies', 'shelf', 'Win five Puzzle Shelf trophies'),
  S('shelf-album', '\u{1F5BC}\uFE0F', 'Picture album', 'shelf', 'Finish ten sticker pictures for the Sticker Album'),
  S('claw-first', '\u{1F9F8}', 'First toy', 'claw', 'Win a toy in the Claw Machine'),
  S('claw-ten', '\u{1F3AA}', 'Toy shelf', 'claw', 'Have ten toys on your Claw Machine shelf'),
  S('book-first', '\u{1F4D6}', 'First book', 'books', 'Read a whole book in the Little Library'),
  S('book-all', '\u{1F41B}', 'Bookworm', 'books', 'Read every book in the Little Library'),
  // learning: every new reading or math level (only real first-try answers move a level)
  ...['\u{1F4D7}', '\u{1F4D8}', '\u{1F4D9}', '\u{1F4D5}', '\u{1F4D3}', '\u{1F4DA}'].map((e, i) => S(`reading-${i + 1}`, e, `Reading star ${i + 1}`, 'learn', `Reach reading level ${i + 1}`)),
  ...['\u{1F522}', '➕', '➖', '\u{1F51F}', '\u{1F9EE}', '\u{1F4AF}'].map((e, i) => S(`math-${i + 1}`, e, `Math star ${i + 1}`, 'learn', `Reach math level ${i + 1}`)),
  // the easter eggs: never explained, found by tapping around
  S('egg-sun', '\u{1F60E}', 'Cool sun', 'candy', 'Tap the sun on the beach five times', true),
  S('egg-cat-tail', '\u{1F36D}', 'Lollipop tail', 'candy', 'Tap the Cat four times', true),
  S('egg-dice', '\u{1F3B2}', 'Giant dice', 'candy', 'Tap the dice three more times while it rolls', true),
  S('egg-portrait', '\u{1F61B}', 'Silly twin', 'candy', 'Tap your own picture three times', true),
  S('egg-lamps', '\u{1F319}', 'Night forest', 'uni', 'Tap five lamp posts', true),
  S('egg-cherry', '\u{1F352}', 'Cherry horn', 'uni', 'Eat at three ice-cream stops in one game', true),
  S('egg-crab', '\u{1F980}', 'Waving crab', 'mermaid', 'Tap a clam', true),
  S('egg-nap', '\u{1F4A4}', 'Sleepy king', 'mermaid', 'Tap the King three times', true),
  S('egg-bat', '\u{1F987}', 'Chandelier bat', 'princess', 'Tap a chandelier', true),
  S('egg-dance', '\u{1F57A}', 'Dancing butler', 'princess', 'Serve noodles three times in one game', true),
  S('egg-moon', '\u{1F315}', 'Moon shot', 'derby', 'Hit a home run of 500 feet or more', true),
  S('egg-parade', '\u{1F389}', 'Hero parade', 'hub', 'Tap the & on the games menu', true),
];
export const sticker = (id) => STICKERS.find((s) => s.id === id);
/** every sticker can be earned by every player (the argument is kept so callers need not change) */
export const stickersFor = (_who) => STICKERS;
