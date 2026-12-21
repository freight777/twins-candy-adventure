// The Library's books. Every word is one a reader at the end of CKLA Kindergarten Unit 5 can sound out (2-3 letters, short
// vowels) or a tricky word she knows by heart (one two three a the blue yellow look). Anything longer is a picture: {unicorn}.
// Books marked stretch come later and use a few 4-letter blend words (stop, jump), about one word in ten.
// All lowercase, like their class readers. Each book is about 25 pages, 10-15 minutes for a child sounding out every word.
// tests/books.test.js checks every word, every picture, the stretch share and the length.
//   scene: the page colours (books.css .scene-*)   each page line is  art | text   (art: emoji, or {key} for a drawing)
const page = (line) => { const i = line.indexOf('|'); return { art: line.slice(0, i).trim(), text: line.slice(i + 1).trim() }; };
const B = (id, title, cover, scene, lines, stretch = false) => ({ id, title, cover, scene, stretch, pages: lines.trim().split('\n').map(page) });

export const BOOKS = [
  B('jet', 'the big jet', '✈️', 'sky', `
✈️ | look! a big jet.
🦄🧜‍♀️🧳 | the {unicorn} and the {mermaid} get a {suitcase}.
🧳 | in it is a hat, a {swimsuit} and a {teddy}.
👩👨 | mom and dad get a big bag. it is a big, big bag!
🚕 | a cab! the cab is yellow. hop in!
🚕 | zip, zip, zip! the cab can zip.
🛫 | the cab is at the {airport}. the {airport} is big.
🦄🧜‍♀️ | the {unicorn} and the {mermaid} sit and sit. tap, tap, tap.
✈️ | look! it is the jet. get in! get in!
💺 | the {mermaid} has a {seat}. the {unicorn} has a {seat}.
👨👩 | dad has a {seat}. mom has a {seat}. sit, sit, sit!
✈️ | the jet can zip up. up, up, up!
☁️ | look! {clouds}! the jet is in the {clouds}.
☁️☁️☁️ | one, two, three {clouds}. a big {cloud} is on top.
🧜‍♀️📖 | the {mermaid} has a {book}. it is a fun {book}!
🦄🍪 | the {unicorn} has a {cookie}. yum, yum!
🧃 | dad has a cup. {juice} is in it. sip, sip.
😴 | mom had a nap. dad had a nap.
🦄🧜‍♀️ | the {unicorn} and the {mermaid} did not nap! hum, hum, hum.
🗺️ | look at the map. the jet is up and up.
🌊 | look! a big, big {ocean}!
🌴 | it is {sandiego}!
🛬 | bop, bop! the jet is in!
☀️😎 | the sun is hot. it is fun!
🦄🧜‍♀️🌴 | the {unicorn} and the {mermaid} hop and hug. yes!
`),
  B('bop', 'hop and bop', '🕺', 'party', `
🕺💃 | hop and bop! get set!
🐸 | hop, hop, hop! hop up!
🏃‍♀️ | jog, jog, jog! jog in a {circle}.
👏 | tap, tap, tap! tap a leg!
🦵 | tap a hip! tap a lip! tap a leg!
🙂 | nod, nod, nod! nod at a pal.
🎶 | hum, hum, hum! hum a {song}.
💃 | zig, zag! zig, zag! zig, zag!
🕺 | bop, bop, bop! it is fun!
🧊 | {freeze}! not a nod. not a hum.
🌋 | the rug is {lava}! hop on a mat!
🔥 | hop, hop! it is hot! hot! hot!
🐶 | a pup can wag. wag, wag, wag!
🐛 | a bug can jig. jig, jig, jig!
🐰 | a {bunny} can hop. hop, hop, hop!
🦀 | a {crab} can run in a zig zag.
🐍 | a {snake} is on a log. it can nap.
🦄 | the {unicorn} can hop. can it bop? yes!
🧜‍♀️ | the {mermaid} can bop. can it hop? not on a fin!
🧜‍♀️💃 | the {mermaid} can {dance} on a fin. bop, bop!
🦄🧜‍♀️ | hop and bop! jig and zig!
🎉 | it is a big {party}!
🧊 | {freeze}! yes! not a wag!
🥤 | it is hot. sit and sip. sip, sip, sip!
💤 | sit. hum. nap.
`),
  B('box', 'a red box', '🎁', 'snow', `
🎄 | look at the big {tree}!
🎄✨ | the {tree} is lit. it is {christmas}!
🎁 | a red box! a blue box! a yellow box!
🎁🎁🎁 | one, two, three... ten {presents}!
🦄🧜‍♀️ | the {unicorn} and the {mermaid} hop up. it is {christmas}!
👩👨 | mom and dad get up. mom has a cup.
🐶🎁 | the dog sat on a box. bad dog!
🐶 | the dog got a bun. yum! the dog is a fun dog.
🦄🎁 | the {unicorn} got the red box. rip, rip, rip!
🎩 | a hat is in it! a red hat!
🦄🎩 | the {unicorn} has the hat on. it is a fun hat.
🧜‍♀️🎁 | the {mermaid} got the blue box. rip, rip, rip!
🧸 | a {teddy} is in it! hug, hug, hug!
🎁 | the yellow box is big. it is a big, big box.
🎁 | is it a bed? is it a cup? is it a bus?
🎁 | tug, tug, tug! the lid is on.
🦄🧜‍♀️ | the {unicorn} and the {mermaid} tug it. pop! the lid is up!
🥁 | it is a {drum}!
🥁🦄 | bam! bam! bam! the {unicorn} can bam it.
🥁🧜‍♀️ | bam! bam! the {mermaid} can bam it.
🐶 | the dog can yap. yap! yap! yap!
👨😴 | dad is not up. dad has a nap?
👨 | not yet! bam! bam! bam!
🍪🥛 | mom has a {cookie}. dad has a {cookie}.
🎄 | it is a fun {christmas}. hug, hug!
`),
  B('madcat', 'the mad cat', '😾', 'snow', `
🏔️ | look at the big {mountain}.
🛖 | a hut is on top. it is a tan hut.
😾 | a cat is in the hut. the cat is mad.
😾 | mad, mad, mad! the cat is mad at a bug.
😾🌫️ | it is mad at the sun. it is mad at the fog.
🎄 | {christmas}? the cat is mad at it.
🎶 | {singing}? the cat is mad at it.
🎁 | {presents}? the cat is mad at it!
😿 | hum, hum. the cat sat. the cat is sad.
🏘️ | at the {mountain} is a {village}.
🦄🧜‍♀️ | the {unicorn} and the {mermaid} met at the {village}.
🦄🧜‍♀️ | the cat is sad. it is mad. can it get a hug?
🍪 | the {mermaid} got a big {cookie}.
🎁 | the {unicorn} got a red box.
🏔️ | up, up, up the {mountain}! it is big.
❄️ | it is not hot. it is wet!
🛖 | the hut! tap, tap, tap on the hut.
😾 | the cat is mad! it sat on a rug.
🍪😾 | the {mermaid} got the cat a {cookie}.
🎁😾 | the {unicorn} got the cat a box. a hat is in it!
🎩😼 | the cat has the hat on. is it mad?
🤗 | a hug! a big hug! hug, hug, hug!
❤️ | the {heart} got big. big! big! big!
😸 | the cat is not mad. the cat is fun!
🎶😸 | the cat can hum. hum, hum, hum!
😸🎄 | yum, yum! the cat had a {cookie} and a nap.
`),
  B('house', 'the fun {dollhouse}', '🏠', 'pink', `
🏠 | look! a big {dollhouse}.
🐱 | a cat is in it. it is a fun cat.
🐱📦 | the cat has a box. it is a {magic} box!
🐱✨ | tap, tap! the cat is not big. the cat is a tot!
🏠 | the cat ran in the {dollhouse}. look at it!
🐱🧁 | a cat can mix. mix, mix, mix!
🧁 | a {cupcake}! a red {cupcake}! yum!
🐱🛁 | a cat is in a tub. rub, rub, rub!
🛁 | it is wet! the cat is wet, wet, wet.
🐱🖌️ | a cat has a {paintbrush}. dab, dab, dab!
🎨 | a red dot. a blue dot. a yellow dot.
🐱🧜‍♀️ | a cat has a fin! it is a {mermaid} cat.
🐱🛁 | the {mermaid} cat can dip in the tub.
🐱🦋 | a cat has {wings}! it is a {fairy} cat!
🐱💤 | a cat is in bed. it has a nap.
🐱🎸 | a cat has a {guitar}. bop, bop, bop!
🐱💃 | a cat can {dance}! hop, hop, zig, zag!
🦄🐱 | the {unicorn} can pet the cat.
🧜‍♀️🐱 | the {mermaid} can pet the cat. it is fun!
🐱🎉 | it is a {party} in the {dollhouse}!
🧁🧁 | a {cupcake} and a {cupcake}! yum, yum!
🐱🐱🐱 | look! one, two, three! a big hug!
😸 | the cat is a tot. it is a fun tot!
🏠 | the {dollhouse} is fun.
💤 | the cat had a nap. nap, nap, nap.
`),
  B('pip', 'pip the {axolotl}', '{axolotl}', 'sea', `
{axolotl} | pip is an {axolotl}.
{axolotl} | pip is big. pip has a big {smile}.
{axolotl}💧 | pip is in a big tub. it is wet.
{axolotl}🟫 | pip can dig in the mud. dig, dig, dig!
{axolotl} | pip can sip. pip can nap.
{axolotl}🐛 | pip can get a bug. yum!
{axolotl}🐌 | pip has a pal. it is a {snail}.
🐌 | the {snail} is not big. it is a tot.
🐌 | the {snail} is sad. sob, sob, sob.
{axolotl} | pip is sad. the {snail} is sad.
{axolotl}🎵 | pip can hum. hum, hum, hum!
🐌 | hum, hum! the {snail} is not sad!
{axolotl}🐌 | pip and the {snail} sit in the mud. it is fun!
🐟 | a {fish} is in the tub. it is big!
🐟 | the {fish} has a big fin. it can zip.
{axolotl}🐟 | pip and the {fish} zip and zip. zip, zip!
🐟 | the {fish} is a pal!
{axolotl}🐟🐌 | pip, the {snail} and the {fish}. one, two, three!
🪨 | a {rock} is in the tub. pip hid!
🐟 | the {fish} is it! the {fish} can not get pip.
🐌 | the {snail} hid in the mud.
🐟 | the {fish} got the {snail}! tag!
{axolotl} | pip is it! pip got the {fish}! tag!
{axolotl}💤 | pip had a nap in the mud.
{axolotl} | pip is a fun {axolotl}. yes!
`),
  B('squishy', 'the {squishy}', '{squishy}', 'pink', `
🥟 | look! is it a {dumpling}?
{squishy} | it is not! it is a {squishy}!
{squishy} | it is big and fat. it has a big {smile}.
🧜‍♀️{squishy} | the {mermaid} can rub it. rub, rub, rub.
🦄{squishy} | the {unicorn} can tug it. tug, tug!
{squishy} | pop! it is big. it is fun.
{squishy}☕ | it can sit on a mug.
{squishy}🛏️ | it can sit on a bed.
{squishy}🎩 | it can get in a hat!
🐶{squishy} | the dog got the {squishy}! bad dog!
🐶 | the dog ran and ran. run, dog, run!
🐶📦 | it hid in a box.
🧜‍♀️ | the {mermaid} is sad. it is not on the bed.
🦄 | the {unicorn} is sad. it is not in the hat.
🦄🧜‍♀️ | dig in a bag. dig in a box. dig, dig, dig!
📦 | look! the dog is in a box.
🧜‍♀️📦 | the {mermaid} got the box. the {squishy} is in it! yes!
🐶 | bad dog! the dog is sad.
🦴 | the {unicorn} got the dog a {bone}.
🐶🦴 | the dog has a {bone}. wag, wag, wag!
{squishies} | look! six {squishies}!
{squishies} | a red one, a blue one, a yellow one. six!
{squishies} | six {squishies} sit on the bed.
{squishies}🐶 | the dog sat on the bed. not on a {squishy}!
🦄🧜‍♀️{squishies} | a big hug! hug, hug, hug!
`),
  B('kick', 'run, run, run!', '⚽', 'grass', `
⚽ | look! a {soccerball}!
👟 | the {unicorn} and the {mermaid} get {cleats} on.
🦄🧜‍♀️ | the {unicorn} and the {mermaid} run and run.
🥅 | look at the net. it is big.
🐶🥅 | a big dog is in the net. it can get the {soccerball}!
🦄⚽ | the {unicorn} can tap it. tap, tap, tap!
🧜‍♀️⚽ | the {mermaid} can hit it. bam!
🐶⚽ | the dog got it. it is not in!
🐶 | the dog can wag. it is a fun dog.
⚽ | the dog hit the {soccerball}. up, up, up!
🦄 | the {unicorn} got it. run, run, run!
🧜‍♀️ | the {unicorn} can tap it at the {mermaid}.
🧜‍♀️⚽ | the {mermaid} got it! hit it! hit it! bam!
🐶 | the dog got it. not in! the dog is fun.
😓 | it is hot. sit and sip. sip, sip!
🦄⚽ | run, run, run! the {unicorn} has it.
🦄⚽ | tap, tap! hit it! bam!
⚽🥅 | it is in the net! yes!
🎉 | one! yes! yes! yes!
🐶 | the dog is sad. sob, sob.
🦄🧜‍♀️🐶 | the {unicorn} and the {mermaid} pet the dog.
🐶⚽ | the dog has the {soccerball}! the dog can run!
🐶🥅 | it is in the net. one and one!
🐶🦄🧜‍♀️ | the dog can wag. it is fun!
🍊 | {snack}! yum, yum, yum. it is a fun {game}.
`),
  B('zap', 'zap! zap!', '⚡', 'grass', `
🦄🥅 | the {unicorn} has a big net.
🧜‍♀️ | the {mermaid} has a bag. it is a red bag.
🌳 | look in the {forest}. a pal is in it.
🐛🪵 | a bug is in a log. get it!
🐛 | the bug is in the net! it is a pal.
🐛 | it is a red bug. it can zip.
🦊🌫️ | a red fox ran in the fog.
🦊 | the fox is in the net! it is a pal.
🦊 | the fox can wag. the fox can yap.
🐢 | a {turtle}! it can get on a log.
🐢 | the {turtle} is in the net. it is a pal.
🐭⚡ | look! a yellow {mouse}. zap! zap! zap!
🐭⚡ | the {mouse} is mad. zap! zap!
🧜‍♀️🐭 | the {mermaid} got the {mouse} a nut.
🐭🥜 | yum, yum! the {mouse} is not mad.
🐭 | the {mouse} is a pal! zap!
🐛🦊🐢🐭 | the bug, the fox, the {turtle} and the {mouse}!
🦄 | the {unicorn} can tap the bag. one, two, three, six!
🐉 | look! a big {dragon}! it is mad!
🔥 | the {dragon} has {fire}! hot! hot! hot!
🐭⚡ | the {mouse} can zap! zap, zap, zap!
🐉 | the {dragon} is not mad. it is a pal!
☀️ | it is hot. a nap in the sun.
🦄🧜‍♀️ | the {unicorn} and the {mermaid} hug the {pals}.
⚡ | zap! zap! it is fun!
`),
  B('zoo', 'the big {zoo}', '🦒', 'grass', `
🦁 | look! it is the {zoo}! the {zoo} is big.
🗺️ | dad has a map. the map is big.
🦄🧜‍♀️ | the {unicorn} and the {mermaid} run in.
🐼 | a {panda}! the {panda} is big.
🐼🎋 | the {panda} has {bamboo}. yum, yum!
🐼💤 | the {panda} sat. the {panda} had a nap.
🦛 | a {hippo}! it is big and fat.
🦛💧 | the {hippo} is in the mud. it is wet!
🦛 | the {hippo} can sip. sip, sip, sip!
🦒 | look up, up, up! a {giraffe}!
🦒 | the {giraffe} is big. it can get a {leaf} on top.
🐒 | a {monkey}! it can hop. hop, hop!
🐒🍌 | the {monkey} has a {banana}. yum!
🐒 | the {monkey} hid. look! it is on top.
🦩 | a {flamingo}! it is on one leg.
🦄 | the {unicorn} is on one leg. it is fun!
🐘 | an {elephant}! it is big, big, big!
🐘💦 | the {elephant} got the {unicorn} wet!
🦄💦 | the {unicorn} is wet! the {mermaid} is not wet!
🦁 | a {lion}! the {lion} had a nap in the sun.
🐨 | a {koala} is up on top. it had a nap.
🍦 | it is hot. mom got an {icecream}. yum, yum!
🐧 | a {penguin} can dip in. it is wet and fun.
🦄🧜‍♀️ | the {unicorn} and the {mermaid} had fun at the {zoo}.
💤 | in the cab, the {unicorn} had a nap. the {mermaid} had a nap.
`),
  B('elf', 'the elf and the pup', '🧝', 'snow', `
❄️ | it is not hot. it is the {northpole}.
🛖 | a hut is in the {snow}. it is a red hut.
🧝 | an elf is in the hut. the elf is a tot.
🧝🎩 | the elf has a red hat.
🧝🔨 | the elf can fix a box. tap, tap, tap!
🧝🎁 | the elf can get the lid on. it is a red box.
🐶 | a pup is in the hut. the pup is tan.
🎀 | the pup has a red {bow}.
🐶 | the pup can yap. yap, yap, yap!
🧝🐶 | the elf and the pup sit on a rug.
🧝🎁 | the elf has a box. a {drum} is in it.
🐶🎁 | the pup got the box! it ran!
🐶 | run, pup, run!
🧝 | the elf is mad. get the box!
❄️🐶 | the pup ran in the {snow}. dig, dig, dig!
🧝❄️ | the elf ran in the {snow}. it is wet!
🐶 | the pup hid the box in the {snow}.
🧝 | the elf is sad. sob, sob, sob.
🐶 | the pup is sad. the elf is sad.
🐶❄️ | the pup can dig. dig, dig, dig!
🎁 | the box! the pup got the box.
🧝🐶 | the elf can hug the pup. hug, hug, hug!
🎅 | {santa}! {santa} has the box.
🛷 | the box is in the {sleigh}. yes!
🧝🐶💤 | the elf and the pup had a nap. it is {christmas}!
`),
  B('snow', 'the sad {snowman}', '⛄', 'snow', `
❄️ | look! {snow}! it is wet.
🦄🧜‍♀️🧤 | the {unicorn} and the {mermaid} get {mittens} on.
🧣 | a red {scarf} and a blue {scarf}.
❄️ | dig, dig, dig in the {snow}.
⚪ | pat, pat, pat. a big {snowball}!
⚪⚪ | pat, pat. a {snowball} on top.
⛄ | it is a {snowman}! yes!
🥕 | the {mermaid} got a {carrot}. it is the {nose}.
🎩 | the {unicorn} got a hat. a hat on top!
⛄ | the {snowman} is fun. hug, hug!
⛄ | the {snowman} has a big {smile}.
☀️ | look! the sun is up. the sun is hot.
⛄💧 | the {snowman} is wet. the {snowman} is sad!
⛄ | sob, sob, sob. the {snowman} is not big.
🦄 | the {unicorn} is sad. the {mermaid} is sad.
🧜‍♀️ | the {mermaid} has an {idea}!
❄️ | dig, dig, dig! get the {snow}!
⚪ | pat, pat, pat. the {snowman} is big!
⛱️ | the {unicorn} got an {umbrella}. it is a big hat!
⛄⛱️ | the sun can not get the {snowman}! yes!
⛄ | the {snowman} is not sad. it has a big {smile}.
☕ | mom has {cocoa}. sip, sip. it is hot!
⛄☕ | the {snowman} can not sip it. it is hot!
⛄🍦 | the {snowman} got an {icecream}. yum, yum!
🦄🧜‍♀️⛄ | the {unicorn}, the {mermaid} and the {snowman}. a big hug!
`),
  B('dumplings', 'yum, yum, {dumplings}!', '🥟', 'pink', `
🥟 | yum! it is a {dumpling}!
👩👨 | mom and dad can mix. mix, mix, mix!
🥣 | dad has a big pan. mom has a big pot.
🦄🧜‍♀️ | the {unicorn} and the {mermaid} can mix! mix, mix, mix!
🥬 | mom cut a {cabbage}. cut, cut, cut.
🥩 | dad got {meat} in a pan.
🥣 | mix, mix, mix! it is a big mix.
⚪ | pat, pat, pat! a {wrapper} is big.
🥟 | the mix is in the {wrapper}. dab, dab!
🥟 | pin it and pin it. it is a {dumpling}!
🥟🥟 | one {dumpling}, two {dumplings}, three {dumplings}!
🦄🥟 | the {unicorn} has a big {dumpling}. it is fat!
🧜‍♀️🥟 | the {mermaid} has a {dumpling}. it is not big. it is a tot.
🥟🥟🥟 | six {dumplings}. ten {dumplings}!
🍲 | pop it in the pot. pop, pop, pop!
🔥 | the pot is hot. hot, hot, hot!
🐱 | the cat sat on the rug. the cat can sit and look.
🍲 | dad got the lid on. tap, tap, tap. it is hot.
⏲️ | sit and sit. tap, tap. is it hot yet?
🍲 | not yet! not yet! yes! dad got the lid up.
🥟 | the {dumplings} sit in a big {bowl}.
🥢 | the {unicorn} has {chopsticks}. the {mermaid} has {chopsticks}.
🥟😋 | dip it! dip it in the {sauce}. yum, yum, yum!
🐱🥟 | the cat got one! bad cat!
🦄🧜‍♀️ | yum, yum! it is fun. mom and dad get a hug.
`),
  B('egg', 'the big {egg}', '🥚', 'sky', `
🥚 | look! an {egg}! it is a big {egg}.
🦄🧜‍♀️ | the {unicorn} and the {mermaid} sit at the {egg}.
🥚 | is it a hen? is it a {duck}?
🥚 | the {egg} is red. it has a blue dot.
🦄🥚 | the {unicorn} can rub it. rub, rub.
🧜‍♀️🥚 | the {mermaid} can hum at it. hum, hum, hum.
🥚 | tap, tap, tap! is it the {egg}?
🥚 | tap, tap, tap! yes! it is the {egg}!
🐣 | pop! pop! the {egg} is up!
🐉 | it is a {dragon}! it is not big. it is a tot!
🐉 | the {dragon} is red. it has a big {smile}.
🐉 | the {dragon} can hop. hop, hop, hop!
🐉🦄 | the {dragon} sat on the {unicorn}. it is fun!
🐉 | the {dragon} is sad. can it get a {snack}?
🍎 | the {mermaid} got an {apple}. the {dragon} is mad!
🍪 | the {unicorn} got a {cookie}. the {dragon} is sad.
🌶️ | a {pepper}! it is red. yum, yum!
🔥 | the {dragon} got hot! {fire}! hot, hot, hot!
🧜‍♀️💧 | the {mermaid} got a cup. sip, sip! it is not hot!
🐉 | the {dragon} is not hot. it is fun.
🐉 | the {dragon} has {wings}. zip, zip! it is up!
🦄🐉 | the {unicorn} is on the {dragon}. up, up, up!
🧜‍♀️🐉 | the {mermaid} is on the {dragon}! up, up, up!
🌈 | look! a {rainbow}! it is fun!
🐉💤 | the {dragon} had a nap. it is a pal.
`),
  B('sea', 'the {mermaid} and the {octopus}', '🐙', 'sea', `
🌊 | look! it is the {ocean}. it is big and wet.
🧜‍♀️ | the {mermaid} can zip in the {ocean}.
🐠 | a {fish}! a red {fish}! a yellow {fish}!
🐠🐠 | the {fish} can zip. zip, zip, zip!
🐙 | an {octopus}! it has a big {smile}.
🐙 | the {octopus} has six, ten... it has a lot! {arms}! {arms}! {arms}!
🐙 | the {octopus} can hug. hug, hug, hug, hug!
🧜‍♀️🐙 | the {mermaid} and the {octopus} can tag!
🐙 | the {octopus} hid! is it on a {rock}?
🪨 | it is not on the {rock}.
🐚 | is it in a {shell}? it is not in the {shell}.
🐙 | is it in the mud? it is not in the mud.
🐙🪨 | look! it is on the {rock}! it is tan!
🧜‍♀️🐙 | the {mermaid} got it. tag!
🦈 | a {shark}! the {shark} is big!
🦈 | the {shark} has a big {smile}! zip, zip!
🧜‍♀️🦈 | the {mermaid} hid. the {octopus} hid.
🦈 | the {shark} is sad. sob, sob.
🦈 | the {shark} is not mad. the {shark} is a pal!
🦈🐙🧜‍♀️ | the {shark}, the {octopus} and the {mermaid}!
🐢 | a {turtle} is a pal. it is big.
🐢🧜‍♀️ | the {mermaid} is on the {turtle}. zip, zip!
🐳 | a {whale}! it is big, big, big!
🐳💦 | the {whale} got the {mermaid} wet! it is fun!
🧜‍♀️💤 | the {mermaid} had a nap in a {shell}.
`),
  B('glasses', 'the cat in {glasses}', '🐱', 'pink', `
🐱 | look! a cat. it is a big cat.
🐱👓 | the cat has {glasses} on.
🐱🛖 | the cat sat in a {candy} hut.
🍬 | the hut has {candy}. a lot! a lot!
🍭 | a red {lollipop}. a blue {lollipop}.
🦄🧜‍♀️ | the {unicorn} and the {mermaid} met the cat.
🗺️ | the cat has a map. it is a {candy} map.
🗺️ | the map has a dot on it. a big red dot.
🐱 | the cat can run. run, run, run!
🦄🧜‍♀️ | the {unicorn} and the {mermaid} run. run, run!
🍫 | a {chocolate} hut! it is big and fun.
🍫 | yum! the {unicorn} got a bit. yum, yum!
🌉 | a {candy} {bridge}. hop on it! hop, hop!
🍭 | a big {lollipop} on top.
🐱👓 | the cat has {glasses}. the cat can look.
🔴 | the red dot! it is a big red box!
🎁 | the cat can not get the lid up.
🦄🧜‍♀️ | the {unicorn} and the {mermaid} tug it. tug, tug!
🎁 | pop! the lid is up!
🍬🍬🍬 | {candy}! a lot! a lot! a lot!
🐱 | the cat had a bit. yum! the {unicorn} had a bit.
🐱👓🍫 | the {glasses} got {chocolate} on it!
🐱 | the cat is not mad. it is fun!
🐱 | the cat can rub the {glasses}. rub, rub, rub!
🐱💤 | the cat had a nap in the {candy} hut.
`),
  // ---- later books: a few 4-letter stretch words (blends made only of sounds they know)
  B('hoop', 'a big win', '🏀', 'gym', `
🦄🧜‍♀️🏀 | the {unicorn} and the {mermaid} get a {basketball}.
🏀 | it is big. it is fun!
🏀 | bop, bop, bop! the {basketball} hops.
👕 | the {unicorn} has a {jersey}. the {mermaid} has a {jersey}. it is a fun {jersey}!
🏟️ | the {gym} is big. the {hoop} is up, up, up.
🦄🏀 | the {unicorn} can run fast!
🏀 | up, up! it hit the rim.
🧜‍♀️ | it is not in. the {mermaid} can get it.
🧜‍♀️🏀 | jump! up it went. it is in!
🧜‍♀️ | two! the {mermaid} got two!
🐶🐱 | a big dog and a big cat get a {basketball}.
🐱🏀 | the cat can run. the dog can hop.
🐶🏀 | the dog got two. bop, bop, bop.
🦄 | the {unicorn} can get it. tap, tap, tap!
🦄🏀 | up it went! it hit the rim. it is in!
🦄 | two! the {unicorn} got two. two and two!
🐱🏀 | the cat has it. run, cat, run!
🧜‍♀️ | the {mermaid} got it!
🏀 | up, up, up! it is in!
😓 | it is hot. sit and sip. sip, sip!
⏱️ | the {clock} is at one.
🦄🏀 | the {unicorn} has it. up, up!
🏀 | it is in! it is in!
🏆 | ten! yes! a big win!
🦄🧜‍♀️🐶🐱 | hug and clap! the dog and the cat clap!
`, true),
  B('spin', 'the {princess} can spin', '👸', 'castle', `
🏰 | look! a big {castle}.
👸🏰 | a {princess} is in the {castle}.
👗 | the {princess} has a pink {dress}.
👑 | the {princess} has a {crown}. it is big.
💃 | it is a {dance}! hop, hop, hop!
💃 | the {princess} can spin. spin, spin!
🐸 | a {frog} is in the {castle}. it can hop!
🐸 | the {frog} sat on a rug. it is sad.
👸🐸 | the {princess} met the {frog}.
🐸💃 | can the {frog} {dance}? yes! the {frog} can {dance}!
🐸 | hop, hop! the {frog} can jig.
🐸👸 | the {frog} and the {princess} hop and hop.
🐸👑 | the {frog} is on the {crown}!
👸 | the {crown}! get it!
🐸☕ | the {frog} hid in a cup.
☕🐸 | the {frog} is wet! it is fun!
🦄🧜‍♀️ | the {unicorn} and the {mermaid} met at the {castle}.
🦄🧜‍♀️💃 | the {unicorn} and the {mermaid} can {dance} and hop.
💫 | hop, hop, hop! it is fun!
🎂 | a big {cake}! yum, yum!
🐸🎂 | the {frog} sat on the {cake}!
👸 | the {princess} is not mad. it is fun!
🎶 | hum, hum! jig, jig! hop, hop!
🌙 | the sun is not up. the {moon} is up.
🐸 | the {frog} is a pal. it can sit on a {lilypad}.
👸🐸 | the {princess} and the {frog} sit and sip. sip, sip!
👸 | the {princess} has a big {smile}. it is the best {party}!
🐸👑💤 | the {frog} had a nap in the {crown}.
`, true),
  B('sand', 'sun and sand', '🏖️', 'beach', `
🏖️ | look! it is the {beach}!
🦄🧜‍♀️🏖️ | the {unicorn} and the {mermaid} run in the sand.
☀️🌊 | the sun is hot. the {waves} get us wet!
👩👨 | mom has a big hat. dad has a big mat.
🏖️ | dig, dig, dig! a big pit.
🏰 | pat, pat, pat. it is a {sandcastle}!
🦀 | a {crab}! it can run. it is fast!
🦀 | the {crab} ran in the pit. it is mad!
🦀 | the {crab} is not mad. the {crab} is a pal.
🧜‍♀️🌊 | the {mermaid} can swim in the {waves}.
🌊 | a big {wave}! it got the {sandcastle}!
🏖️ | the {sandcastle} is not big. it is sad.
🦄 | dig, dig! pat, pat! the {sandcastle} is big!
🦭☀️ | a {sealion} sat in the sun. it had a nap.
🦭 | the {sealion} can yap. yap, yap, yap!
🦭🐟 | the {sealion} got a {fish}. yum!
🐚 | look! a {shell}. it is a pink {shell}.
🦄🪣🐚 | the {unicorn} has a red {bucket}. the {shell} is in it.
🐚🐚 | one {shell}, two {shells}, three {shells}!
🐬 | look! a {dolphin}! it can jump!
🐬 | up, up! it is fun!
🍉 | mom has a {watermelon}. yum, yum, yum!
🦄🧜‍♀️ | the {unicorn} and the {mermaid} sit on the mat.
🌅 | the sun is red. it is not hot.
💤 | nap, nap, nap.
`, true),
  B('santa', '{santa} and the milk', '🎅', 'night', `
🎄✨ | the {tree} is lit. it is {christmas}!
🦄🧜‍♀️ | the {unicorn} and the {mermaid} hop and hop. it is fun!
🍪 | mom and the {unicorn} mix. mix, mix, mix!
🍪 | a {cookie}! six {cookies}! yum!
🍪🥛 | the {unicorn} and the {mermaid} set a {cookie} and milk on a mat.
🥕 | the {mermaid} got a {carrot}. it is a {reindeer} {snack}.
🧦 | look! a red {stocking}. a blue {stocking}.
🛏️💤 | the {unicorn} and the {mermaid} get in bed. nap! nap!
🌙 | the {moon} is up. it is not hot.
🔔 | a {bell}! is it {santa}?
🦌 | it is a {reindeer}! one, two, three, six {reindeer}!
🛷🦌 | the {sleigh} is on the {roof}.
🎅🏠 | {santa} is up on the {roof}! tap, tap, tap.
🎅 | {santa} is big. {santa} has a red hat.
🎅🍪 | {santa} got the {cookie}. yum, yum!
🎅🥛 | {santa} sips the milk.
🦌🥕 | the {reindeer} got the {carrot}. yum, yum!
🎅🎁 | {santa} set six {presents} at the {tree}.
🎅🧦 | {santa} got the {stocking}. {candy} is in it!
🛷🌙 | {santa} went up, up, up in the {sleigh}.
☀️ | the sun is up! it is {christmas}!
🦄🧜‍♀️ | the {unicorn} and the {mermaid} run, run, run!
🍪 | look! the {cookie} is not on the mat. the milk is not in the cup!
🎁 | a red box and a blue box!
🎄 | it is the best {christmas}!
`, true),
  B('rainbow', 'the lost {rainbow}', '🌈', 'sky', `
🌈 | look at the {rainbow}! it is big.
🌈 | it has red. it has yellow. it has blue.
🦄🌈 | the {unicorn} can run on the {rainbow}. run, run!
🌧️ | it is wet. it is a big {storm}.
☁️ | the {rainbow} is not up! it is lost!
🦄 | the {unicorn} is sad. sob, sob, sob.
🧜‍♀️ | the {mermaid} has an {idea}. get the red!
🍎 | red! a red {apple}! it is red.
🦄🍎 | the {unicorn} got the red. yes!
🍋 | yellow! a yellow {lemon}! it is yellow.
🧜‍♀️🍋 | the {mermaid} got the yellow. yes!
🌊 | blue! the {ocean} is blue.
🧜‍♀️🌊 | the {mermaid} can swim and get the blue. yes!
🟩 | {green}? a {frog} is {green}.
🐸 | the {frog} can hop. the {frog} can help!
🍇 | {purple}? a {grape} is {purple}.
🍇 | yum, yum! get it!
🍊 | {orange}? an {orange} is {orange}!
🦄🧜‍♀️ | red, yellow, blue! it is a lot!
🪄 | the {unicorn} has a {wand}. tap, tap, tap!
✨ | zap! zap! zap!
🌈 | it is the {rainbow}! it is up!
🦄🌈 | the {unicorn} can run on it. run, run!
🧜‍♀️🌈 | the {mermaid} can zip on it! zip, zip!
🐸🌈 | the {frog} can hop on it. hop, hop, hop!
☀️🌈 | the sun is up. the {rainbow} is big and fun.
🌈💤 | the {unicorn} and the {mermaid} nap on the {rainbow}.
`, true),
  B('pip2', 'pip is lost', '{axolotl}', 'sea', `
{axolotl} | pip is an {axolotl}. pip is in a tub.
{axolotl}🐌 | pip has a pal. it is the {snail}.
{axolotl}🐟 | pip has a pal. it is the {fish}.
{axolotl}💧 | the tub is big. pip can swim and swim.
🕳️ | look! a gap in the tub. pip went in it.
{axolotl} | pip is lost! it is not in the tub.
🐌 | the {snail} is sad. pip is lost.
🐟 | the {fish} is sad. pip is lost.
🐟🐌 | the {fish} and the {snail} can get pip. help!
🐟 | the {fish} can swim fast. zip, zip!
🐌 | the {snail} is not fast. it is a tot.
🪨 | is pip at the {rock}? not at the {rock}.
🌿 | is pip in the {plant}? not in the {plant}.
🟫 | is pip in the mud? not in the mud.
{axolotl} | pip is sad. it is dim in the gap.
{axolotl} | pip can hum. hum, hum, hum.
🐌 | the {snail} can hum. hum, hum, hum!
🐌 | the {snail} can get pip! the {snail} went in the gap.
🐌{axolotl} | the {snail} met pip! yes!
🐌{axolotl} | the {snail} and pip got up the gap!
🐟 | the {fish} is glad! hug, hug!
{axolotl}🐟🐌 | pip, the {fish} and the {snail}. it is the best!
🐛 | a {snack}! pip can get a bug. yum, yum!
{axolotl} | pip has a big {smile}.
{axolotl}💤 | pip had a nap in the mud. the end!
`, true),
  B('party', 'the {dance} {party}', '🕺', 'party', `
🎉 | it is a big {party}! hop and bop!
🦄🧜‍♀️ | the {unicorn} and the {mermaid} get set.
💡 | the {lights} can spin. spin, spin, spin!
🎶 | the {music} is on! bop, bop, bop!
💃 | step, step! hop, hop!
🐱💃 | a cat can {dance}. it can jig and zig.
🐶💃 | a dog can {dance}. it can jump and jump.
🐸💃 | a {frog} can {dance}. hop, hop, hop!
🐙💃 | an {octopus} can {dance}! {arms}! {arms}! {arms}!
🐙 | {wiggle}, {wiggle}! it is fun!
🧊 | {freeze}! stop! not a wag. not a nod.
🎶 | the {music} is on! bop, bop!
🦄 | the {unicorn} can hop! hop, hop!
🧜‍♀️ | the {mermaid} can bop on a fin. bop, bop!
🦄🧜‍♀️ | hop and bop! zig and zag!
🎤 | the cat has a {microphone}. hum, hum, hum!
👏 | clap, clap! clap, clap!
🧊 | {freeze}! stop! yes!
🍕 | {pizza}! yum, yum! a {snack} at the {party}.
🥤 | sip, sip! it is hot. sip, sip, sip!
🏆 | the best {dance}? the {unicorn}! the {mermaid}! the cat! the dog!
🏆 | the {frog}! the {octopus}! it is a {party}! it is fun!
🎶 | one, two, three, bop!
🎂 | a big {cake}! yum, yum, yum!
🎶 | bop, bop! hop, hop! jig, jig! it is the best!
👋 | the {party} is at the end.
💤 | it is a big nap. nap, nap, nap.
`, true),
  B('candy', 'the {candy} trip', '🍭', 'pink', `
🗺️ | look! a map. it is a {candy} map.
🍬 | the map has {candy} on it. yum!
🦄🧜‍♀️ | the {unicorn} and the {mermaid} went on a trip.
🍭 | a {lollipop} {forest}! it is big.
🍭 | the {unicorn} got a red {lollipop}. yum!
🍫 | a {chocolate} {lake}! it is big and wet!
🍫 | the {mermaid} can swim in it. swim, swim!
🍫 | yum, yum! it is fun.
🍬 | {gumdrops}! hop on a {gumdrop}. hop, hop!
🍬 | the {gumdrop} is soft. it is fun!
🍦 | an {icecream} {mountain}! it is not hot.
🍦 | the {unicorn} can dig in it. dig, dig, dig!
🍦 | yum! it is the best!
🌈 | a {rainbow}! a red one, a yellow one, a blue one!
🐱👓 | the cat in {glasses}! the cat has a map.
🐱 | the cat can help. it can run fast.
🍰 | a {cake} {castle}! it is big!
👑 | the {king} and the {queen} sit in the {castle}.
🎁 | the {king} has a gift. it is a big gift!
🎁 | rip, rip, rip! it is a big {lollipop}!
🍭 | yum, yum, yum!
😋 | the {unicorn} is glad. the {mermaid} is glad.
🍬 | a {candy} trip is fun!
🛌 | the trip is at the end. get in bed.
💤 | nap. it is a big, big nap.
`, true),
  B('sled', 'the red {sled}', '🛷', 'snow', `
❄️ | look! {snow}! a lot!
🦄🧜‍♀️🧤 | the {unicorn} and the {mermaid} get {mittens} on.
🛷 | the {unicorn} has a red {sled}. it is a big {sled}.
🛷 | the {mermaid} has a blue {sled}. it is fast.
🏔️ | up, up, up the {mountain}!
🏔️ | it is a big {mountain}. it is not hot.
🛷 | sit on it! get set!
🛷💨 | zip! the {sled} went fast!
🛷💨 | zip, zip, zip! it is fun!
⛄ | a {snowman}! the {sled} is at the {snowman}.
⛄ | bump! the {sled} hit the {snowman}!
⛄ | the {snowman} is not mad. it has a big {smile}.
🛷 | the {mermaid} went zip, zip, zip!
❄️ | the {mermaid} is in the {snow}. it is wet!
🦄 | the {unicorn} can help. tug, tug, tug!
🐶🛷 | a dog! the dog can run fast.
🐶🛷 | the dog can tug the {sled}. tug, tug!
🛷🐶 | the {unicorn} and the {mermaid} sit. the dog can run! run, run, run!
🏁 | zip, zip! the dog is the best!
☕ | mom has {cocoa}. it is hot. sip, sip!
☕ | the {cocoa} has {marshmallows}. yum!
🐶🦴 | the dog got a {bone}. yum, yum!
🛷 | up the {mountain} and zip! the best!
❄️ | the {snow} is fun.
💤 | get in bed. nap, nap, nap.
`, true),
];
