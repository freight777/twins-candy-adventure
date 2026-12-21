// Every line the games speak, keyed by id. tools/voice-bank.mjs renders each one to public/voice/<id>.mp3 with Kokoro-82M
// (Apache-2.0, runs at build time on the computer; nothing is ever sent anywhere). The games play the clip when it exists
// and fall back to the device's own voice when it doesn't, so a new line works immediately and sounds great after a render.
// Pure data, no imports: the build tool reads it too.
import { WORDS } from '../learn/words.js';
import { UNITS, SOUND_TEXT } from '../learn/code.js';
import { STICKERS } from '../learn/stickers.js';
import { PICS } from '../books/pics.js';

/** speaker -> [Kokoro voice, speed]. Different timbres, not just pitches. */
export const VOICES = {
  narrator: ['af_heart', .95], counter: ['af_heart', 1], cat: ['af_nicole', .95], queen: ['af_bella', .92], king: ['bm_george', .88],
  uni: ['af_kore', 1], sparkle: ['af_aoede', 1.02], rainbow: ['af_sarah', 1], cloud: ['af_nova', .9], rain: ['bf_isabella', .95],
  princess: ['af_aoede', .95], mom: ['bf_emma', .95], dad: ['am_michael', .95], announcer: ['am_michael', 1],
  hero: ['af_kore', 1], lucy: ['af_sky', 1.04],
};
/** the same clean-up the speech queue applies (emoji and symbols out) */
export const cleanText = (t) => String(t ?? '').replace(/[^\p{L}\p{N}\s.,!?'-]/gu, ' ').replace(/\s+/g, ' ').trim();
const slug = (t) => cleanText(t).toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 32);
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36).slice(-5); }
/** the clip id for a sentence said by a speaker (so say('Time to go home!', 'king') finds king_time_to_go_home_xxxxx) */
export const storyId = (who, text) => `${who}_${slug(text)}_${hash(who + '|' + cleanText(text))}`;

export const LINES = {};
const add = (id, text, who = 'narrator', extra = {}) => { LINES[id] = { text, who, ...extra }; };
const story = (who, ...texts) => texts.forEach((t) => add(storyId(who, t), t, who));

// ---------------------------------------------------------------- numbers, colours, letters, sounds, words
const NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
NUM.forEach((w, i) => add(`n_${i}`, w, 'counter'));
for (let i = 21; i <= 30; i++) add(`n_${i}`, i === 30 ? 'thirty' : `twenty-${NUM[i - 20]}`, 'counter');
['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'pink'].forEach((c) => add(`c_${c}`, c, 'counter'));
/** letter NAMES (CKLA Unit 6+) */
const NAME = { a: 'ay', b: 'bee', c: 'see', d: 'dee', e: 'ee', f: 'eff', g: 'jee', h: 'aitch', i: 'eye', j: 'jay', k: 'kay', l: 'el', m: 'em', n: 'en', o: 'oh', p: 'pee', q: 'cue', r: 'ar', s: 'ess', t: 'tee', u: 'you', v: 'vee', w: 'double you', x: 'ex', y: 'why', z: 'zee' };
Object.entries(NAME).forEach(([l, say]) => add(`name_${l}`, say, 'counter'));
/**
 * letter SOUNDS, rendered from phonemes (IPA) so the voice says /m/ and not "em". Continuants are held, stops get the
 * shortest possible vowel and are clipped (maxMs) — the way kindergarten teachers say them.
 */
const IPA = {
  m: 'mːːː', a: 'æː', t: 'tʰə', d: 'də', o: 'ɑː', c: 'kə', g: 'ɡə', i: 'ɪː', n: 'nːːː', h: 'hə', s: 'sːːː', f: 'fːːː', v: 'vːːː', z: 'zːːː', p: 'pʰə', e: 'ɛː',
  b: 'bə', l: 'lːːː', r: 'ɹːːː', u: 'ʌː', w: 'wə', j: 'dʒə', y: 'jə', x: 'ks', k: 'kə', ch: 'tʃə', sh: 'ʃːːː', th: 'θːːː', qu: 'kwə', ng: 'ŋːːː',
  ff: 'fːːː', ll: 'lːːː', ss: 'sːːː', zz: 'zːːː', ck: 'kə', ee: 'iːː', a_e: 'eɪ', i_e: 'aɪ', o_e: 'oʊ', u_e: 'juː',
};
const STOPS = new Set(['t', 'd', 'c', 'g', 'h', 'p', 'b', 'w', 'j', 'y', 'k', 'ch', 'qu', 'ck']);
Object.keys(SOUND_TEXT).forEach((s) => add(`snd_${s}`, SOUND_TEXT[s], 'counter', { ipa: IPA[s], maxMs: STOPS.has(s) ? 300 : 900 }));
/** every decodable word, every Tricky Word ("a" and "I" need phonemes so they aren't read as letter names) */
const WORD_IPA = { a: 'ə', I: 'aɪ' };
const words = new Set([...Object.values(WORDS).flat(), ...UNITS.flatMap((u) => u.tricky)]);
words.forEach((w) => add(`w_${w.toLowerCase() === 'i' ? 'I' : w}`, w, 'counter', WORD_IPA[w] ? { ipa: WORD_IPA[w] } : {}));

// ---------------------------------------------------------------- question phrases (reading #13, math #14, help #15)
const P = (id, text, who = 'narrator') => add(id, text, who);
P('which_starts_with', 'Which one starts with'); P('listen', 'Listen.'); P('which_word_says', 'Which word says'); P('read_the_word_tap_picture', 'Read the word. Then tap the picture!');
P('find_the_word', 'Find the word'); P('find_the_letter', 'Find the letter'); P('it_says', 'It says'); P('this_is', 'This is'); P('this_word_says', 'This word says'); P('the_word_says', 'The word says');
P('starts_with', 'starts with'); P('say_it_with_me', 'Say it with me!');
P('how_many', 'How many?'); P('how_many_tap_each', 'How many? Tap each one to count!'); P('which_has_more', 'Which has more?'); P('which_has_fewer', 'Which has fewer?');
P('is_more', 'is more!'); P('is_fewer', 'is fewer!'); P('story_has', 'The princess has'); P('story_brings', 'and the cook brings'); P('story_eats', 'She eats');
P('here_are', 'Here are'); P('more', 'more.'); P('how_many_now', 'How many now?'); P('how_many_left', 'How many are left?'); P('plus', 'plus'); P('take_away', 'take away'); P('is', 'is'); P('and', 'and'); P('make', 'make');
P('and_how_many_more_make_ten', 'and how many more make ten?'); P('and_how_many', 'and how many?'); P('ten_and', 'Ten and'); P('which_is_farther', 'Which one went farther?');
P('yes_great', 'Yes! Great job!', 'counter'); P('you_got_it', 'You got it!', 'counter'); P('thats_it', "That's it!", 'counter'); P('hmm_try_again', 'Hmm, try again!', 'counter');
P('tap_the_one_that', 'Tap the one that is bouncing!', 'counter'); P('lets_count', "Let's count together!", 'counter'); P('well_done', 'Well done!', 'counter'); P('wow', 'Wow!', 'counter');
for (let i = 1; i <= 10; i++) add(`cat_n_${i}`, NUM[i], 'cat');
P('cat_can_you_eat', 'Can you eat', 'cat'); P('cat_candies', 'candies?', 'cat'); P('cat_you_did_it', 'You did it!', 'cat');
P('catch_the', 'Catch the'); P('things', 'things!');
P('pick_a_card', 'Pick a card!', 'counter');
P('bedtime_soon', "It's getting late. Time for sleep soon!");
// the Library: the name of each picture that stands in for a long word (said when it is tapped), and the page turns
Object.entries(PICS).forEach(([k, [, name]]) => add(`bk_${k}`, name, 'counter'));
P('bk_the_end', 'The end!'); P('bk_you_read_it', 'You read the whole book!');
P('new_sticker', 'A new sticker!'); STICKERS.forEach((s) => add(`stk_${s.id}`, `${s.name}!`, 'narrator'));
P('which_cookie_is', 'Which cookie is a'); ['circle', 'triangle', 'square', 'rectangle', 'hexagon'].forEach((s) => add(`shape_${s}`, s, 'counter'));
P('find_shape_with', 'Find the shape with'); P('sides', 'sides.');
P('home_runs', 'home runs!', 'announcer'); P('home_run', 'home run!', 'announcer'); P('one_more_than_last', 'One more than last time!', 'announcer'); P('new_best', "That's your best ever!", 'announcer');
P('that_one_farther', 'That one went farther!', 'counter');
P('which_more_juice', 'Which glass has more juice?'); P('which_less_juice', 'Which glass has less juice?');
P('more_juice', 'That one has more!', 'counter'); P('less_juice', 'That one has less!', 'counter');
P('full_frame_love', 'Ten hearts! A full frame of love!', 'hero');
P('ice_make', "Let's make an ice cream with", 'uni'); P('ice_scoops', 'scoops!', 'uni'); P('ice_strawberry', 'strawberry', 'uni'); P('ice_lemon', 'lemon scoops!', 'uni');
P('ice_eat', 'Tap the ice cream to eat it!', 'uni');
P('you_caught', 'You caught'); P('stars_in_tunnel', 'stars in the tunnel!'); P('yum_count_done', 'Yummy! All for you!', 'queen'); P('sparkle_dice', 'Sparkle dice! Roll three or more!');

// ---------------------------------------------------------------- the story lines, exactly as the games pass them to say()/bubble()
// Candy Adventure
story('narrator', 'Your turn!', 'Something shiny in the water!', "Let's race to the castle!", 'Wiggle wiggle... free!', 'Sparkle dice! Big roll!', 'Oops! Next time!',
  'Gumdrop jump!', 'Rainbow trail!', 'Sugar rush! Roll again!', 'Licorice slide!', 'Oh no, sticky molasses! Stuck for a turn.', 'You made it to the castle!',
  'You both made it!', 'Gumdrop jump! Bounce ahead three!', 'Rainbow trail! Zoom way ahead!', 'Licorice slide! Whee, back you go!', 'Sticky molasses! You get stuck for a turn!',
  'The castle!', 'Tap candy to eat it!', 'Yum yum!', 'Ready to play Candyland?', 'Giggle giggle giggle!', 'You did it!', 'Find the word.', 'Read the word. Then tap the picture!');
story('counter', 'Yes! Great job!', 'You got it!', 'Not quite. Try again!', ...NUM.slice(1, 7).map((w) => `${w}!`), ...NUM.slice(1, 7));
story('cat', 'Hello, you two! Welcome to Candy Land!', "Let's play a game of Candyland!", 'Win, and you get a lifetime supply of candy!', 'First, you must become your characters!',
  'Tap the twins to transform!', "You're a unicorn!", "You're a mermaid!", 'The candy room awaits!', 'Walk through the big doors!');
story('king', 'Congratulations, you two!', 'Time to go home!');
story('queen', 'Your candy is on its way to your house!', 'Wake up, sleepyheads!', 'Look! Candy, presents and toys are here!');
// Uni's Blast Awesome Adventures
story('uni', "Let's go on an adventure, Uni!", 'Rainbow slide!', 'Yummy ice cream!', 'The Rainbow Castle! We made it!', 'Whoa! Another unicorn named Uni!', "Hi! I'm Uni too! We have the same name!",
  'You did it, Uni! You made it to the castle!', 'Meet your twin at the castle first!', 'Wait for Uni to stop first!', 'You did it! Great job!', 'Uni!', 'Pick a card first!',
  'strawberry', 'vanilla', 'chocolate', 'mint', 'lemon', 'grape',
  ...['Sparkle', 'Rainbow', 'Cloud', 'Rain'].flatMap((n) => [`${n} joins the adventure!`, `Meet ${n} on the path first!`, `${n}!`]),
  "Welcome to Sparkle's Sparkle Studio! Tap the sparkle stars!", "Welcome to Rainbow's Music House! Tap every color to play music!", "Welcome to Cloud's Fluffy Hideout! Tap the glowing cloud to hop up!",
  "Welcome to Rain's Garden Room! Tap a flower pot to water it!", "Welcome to Uni's Ice Cream Parlor! Tap the flavors to build an ice cream!");
story('sparkle', "Hi Uni! I'm Sparkle! Let's sparkle together!", "Hi! I'm Sparkle! Let's shine together!");
story('rainbow', "Hello Uni! I'm Rainbow! I love all the colors!", "Hello! I'm Rainbow! I love every color!");
story('cloud', "Hi Uni! I'm Cloud. I'm soft and fluffy!");
story('rain', "Hi Uni! I'm Rain. Splish splash!");
story('cat', "Hi! I'm Kitty! Let's swim and play!");
story('king', 'Welcome, brave Uni! You made it to the Rainbow Castle!', 'A lifetime supply of Uni treats!', 'Welcome to the Mermaid Palace! Thank you for spreading so much love.',
  'A lifetime supply of hair clips, toys, mermaid pets, and candy!');
story('queen', 'Your kindness sparkles like magic! We have a gift for you!', 'You and your friends are so kind. We have gifts for you!');
// Mermaid Love Adventure
story('hero', "Let's go on a mermaid adventure!", 'A dolphin ride!', 'A shiny pearl!', 'The Mermaid Palace! We made it!', 'Lucy!', 'The King!', 'The Queen!',
  'Wait for the mermaid to stop first!', 'Pick a card first!', 'Meet Lucy at the palace first!',
  ...['Sparkle', 'Rainbow', 'Kitty'].flatMap((n) => [`${n} joins the adventure!`, `${n}!`, `Meet ${n} on the path first!`]),
  'You gave Sparkle her hair clip!', 'You gave Rainbow her pretty shell!', 'You gave Kitty her toy fish!', 'You did it! Great job!',
  "Welcome to Sparkle's Shell Salon! Tap the hair clips to put them in her hair!", "Welcome to Rainbow's Coral Band! Tap every color to play music!",
  "Welcome to Kitty's Fish Cafe! Give each fish one treat!", "Welcome to Lucy's Bubble Room! Pop the bubbles!");
story('lucy', "It's me, Lucy! We're twins!");
story('uni', 'Welcome back! I missed you!', 'Look! Something new today!', "Let's keep going!");
story('hero', 'Welcome back! I missed you!', 'Look! Something new today!', "Let's keep going!");
story('cat', 'Hi Uni! I was having a catnap!');
story('sparkle', 'Oh no! I lost my hair clip! Can you help me find it?', "Thank you! You're so kind!");
story('rainbow', 'Oh no! I lost my pretty shell! Can you help me find it?', "Thank you! You're so kind!");
story('cat', 'Oh no! I lost my toy fish! Can you help me find it?', "Thank you! You're so kind!");
// Uni & Mermaid cards: "Red!" / "Double red!"
['red', 'purple', 'yellow', 'blue', 'orange', 'green'].forEach((c) => story('counter', `${c}!`, `Double ${c}!`));
// Home Run Derby
story('counter', 'Play ball!', 'Home run!');
story('announcer', 'Play ball!', 'Home run!', 'Almost! Try again!', 'Great game!', 'Home run hero!', 'Here comes the pitch!', 'Left!', 'Right!');
// Sparkle Plinko (the lines live in src/plinko/boards.js THEMES[..].lines)
story('uni', 'Pull it down and let go!', 'Jackpot! Times ten!', 'Rainbow magic! Three balls!', 'Bonus ball!', 'Last ball!', 'Double points!', 'Up, up in the cloud!', 'Great game!', 'A new high score!');
story('hero', 'Pull it down and let go!', 'Jackpot! Times ten!', 'Trident magic! Three balls!', 'Bonus ball!', 'Last ball!', 'Double points!', 'Up, up in the bubble!', 'Great game!', 'A new high score!');
// Mom and Dad
story('mom', "Girls! Don't go too far!", 'Wake up, sleepyheads!', 'Look! Candy, presents and toys are here!', 'Have fun, girls!');
story('dad', 'Look at you two!', 'Great swimming!');
// Princess Kitchen
story('princess', 'Try again!', 'Thank you!', 'A royal feast! Ten dishes!', 'Again?',
  "I'd like a bowl of noodles, please!", "I'd like a pupusa, please!", "I'd like a popsicle, please!", "I'd like bread with butter, please!",
  'Yummy noodles! Thank you!', 'Yummy pupusas! Thank you!', 'Yummy popsicle! Thank you!', 'Yummy bread with butter! Thank you!',
  "Cookie time! Let's cut some cookies!", 'Juice time! Which glass is for me?', 'Ding dong! Eggs for a cake!',
  'Yummy cookies! Thank you!', 'Yummy juice! Thank you!', 'Yummy cake! Thank you!');
// Sparkle Match: each door's friend speaks its own lines (src/match/themes.js): lessons, help, praise, the lands
import { THEMES as MATCH, lessonOne } from '../match/themes.js';
for (const t of Object.values(MATCH)) {
  story(t.voice, ...t.short.map((_, k) => lessonOne(t, k)), ...Object.values(t.lines.lesson), ...t.lines.help, ...t.lines.praise, ...t.lines.win,
    `${t.door.title}!`, "Let's go!", 'A new charm!', 'A new friend!', ...t.lands.flatMap((l) => [`${l.name}!`, `You finished ${l.name}!`]));
}
// Puzzle Shelf: every word on a page is spoken when tapped (§3 voice.js) — hidden-picture words, sticker pictures, book names,
// the buttons (said the first three times they are tapped), and each page type's one-line introduction
import { THEMES as SHELF, ispyObjects, stickerWord } from '../shelf/themes.js';
{
  const words = new Set();
  for (const id of Object.keys(SHELF)) { ispyObjects(id).forEach((o) => words.add(o.word)); SHELF[id].stickers.forEach((n) => words.add(stickerWord(n))); }
  story('announcer', ...words);
  story('announcer', 'Home', 'Next page', 'Book', 'Help', 'Keep going', 'Sticker Album', 'Black and white', 'Colour', 'Look closely', 'You found it!', 'Great job!', 'You did it!',
    'A new trophy!', 'Find these things!', 'Put each sticker on its letter!', ...Object.values(SHELF).flatMap((t) => [t.line, `${t.title} Mazes`, `${t.title} Hidden Pictures`, `${t.title} Sticker by Letter`]));
}
// Puzzle Shelf's Score Spy (§9): a clue is said in parts — "Find the game where the" + "Otters" + "scored" + "24" — so every
// part is a clip: the clue openings, the house league's team names and the numbers 0–120. His own teams' names are not here
// (they stay on the iPad): a clue with one of them is said whole by the device voice.
import { HOUSE } from '../shelf/sports/teams.js';
import { clueText, findA } from '../shelf/sports/scorespy.js';
story('announcer', 'Score Spy', 'Find the scores!', 'Real games from last night!', 'Find the', 'Find a', 'Find an', 'Find the game where the', 'scored', 'Which team beat the', 'Who won by', 'Find a tie!',
  'Find the highest score on the wall!', 'Find the lowest score on the wall!', 'Find the game with the most points altogether!',
  ...HOUSE.map((t) => t.nick), ...Array.from({ length: 121 }, (_, n) => String(n)));
// …and the common clues whole, so they sound like one sentence: every house team's "Find the …" and "Which team beat the …?",
// every number's "Find a …", every margin's "Who won by …?" (clueText in sports/scorespy.js writes them the same way)
story('announcer', ...HOUSE.flatMap((t) => [clueText({ kind: 'team', words: ['Find the', t.nick] }), clueText({ kind: 'beat', words: ['Which team beat the', t.nick] })]),
  ...Array.from({ length: 121 }, (_, n) => clueText({ kind: 'number', words: [findA(n), n] })), ...Array.from({ length: 30 }, (_, d) => clueText({ kind: 'wonBy', words: ['Who won by', d + 1] })));
