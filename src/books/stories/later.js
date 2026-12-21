// The later books: the same short words, plus a few 4-letter blend words (jump, fast, best, swim), about one word in ten.
import { B } from './book.js';

export const LATER = [
  B('hoop', 'the big {basket}', '🏀', 'gym', `
🏀 | it is {basketball}! the {unicorn} and the {mermaid} get a {ball}.
👕 | the {unicorn} has a red {jersey}. the {mermaid} has a red {jersey}.
🏟️ | the {gym} is big. the {hoop} is up, up, up!
🦄 | the {unicorn} {said}, "the {hoop} is up at the top. it is big!"
📣 | the {coach} {said}, "{bounce}, {bounce}! jump and {shoot}!"
🏀 | the {unicorn} {shoots}. bop! it hit the rim. it is not in.
🏀 | the {mermaid} {shoots}. bop! it hit the rim. it is not in!
😢 | the {unicorn} is sad. "not in! not in! it is not fun."
📣 | the {coach} {said}, "{practice}! {bounce}, {bounce}, jump and {shoot}!"
🏀 | {bounce}, {bounce}! jump and {shoot}! bop. not in.
🏀 | {bounce}, {bounce}! jump and {shoot}! bop. not in.
🏀 | {bounce}, {bounce}! jump and {shoot}! {swish}! it is in!
🎉 | the {unicorn} {said}, "it is in! yes! yes! yes!"
🏆 | it is the big {game}! a red {team} and a blue {team}.
🏃 | run, run! the blue {team} is fast. a blue kid {shoots}. it is in!
😟 | the blue {team} has six. the red {team} has not one. {oh_no}!
📣 | the {coach} {said}, "{pass} it! help a pal!"
🏀 | the {mermaid} has the {ball}. the {mermaid} {passes} it at the {unicorn}.
🏀 | the {unicorn} {bounces}. {bounce}, {bounce}. jump and {shoot}!
🏀 | {swish}! it is in! the red {team} has two!
🏀 | the {unicorn} {passes} it at the {mermaid}. jump and {shoot}. {swish}!
🎉 | the red {team} has {four}! the kids {cheer}!
⏰ | {buzz}! it is the end. the blue {team} has the win.
😊 | the {unicorn} {said}, "it is not a win. but it is fun! it is the best!"
🍕 | {pizza}! the {team} has {pizza}! the {unicorn} and the {mermaid} {high_five}!
🏀 | {bounce}, {bounce}, jump and {shoot}. {swish}! the {basket} is in!
`, true),
  B('spin', 'the {princess} can spin', '👸', 'castle', `
🏰 | it is a big {dance} {party} at the {castle}!
👸 | the {princess} has a pink {dress} and a {crown}.
👸 | the {princess} {said}, "it is a big {dance}. but the {princess} can not {dance}!"
😢 | the {princess} {trips} on the {dress}. bop! the {princess} is sad.
🦄🧜‍♀️ | the {unicorn} and the {mermaid} {said}, "the {princess} can {dance}! a {lesson}!"
🦄 | the {unicorn} {said}, "up on the {toes}, and spin!"
👸 | the {princess} {spins}. {oops}! bop! the {princess} is {down}!
😆 | the {princess} {laughs}. "a spin is fun!"
🧜‍♀️ | the {mermaid} {said}, "a step, a step, a hop!"
👸 | a step, a step, a hop! the {princess} can hop!
🦄 | the {unicorn} {said}, "{arms} up! up, up, up!"
👸 | a step, a hop, {arms} up and a spin! the {princess} {dances}!
👗 | {oh_no}! rip! a rip in the pink {dress}!
👸 | the {princess} is sad. "the {dress} has a rip! a big rip!"
🧚 | pop! a {fairy}! the {fairy} has a {wand}.
🪄 | the {fairy} {taps} the {dress}. zap! it is {all_better}!
👗 | and look! the {dress} is not pink. it is blue! it is {sparkly}!
🏰 | the {dance}! the {king} and the {queen} sit on top. {music}!
🎶 | the {princess} {said}, "a step, a hop, {arms} up and a spin!"
💃 | the {princess} {twirls} and {twirls}. it is the best!
🦄🧜‍♀️ | the {unicorn} and the {mermaid} {dance} in a big {circle}!
🤴 | the {king} {said}, "{bravo}!" the {queen} {claps}. clap, clap, clap!
👸 | the {princess} {said}, "{thank_you}! a big help!"
🎉 | the {castle} has a big {party}. {dance}, {dance}, {dance}!
😴 | the {princess} {yawns}. a big {dance}, and a big nap.
`, true),
  B('sand', 'sun and sand', '🏖️', 'beach', `
☀️ | the sun is up. it is hot at the {beach}!
🪣 | the {unicorn} has a {bucket}. the {mermaid} has a {shovel}.
🏰 | the {mermaid} {said}, "a {sandcastle}! a big, big {sandcastle}!"
🪣 | dig, dig, dig! dump the sand. pat, pat, pat!
🏰 | the {sandcastle} has a {tower}. it has two {towers}!
🐚 | the {unicorn} {said}, "{shells} on top!" a pink {shell}, a tan {shell}.
🏰 | it is the best {sandcastle}! it is big!
🌊 | {oh_no}! a big {wave}! {splash}!
🏰 | the {sandcastle} is a big wet lump.
😢 | the {unicorn} is sad. the {mermaid} is sad.
👨 | dad {said}, "a {wave} can not stop us! dig a {wall}!"
🪣 | dig, dig, dig! a big {wall}! pat, pat, pat!
🏰 | dig and dump! the {sandcastle} is up! it is big!
🌊 | a {wave}! {splash}! it hit the {wall}. the {sandcastle} is not wet!
🎉 | {hooray}! the {wall} is the best!
🦀 | look! a {crab}! the {crab} hops in the {sandcastle}.
🦀 | the {crab} {said}, "a {house}! a big {house}! {thank_you}!"
😆 | the {crab} has a {shell} hat. the {unicorn} {laughs}.
🌊 | the {mermaid} {said}, "swim! swim!" the {mermaid} {swims} in the {waves}.
🦄 | the {unicorn} {jumps} the {waves}. jump, jump, {splash}!
🍉 | mom has {watermelon}. yum! it is red and wet.
🦭 | look! a {sealion} on a {rock}! "{arf}! {arf}!"
🌅 | the sun is {down}. it is pink and red. it is {sunset}.
🦀 | the {crab} {waves}. the {crab} is in its big {house}.
🦄🧜‍♀️ | sun and sand and fun! it is the best!
`, true),
  B('santa', '{santa} and the milk', '🎅', 'night', `
🎄 | it is {christmas_eve}! the {tree} is lit up.
🧦 | the {unicorn} has a {stocking}. the {mermaid} has a {stocking}. the pup has a {stocking}!
🍪 | the {unicorn} {said}, "{santa} can get {cookies}!" one, two, three {cookies}.
🥛 | the {mermaid} got a big cup. "and milk! {santa} can sip it!"
📝 | a {note}: "{dear} {santa}, {thank_you}!"
🌙 | it is dim. the {unicorn} and the {mermaid} get in bed. {shh}!
🐶 | the pup is not in bed. the pup {sniffs}. milk!
🥛 | lap, lap, lap! the pup got the milk! the cup is {empty}!
🍪 | gulp! the pup got a {cookie}! gulp! gulp!
🐶 | the pup sits. it has milk on its {nose}. {oops}!
🌙 | the {unicorn} got up. the {mermaid} got up. tip, tip, tip.
😮 | the {unicorn} {said}, "{oh_no}! the milk! the {cookies}!"
🐶 | the pup {wags}. it has a milk {mustache}!
😆 | the {mermaid} {laughs}. "milk on the pup!"
🧜‍♀️ | the {mermaid} {said}, "{santa} has not got a {snack}! fix it!"
☕ | {cocoa}! the {unicorn} {mixes} the {cocoa}. mix, mix, mix.
🍬 | a {candy_cane} in the {cocoa}, and {marshmallows}! one, two, three!
🍪 | it is the last {cookie}. the pup did not get it!
🛏️ | the {unicorn}, the {mermaid} and the pup get in bed. {shh}!
🔔 | {jingle}! {jingle}! up on the {roof}! it is {santa}!
🎅 | {santa} {sips} the {cocoa}. "{mmm}! it is not milk. it is {cocoa}!"
🎅 | {santa} {laughs}. "{ho_ho_ho}!"
🎁 | {presents} in the {stockings}! and the pup got a {bone}!
☀️ | it is {christmas}! the {unicorn} and the {mermaid} run at the {stockings}!
📝 | a {note}: "{thank_you}! the {cocoa} is the best! {love}, {santa}"
🐶 | the pup has a big {bone}. it is a fun {christmas}!
`, true),
  B('rainbow', 'the lost {rainbow}', '🌈', 'sky', `
🌈 | a {rainbow} is up in the {sky}. it is red, {orange}, yellow, {green}, blue and {purple}.
⛈️ | a big {storm}! bam! bam! the {rainbow} is lost in the {clouds}!
🌥️ | the {storm} is at an end. the sun is up. but the {rainbow} is not up!
🦄 | the {unicorn} {said}, "the {rainbow}! is it lost?"
⬜ | look! it is the {rainbow}, but it is {white}. not red. not blue. not one {color}.
🌈 | the {rainbow} {said}, "the {colors}! the {storm} got the {colors}!"
🧜‍♀️ | the {mermaid} {said}, "{let_s} get the {colors}! it is a big hunt!"
🍎 | red! an {apple} is red. the {apple} {gives} red. zap! the {rainbow} has red!
🍊 | an {orange} {gives} {orange}. zap! the {rainbow} has {orange}!
🌻 | yellow! a {sunflower} is yellow. zap! the {rainbow} has yellow!
🐸 | {green}! a {frog} is {green}. "{ribbit}!" zap! {green}!
🫐 | blue! look at the {blueberries}! yum. zap! blue!
🍇 | {purple}! {grapes}! {grapes}! zap! the {rainbow} has {purple}!
🌈 | the {rainbow} has red, {orange}, yellow, {green}, blue and {purple}!
😟 | but the {rainbow} is not up. it is {tiny}. it is sad.
🦄 | the {unicorn} {said}, "it can not get up! help!"
🧜‍♀️ | the {mermaid} {said}, "sun and {rain}! a {rainbow} {needs} sun and {rain}!"
☀️ | the sun {said}, "the sun can help!" it is hot. it is lit.
🌧️ | a {cloud} {said}, "the {rain} can help!" drip, drip, drip.
🌈 | the {rainbow} got up! up, up, up! it is big!
🌈 | it is a big, big {rainbow}! up in the {sky}!
🦄 | the {unicorn} {said}, "hop on! hop on!"
🌈 | the {unicorn} and the {mermaid} hop on the {rainbow}. a {slide}! {wheee}!
🌈 | the {rainbow} {said}, "{thank_you}! a big {thank_you}!"
🌙 | it is dim. the {rainbow} {naps}. the {moon} is up.
`, true),
  B('pip2', 'pip is lost', '{axolotl}', 'sea', `
{axolotl} | pip the {axolotl} is in a big {pond}.
{axolotl} | pip {said}, "a big swim! get set!"
💨 | pip {swims}. swim, swim, swim! pip is fast!
🌊 | {oh_no}! a big {river}! the {river} {zooms}. pip is in the {river}!
🌊 | zip, zip, bop! pip is in a big {lake}.
😢 | pip is lost. pip is sad. "the {pond}? the {snail}? the {fish}?"
🐸 | a {frog} sat on a {lilypad}. pip {said}, "pip is lost! help!"
🐸 | the {frog} {said}, "the {pond}? it is up the {river}. hop on!"
🐸 | hop, hop, hop! pip and the {frog} hop on the {lilypads}.
🦆 | a {duck}! the {duck} {said}, "{quack}! is pip lost?"
🦆 | the {duck} {said}, "hop on! the {duck} is fast!"
🦆 | zip, zip, zip! the {duck} {zooms}. pip has a big {grin}.
🐢 | a {turtle} sat on a log. "the {pond}? up the {river}. but it is a big {waterfall}!"
🌊 | look! a {waterfall}! it is big! the {duck} can not get up it.
😟 | pip is sad. "pip can not get up!"
🔵 | look! {bubbles}! {bubbles}! {bubbles}!
🐌 | it is the {snail}! the {snail} {said}, "pip! hop on a {bubble}!"
🔵 | pip hops on a {bubble}. up, up, up the {waterfall}!
💥 | pop! pip is at the top! it is the {pond}!
🐟 | the red {fish}! the {turtle}! the {snail}! "pip! pip! pip!"
🤗 | pip {hugs} the {snail}. pip {hugs} the {fish}. a big hug!
🐸🦆 | the {frog} and the {duck} {wave}. "{goodbye}, pip!"
{axolotl} | pip {said}, "{thank_you}! {thank_you}! {thank_you}!"
🌙 | the {moon} is up. pip is in the {pond}. it is the best {pond}.
{axolotl} | pip {yawns}. a big swim, and a big nap!
`, true),
  B('party', 'the {dance} {party}', '🕺', 'party', `
🎉 | it is a {party}! a {dance} {party} at the {gym}! get set!
💡 | {lights}! red, pink, blue and yellow {lights}!
🎵 | {music}! bop, bop, bop! the {unicorn} and the {mermaid} {dance}.
🕺 | the {unicorn} can spin. {wheee}!
💃 | the {mermaid} can jump. up, up, up!
🎧 | the {dj} {said}, "{wiggle}! {wiggle}! {wiggle}!"
⚡ | {oh_no}! bop! the {lights} {go_out}! it is dim!
🔇 | the {music} is not on. {shh}.
😢 | the kids sit. it is dim. a kid {said}, "the {party} is at an end."
🧜‍♀️ | the {mermaid} {said}, "it is not! it is a dim {party}!"
🔦 | the {unicorn} got a {flashlight}. zap! it is a {spotlight}!
🌟 | the {mermaid} got {glowsticks}! pink, blue and {green}!
✨ | the kids get {glowsticks}. it is a {glow} {party}!
👏 | the kids {clap}. {clap}, {clap}, {clap}! it is a {beat}!
🥁 | the {unicorn} {taps} a can. tap, tap, bop! it is a {drum}!
🎶 | the {mermaid} {said}, "hum, hum, hum!" it is a {song}!
💃 | the kids {dance}. a spin, a jump, a {clap} and a {stomp}!
🌟 | the {glowsticks} {twirl}. it is a big {glow} {circle}!
💡 | bop! the {lights} {go_on}!
🎵 | the {music} is on! bop, bop, bop!
😆 | the kids {said}, "not the {lights}! the dim {party} is the best!"
🌙 | the {dj} {said}, "{lights_off}!" it is dim. {glowsticks} up!
🌟 | {clap}, {clap}! up, up! {dance}, {dance}!
🤗 | the {unicorn} and the {mermaid} hug. "the best {party}!"
😴 | the {unicorn} and the {mermaid} nap. it is a big {dance} nap. {shh}.
`, true),
  B('candy', 'the {candy} trip', '🍭', 'pink', `
🍭 | the {unicorn} and the {mermaid} went on a trip. a {candy} trip!
🏘️ | it is a {candy} {village}! a {gingerbread} {house}! a {gingerbread} {house}!
🍬 | the {roof} is {frosting}. the {door} is a {cookie}. yum!
🍪 | a {gingerbread} man {said}, "{welcome}! it is a big {party} at the {castle}!"
🏰 | the {castle} is up on top. a {gumdrop} {bridge} gets up on top.
🌉 | the {gumdrop} {bridge} is big and soft. hop, hop, hop!
💥 | {oh_no}! the {bridge} {wobbles}! snap!
😱 | the {bridge} is in the {chocolate} {river}! glop!
😢 | the {gingerbread} man is sad. "the {party}! it is up on top!"
🦄 | the {unicorn} {said}, "fix it! a {candy} {bridge}!"
🍭 | the {mermaid} got {candy_canes}. one, two, three, six, ten!
🍫 | the {unicorn} got {chocolate}. a big slab!
🔨 | {candy_canes} up, {chocolate} on top. tap, tap, tap!
🍬 | {gumdrops} on the {chocolate}! it is a {bridge}!
🌉 | the {bridge} is set! it is not soft. it is big!
🦄 | the {unicorn} hops on. it is not a {wobble}. {hooray}!
🏰 | the {castle}! the {candy} {king} has a big {party}!
🤴 | the {king} {said}, "a {candy} {bridge}! {thank_you}!"
🍰 | a {cake}! {lollipops}! {gummies}! yum, yum, yum!
🐻 | {gummy_bears} hop and {dance}!
😆 | a {gummy_bear} {said}, "{let_s} {dance}!" the {unicorn} {laughs}.
🍭 | the {mermaid} has a big {lollipop}. it is red and pink.
😋 | the {unicorn} has a big bit. yum! it is the best!
🎁 | the {king} {gives} the {unicorn} and the {mermaid} a big box. {candy}!
😴 | the {unicorn} and the {mermaid} nap. a {candy} {dream}. {sweet_dreams}!
`, true),
  B('sled', 'the red {sled}', '🛷', 'snow', `
❄️ | {snow}! {snow}! {snow}! the {hill} is {white}!
🛷 | dad got a sled. it is a red sled. it is fast!
🧤 | the {unicorn} has {mittens}. the {mermaid} has a {scarf}. get set!
🏔️ | up, up, up the big {hill}. it is a big {hill}!
🦄 | the {unicorn} {said}, "it is big! it is not fun!"
🧜‍♀️ | the {mermaid} {said}, "it is fun! hug and hop on!"
🛷 | one, two, three! {wheee}! {zoom}! fast, fast, fast!
😆 | the {unicorn} {laughs}. "it is fast! it is fun!"
⛄ | {oh_no}! a {snowman}! the sled can not stop!
💥 | bop! the sled hit the {snowman}! {snow} on the {unicorn}! {snow} on the {mermaid}!
⛄ | the {snowman} is not up. it is a big lump.
😆 | the {unicorn} has a {carrot} {nose}! the {mermaid} has a hat!
😢 | a kid is sad. "the {snowman}! it is not up!"
🧜‍♀️ | the {mermaid} {said}, "{sorry}! the {unicorn} and the {mermaid} can help!"
⛄ | {roll}, {roll}! a big {snowball}! pat, pat, pat!
⛄ | a big {snowball}, a {snowball} and a {tiny} {snowball}. it is a {snowman}!
🥕 | a {carrot} {nose}! two {rocks}! it has {eyes} and a big {smile}!
😊 | the kid {said}, "it is the best {snowman}! {thank_you}!"
🛷 | the kid has a sled. it is a blue sled. "a {race}?"
🛷🛷 | one, two, three! the red sled and the blue sled! {zoom}!
🏁 | it is a {tie}! the kids {laugh} and {laugh}.
☕ | dad got {cocoa}. sip, sip. it is hot. yum!
🍬 | {marshmallows} in the {cocoa}! one, two, three!
🌙 | the {moon} is up. the red sled sits. it is wet.
🦄🧜‍♀️ | the {unicorn} and the {mermaid} hug. "the red sled is the best!"
`, true),
];
