// Stories from the games they play: Candy Adventure, Uni's adventure, the Mermaid's adventure, the Claw Machine, Sparkle
// Plinko (short words only), then Sparkle Match and Wishwood (later books, with a few stretch words).
import { B } from './book.js';

export const GAME_BOOKS = [
  B('candyadv', 'the {shiny} {thing}', '🍭', 'beach', `
🏖️ | the {unicorn} and the {mermaid} sit on a mat at the {beach}. it is hot.
👩👨 | mom and dad had a nap in the sun.
✨ | look! a {shiny} {thing} is in the {ocean}! it is big and red.
🧜‍♀️ | the {mermaid} {said}, "get it! get it!"
🌊 | the {unicorn} and the {mermaid} run in. it is wet!
🌀 | {oh_no}! a big {whirlpool}! it got the {unicorn}. it got the {mermaid}!
🌀 | {spin}, {spin}, {spin}! it is a big {tunnel}.
⏰☕ | a {clock}! a cup! a {teapot}! it is a mad, mad {tunnel}!
🍬 | bop! the {unicorn} and the {mermaid} sat on a big {candy}.
🐱👓 | a cat sat on a {lollipop}. it is a big tan cat.
🐱 | the cat {said}, "{welcome}! it is {candyworld}!"
🐱 | the cat {said}, "a {game} is at the {castle}. win it and get a big {prize}!"
✨ | zap! the {unicorn} has a {horn}! the {mermaid} has a fin!
🍫 | look! a {chocolate} {river}! a {chocolate} {waterfall}!
🍭 | the {unicorn} had a big bit. yum, yum, yum!
🎲 | it is the {game}! hop on the dot. bop the {dice}!
🎲 | it is a six! hop, hop, hop, hop, hop, hop!
🍯 | {oh_no}! it is {molasses}! the {mermaid} is {stuck}. sit, sit, sit.
🍬 | a {gumdrop}! the {unicorn} can hop up, up, up!
🌈 | a {rainbow} {slide}! {wheee}! it is fun!
🏰 | the {castle}! the {king} and the {queen} sit on top.
🤴 | the {king} {said}, "yes! a win! a big win!"
👸 | the {queen} {said}, "the {prize} is {candy}! a lot!"
🌀 | {zoom}! up the {tunnel}! up, up, up!
👩 | mom {said}, "get up! get up! it is hot!"
🦄🧜‍♀️ | the {unicorn} and the {mermaid} sat up. "a nap? is it a {dream}?"
🍬 | look! a big red {candy} is on the mat! {hooray}!
`),
  B('uni', '{uni} and the {castle}', '🦄', 'sky', `
🦄 | {uni} is a {unicorn}. {uni} has a big {horn}.
🦄 | {uni} {said}, "it is a big {adventure}! get set!"
🌳 | {uni} ran in the {forest}. run, run, run!
🃏 | a {card}! it is a six. hop, hop, hop, hop, hop, hop!
🌈 | a {rainbow} {slide}! {wheee}! bop!
🍦 | {uni} got an {icecream}. a red {scoop} and a yellow {scoop}.
🍒 | a {cherry} on top! {oh_no}! the {cherry} is on the {horn}! {uni} {laughs}.
✨ | look! it is {sparkle}. {sparkle} has a fun {house}.
⭐ | {sparkle} {said}, "tap the {stars}! tap, tap, tap!"
⭐ | one, two, three, six, ten {stars}! {hooray}!
🎵 | {rainbow} has a {music} {house}. tap red! tap blue! tap yellow!
🎶 | bop, bop! it is a fun {song}.
☁️ | {cloud} has a {fluffy} {hideout}. hop up! hop up!
🌧️ | {rain} has a {garden}. tap a pot. it is wet!
🌸 | a pot, a pot, a pot! {flowers}, {flowers}, {flowers}!
🌙 | the sun is not up. it is dim. the {moon} is up.
💡 | a {lamp}! tap it! it is lit. a {lamp}, a {lamp}, a {lamp}!
🏰 | look! the {rainbowcastle}! it is big and fun!
🦄 | a {unicorn} is at the {castle}. it has a big {horn} and a big {smile}.
🦄 | the {unicorn} {said}, "{hello}! it is {uni}!"
🦄 | {uni} {said}, "{uni}? {uni} is {uni}!"
🦄🦄 | two {uni}! a {twin}! {uni} and {uni} {laugh} and {laugh}.
🍦🍦 | one {icecream}, two {icecream}! yum, yum!
🏰✨ | the {castle} is lit up. {sparkles}! {sparkles}!
🦄🦄💤 | {uni} and {uni} had a nap at the {castle}.
`),
  B('mermaidlove', 'the {mermaid} {helper}', '🧜‍♀️', 'sea', `
🧜‍♀️ | the {mermaid} can zip in the {ocean}. zip, zip, zip!
🐠 | a red {fish}, a yellow {fish}, a blue {fish}. it is fun!
✨ | {sparkle} is a {mermaid}. {sparkle} is sad. sob, sob.
✨ | {sparkle} {said}, "{oh_no}! the {hairclip}! it is not on top!"
🧜‍♀️ | the {mermaid} {said}, "{let_s} look!"
🪨 | is it on a {rock}? it is not on a {rock}.
🐚 | is it in a {shell}? it is not in a {shell}.
🦀 | look! a {crab}! the {hairclip} is on the {crab}!
🦀 | the {crab} {said}, "it is a fun hat!" the {mermaid} {laughs}.
🎀 | the {crab} {gives} it up. {sparkle} {said}, "{thank_you}!"
🌈 | {rainbow} is sad. "{oh_no}! the big {shell} is not in the {house}!"
🐙 | look! an {octopus}. it has the {shell} in an {arm}!
🐙 | the {octopus} {said}, "a hug? a big hug?" hug, hug, hug!
🐚 | the {octopus} {gives} the {shell}. {rainbow} {said}, "{thank_you}!"
🐱 | {kitty} is a cat {mermaid}. {kitty} is sad. "{oh_no}! the {toyfish}!"
🔵 | {bubbles}! pop! pop! pop! the {toyfish} is in a {bubble}!
🐟 | pop! the {mermaid} got it! {kitty} {said}, "{thank_you}!"
💖 | {sparkle}, {rainbow} and {kitty} hug the {mermaid}.
💖 | a {heart}, a {heart}, a {heart}! one, two, three, ten {hearts}!
🐬 | a {dolphin} {said}, "hop on!" zip, zip! up, up, up!
🏰 | look! the {palace}! it is big and lit up.
👸 | the {queen} {said}, "{welcome}! {thank_you}, {helper}!"
🎶 | a {party} at the {palace}! bop, bop, bop!
🍰 | a big {cake}! yum, yum, yum!
🧜‍♀️💤 | the {mermaid} had a nap in a big {shell}.
`),
  B('claw', 'the {clawmachine}', '🧸', 'party', `
🎪 | look! a big {clawmachine}! it is red and yellow.
🧸 | in it is a {unicorn}, a {mermaid}, a {teddy} and a pig!
🦄 | the {unicorn} {said}, "the yellow {teddy}! get it!"
🔟 | the {unicorn} and the {mermaid} get ten {tries}. ten!
🕹️ | tap, tap, tap. the {claw} can zip. zip, zip, zip!
⬇️ | {down}, {down}, {down}. the {claw} got the {teddy}!
⬆️ | up, up, up. {oh_no}! the {teddy} {slips}! bop!
😢 | the {unicorn} is sad. sob, sob.
🧜‍♀️ | the {mermaid} {said}, "{let_s} get the pig!"
⬇️ | zip, zip! {down}, {down}! the {claw} got the pig!
⬆️ | up, up, up! the pig is in the {claw}! zip, zip!
🐷 | bop! the pig is in the {chute}! {hooray}!
🐷 | the {mermaid} {said}, "a pig! a pig! it is a fun pig!"
🦄 | the {unicorn} {said}, "the yellow {teddy}! get it! get it!"
⬇️ | zip, zip! {down}, {down}! the {claw} got it!
⬆️ | {oh_no}! it {slips} at the top! bop!
😠 | the {unicorn} is mad. "{grr}!"
🌟 | look! a {golden} {unicorn}! it is {shiny}!
🕹️ | the {unicorn} and the {mermaid} tap it. one, two, three!
⬇️ | zip! {down}, {down}, {down}! the {claw} got it!
⬆️ | up, up, up. zip, zip. it is not {slipping}!
🌟 | bop! the {golden} {unicorn} is in the {chute}! {hooray}! {hooray}!
🧸 | look! the yellow {teddy} {wobbles}. it {wobbles} and {wobbles}.
🧸 | bop! it is in the {chute}! the {unicorn} {laughs}.
🧸 | the {unicorn} {said}, "{thank_you}, {teddy}!" hug, hug, hug!
🛏️ | the {teddy}, the pig and the {golden} {unicorn} sit on the bed.
`),
  B('plinko', 'pop! {plinko}!', '🎯', 'party', `
🎯 | look! it is {plinko}! it is big and fun.
⚪ | a {ball} is at the {bottom}. it is a big {silver} {ball}.
🦄 | the {unicorn} {said}, "{pull}! {pull}! {pull}!"
🦄 | the {unicorn} {said}, "{let_go}!"
⚪ | {zoom}! the {ball} ran up, up, up!
🌈 | up the {rainbow}! it is at the top!
⚪ | bop! bop! bop! the {ball} hit a {peg}, a {peg}, a {peg}!
💥 | bam! a big {bumper}! the {ball} {bounces} up!
⭐ | a {star}! the {ball} got a {star}! zap!
⚪ | bop, bop, bop. it is in a {slot}! ten!
🧜‍♀️ | the {mermaid} {said}, "{let_s} get the {jackpot}!"
🧜‍♀️ | {pull}! {pull}! {pull}! {let_go}!
⚪ | {zoom}! bop! bam! bop! bop!
😱 | {oh_no}! it is in a {slot}. it is a one.
🧜‍♀️ | the {mermaid} is not sad. "it is fun! {let_s} get it!"
🐠 | it is the {lagoon}! {bubbles}! a red {fish} and a yellow {fish}!
⚪⚪⚪ | the {unicorn} and the {mermaid} get three {balls}!
💥 | bop! bam! bop! bam! a {ball} hit a {bumper} and a {bumper}!
⚪ | look at the {ball}! it is not in a {slot} yet. bop, bop!
🔟 | it is in! it is the {jackpot}! ten! ten! ten!
🎉 | {hooray}! {hooray}! the {unicorn} and the {mermaid} hop and hug.
🌈 | {sparkles}! a {rainbow}! it is a big win.
🐶 | a pup sat at {plinko}. the pup {said}, "yip! yip!"
🐶 | the pup {pulls} it. {let_go}! {zoom}! bop, bop, bop!
🔟 | it is the {jackpot}! the pup got ten! the pup {wags} and {wags}.
😆 | the {unicorn} and the {mermaid} {laugh}. "a pup can win!"
😴 | a nap? not yet! not yet!
🦄🧜‍♀️ | {pull}! {pull}! {let_go}! {zoom}!
`),
];

export const GAME_STRETCH = [
  B('match', 'pop, pop, pop!', '💎', 'party', `
🚪🚪 | look! two {doors}. a {unicorn} {door} and a {mermaid} {door}.
🦄 | the {unicorn} {said}, "the {unicorn} {door}!" tap!
🗺️ | a big map! ten {lands}! the {unicorn} is at land one.
💎 | look at the {gems}! red {gems}, blue {gems}, yellow {gems}!
👆 | {swap} a red one. red, red, red! pop!
💥 | pop, pop, pop! three red {gems} pop!
🎯 | pop ten red {gems}. it is the {goal}!
👆 | {swap}! blue, blue, blue! pop, pop!
👆 | {swap}! red, red, red! pop! it is six. not ten yet.
🚀 | a {rocket}! tap it! {zoom}!
🚀 | it {pops} a lot! ten red! {hooray}!
🦄 | the {unicorn} {said}, "the next {level}!"
😩 | it is a big {level}. it is not fun. the {unicorn} is {stuck}.
🦄✨ | {sparkle} is a {friend}. {sparkle} can help!
🦄✨ | {sparkle} {said}, "{let_s} pop it!" zap! pop, pop, pop!
🎉 | the {level} is at an end! {hooray}! a {charm}!
🧜‍♀️ | the {mermaid} {said}, "the {mermaid} {door}! it is fun!"
🐚 | {shells}! {pearls}! {starfish}! {swap} and pop!
🌈 | a {rainbow} {gem}! tap it! it {pops} red, blue and yellow!
💥 | bam! pop! pop! pop! the {mermaid} got it!
🏝️ | the {mermaid} is at land ten!
🎉 | a {party} {level}! pop, pop, pop! it is the best!
🦄🧜‍♀️ | the {unicorn} and the {mermaid} hug. "{let_s} {swap} and pop!"
🌙 | the {moon} is up. the {gems} can nap.
💤 | nap. it is a big, big nap.
`, true),
  B('wishwood', '{grabbit} and the net', '🐰', 'grass', `
🌳 | the {unicorn} and the {mermaid} went in a big {tree}. it is {wishwood}!
🏘️ | {wishwood} is a fun {village}. a {toy} can get up and hop!
✨ | a {firefly} {flies} up. its {tail} is lit. it is pip!
✨ | pip {said}, "{welcome}! pip can help!"
🧸 | the {unicorn} has a {teddy}. it is {buddy}. {buddy} is soft.
🐰 | look! it is {grabbit}! {grabbit} is a big {rabbit}.
🥅 | {grabbit} has a big net. {toys}, {toys}, {toys} in the net!
🐰 | {grabbit} {said}, "{gimme}! {gimme}! {gimme}!"
✨ | {grabbit} got a {toy}. {sparkle}! it is fun. pop! it is not fun.
🐰 | {grabbit} {said}, "{gimme}! {grr}!" {grabbit} is not glad.
🧸 | the {unicorn} and {buddy} sit. a {tea_party}! sip, sip!
🌟 | look! {buddy} has a {glow}! the {glow} is big and soft.
✨ | pip {said}, "hug a {toy}. it can {glow}!"
🥅 | pop! the net {bursts}! {toys}! {toys}! {toys}!
🐑 | look! it is {lulu}. {lulu} is a {lamb}. {lulu} is sad.
⛈️ | a big {storm} got the {toys}. {lulu} has not got one {toy}.
🧜‍♀️ | the {mermaid} has a {bunny}. it is a soft {bunny}.
🧜‍♀️ | the {mermaid} {said}, "{lulu}! it is a gift! hug it!"
🐑 | {lulu} {hugs} the {bunny}. {lulu} has a big {smile}.
🌟 | the {mermaid} has a {glow}! a big, big {glow}!
🐰 | {grabbit} {said}, "{grabbit} {wants} a {glow}!"
🐰 | {grabbit} {gives} {lulu} a {drum}.
🐑 | bam, bam, bam! {lulu} {laughs}.
🐰🌟 | {grabbit} has a {glow}! it is soft. it is the best!
🌟 | the {village} is lit up. it is a big, big {glow}!
🏮 | {lanterns} {float} up, up, up. {thank_you}! {thank_you}!
💤 | {buddy} {yawns}. it is a nap. hug {buddy}.
`, true),
];
