import { moreTopics } from "./decks/more-wheel.mjs";
import { loadSeen, markSeen } from "./seen.mjs";
export const topics = {
  classic: {
    truth: [
      "Who was your first celebrity crush?",
      "What’s your worst nickname?",
      "What’s the last lie you told?",
      "What’s the weirdest thing you’ve eaten?",
      "What’s your biggest waste of money?",
      "What’s your most embarrassing typo?",
      "What do you do when nobody’s watching?",
      "Which app do you open way too often?",
      "What’s the dumbest thing you’ve cried about?",
      "What’s the longest you’ve gone without a shower?",
      "What’s your worst habit at the table?",
      "Which movie still makes you cry?",
      "What’s one thing you pretend to understand?",
      "What did you last get caught doing?",
      "What’s your worst haircut story?",
      "Who knows your most embarrassing secret?",
      "What song would you hate to have as a ringtone?",
      "What do you secretly collect?",
      "What was your last silly argument about?",
      "What’s the funniest thing you’ve said in your sleep?",
    ],
    dare: [
      "Do a runway walk without leaving your seat.",
      "Sell your phone like it’s a luxury potato.",
      "Speak like a GPS giving directions to the fridge.",
      "Give a spoon an emotional breakup speech.",
      "Act like a cat seeing a cucumber.",
      "Sing your name like an opera singer.",
      "Do a slow-motion sneeze.",
      "Give an award speech for being late.",
      "Pretend your hand is a famous guest. Interview it.",
      "Do an impression of a phone on 1% battery.",
      "Say the alphabet like you’re furious.",
      "Propose to the nearest chair.",
      "Do your best evil laugh, then a tiny one.",
      "Mime getting stuck in very tight jeans.",
      "Invent a dance move and name it.",
      "Make a dramatic movie trailer about laundry.",
      "Smile like you just saw your exam results.",
      "Rap about the last thing you ate.",
      "Speak for ten seconds without closing your lips.",
      "Show your best and worst selfie poses.",
    ],
  },
  after: {
    truth: [
      "What’s your most unexpected turn-on?",
      "What’s your favourite place to be kissed?",
      "What’s the sexiest thing someone has called you?",
      "What’s your biggest ick in bed?",
      "Who was your last grown-up crush?",
      "What’s the worst time you’ve caught feelings?",
      "What makes you want a second kiss?",
      "What’s one fantasy you’re curious about?",
      "What do you wish someone would ask you in bed?",
      "What’s the fastest way to ruin the mood for you?",
      "What’s the most awkward thing you’ve said after sex?",
      "What’s your weakness when an ex texts?",
      "What’s your go-to move when you want a kiss?",
      "What’s one thing you’d never fake in bed?",
      "What’s the wildest place you’ve made out?",
      "What’s a compliment that made you blush for hours?",
      "What’s the funniest reason you’ve turned down sex?",
      "What’s the most awkward thing about buying condoms?",
      "What outfit makes you feel hottest?",
      "What’s one thing you want more of after sex?",
    ],
    dare: [
      "Flirt with a pillow like it’s your celebrity crush.",
      "Say “pass the salt” in your best bedroom voice.",
      "Give a banana a terrible pickup line.",
      "Do a fully clothed slow-motion thirst trap pose.",
      "Pretend to sell condoms in a luxury perfume ad.",
      "Give a ten-second lesson in sexy eye contact.",
      "Act out a walk of shame in squeaky shoes.",
      "Say “your payment failed” like it’s dirty talk.",
      "Flirt with an imaginary date using only food names.",
      "Act out getting caught practising a kiss.",
      "Show how you’d pose for a dating app at age 90.",
      "Do your best impression of a squeaky bed.",
      "Give a dramatic reading of a made-up 2 a.m. text.",
      "Make up a sexy nickname for your elbow.",
      "Demonstrate your flirtiest wink in slow motion.",
      "Pretend your ex just walked in on your date.",
      "Do a seductive dance using only your eyebrows.",
      "Describe a sandwich like it’s your dream lover.",
      "Act out trying to hide a hickey five minutes before brunch.",
      "Make up a pickup line about your last meal.",
    ],
  },
};
export const colors = [
  "#ffe184",
  "#d9c5ff",
  "#ffbecb",
  "#a5e6d7",
  "#ffca99",
  "#b9dfff",
  "#ffd69c",
  "#d8eaa2",
];
export function drawChoice(items, previous) {
  const choices = items.filter((i) => i !== previous);
  return choices[Math.floor(Math.random() * choices.length)] ?? items[0];
}
export function landing(rotation, index, count) {
  const target = (360 - (index * 360) / count) % 360;
  return rotation + 4 * 360 + ((target - (rotation % 360) + 360) % 360);
}
export function pickCard(deck, seen) {
  let left = deck.filter((q) => !seen.includes(q));
  if (!left.length) {
    left = deck.filter((q) => q !== seen.at(-1));
    seen.length = 0;
  }
  const card = left[Math.floor(Math.random() * left.length)];
  seen.push(card);
  return card;
}

// Extra lines may carry "|"-separated sample replies; the wheel shows only the question.
const add = (pack, type, values) =>
  topics[pack][type].push(
    ...values
      .trim()
      .split("\n")
      .map((line) => line.split("|")[0].trim()),
  );
add(
  "classic",
  "truth",
  `
What’s a trend you never understood?|Fidget spinners|Crypto|Tiny sunglasses
What’s the last thing you made up an excuse for?|A missed call|A late reply|A cancelled plan
Which fictional character would be your worst roommate?|The Grinch|Sherlock Holmes|A cartoon villain
What’s a food you refuse to share?|Fries|Chocolate|My last samosa
What’s the most childish thing you still do?|Make sound effects|Jump on the bed|Avoid vegetables
What’s a word you always spell wrong?|Definitely|Restaurant|Necessary
What’s the last thing you laughed at too hard?|A typo|A dog video|My own joke
What’s the silliest thing you’re competitive about?|Board games|Walking speed|Who gets the window seat
What’s your most repeated excuse to leave early?|I have a call|The dog needs me|My battery is dying
Which household task would you outsource forever?|Laundry|Dishes|Calling customer service
What’s the weirdest thing in your camera roll?|A blurry pigeon|A receipt|A screenshot of a screenshot
What’s the most embarrassing thing you’ve done to impress someone?|Pretended to like a band|Tripped on purpose|Used a big word wrong
Which snack disappears fastest around you?|Chips|Biscuits|The emergency chocolate
What’s the worst haircut you can imagine?|Bowl cut|DIY fringe|One side shorter
What’s your most ridiculous purchase?|A banana slicer|Glow-in-the-dark socks|A tiny hat for a plant
What do you always forget when packing?|Toothbrush|Charger|Why I came
What’s your personal theme song?|The elevator music|A dramatic film score|My alarm
Which animal matches your energy today?|Sleepy cat|Nervous squirrel|Confused pigeon
What’s your worst habit when you’re hungry?|Get dramatic|Eat ingredients|Blame everyone
What’s the funniest thing you’ve seen in public?|A dog in a sweater|A runaway hat|Someone waving at a mannequin
What would you name a boat?|Wet Homework|The Snack Ship|Wi-Fish
What’s your strangest food combination?|Chips in a sandwich|Banana with ketchup|Curd and fries
What do you pretend to be busy doing?|Reading emails|Looking for my keys|Thinking deeply
What’s a sound you can’t stand?|Fork on a plate|A dripping tap|Someone chewing ice
What’s the smallest hill you’re willing to die on?|Soup is a drink|Fries need sauce|The top sheet matters
What’s the most dramatic thing you’ve done over a minor inconvenience?|Sat on the floor|Texted “I’m done”|Ordered dessert
What would you put on a warning label about yourself?|May nap anywhere|Needs snacks|Will ask one more question
What’s the funniest name for a Wi-Fi network?|TellMyWiFiLoveHer|LoadingForever|NachoInternet
What do you do when a song you like comes on?|Sing wrong lyrics|Dance badly|Pretend it’s not me
What’s one thing you’re weirdly proud of?|Parallel parking|A perfect omelette|Remembering birthdays
`,
);
add(
  "classic",
  "dare",
  `
Give a weather report for the room.|Sunny with snacks|Cloudy near the sofa|Chance of confusion
Pitch an imaginary product in ten seconds.|Self-stirring chai|Invisible socks|A silent alarm
Do your best impression of someone ordering coffee.|One extra shot|No foam|Whatever is cheapest
Give the nearest object a dramatic backstory.|Lost heirloom|Retired champion|Secret agent
Say “I forgot my password” like a movie villain.|You’ll never log in|The code is mine|Reset the world
Pretend your shoe is giving a graduation speech.|Thank you, floor|I carried you|Keep walking
Make up a slogan for your group.|Mostly harmless|Snacks before plans|We tried our best
Act out seeing your exam result.|Quiet relief|Dramatic faint|Instant calculator
Sing a sentence like an opera.|I need a snack|Where is my phone|The bus is late
Do a silent celebration for finding a coin.|Tiny dance|Victory pose|Slow clap
Pretend to be a tour guide showing the room.|Here we see a chair|Notice the snack|Beware the charger
Describe your last meal like a sports commentator.|A bold bite|The sauce is through|What a finish
Make a commercial for an empty cup.|Hydration not included|100% cup|Now with air
Say your name like a wrestling announcer.|The unstoppable|The snack champion|The mysterious one
Act out trying to open a stubborn jar.|Strategy one|Call for help|Use your shirt
Invent a handshake with the air.|Elbow tap|Invisible high-five|Tiny wave
Give your phone a pep talk.|You can do this|Please stay alive|Just one more percent
Pose like a statue called “Last Minute”.|The worried student|The empty coffee|The deadline dancer
Tell a one-sentence ghost story about a spoon.|It vanished|It came back clean|It was plastic
Do an impression of a very polite pigeon.|May I have crumbs|Lovely pavement|Thank you kindly
Name three things in a dramatic movie trailer voice.|Keys, socks, destiny|The bus, the rain, me|Chai, exams, revenge
Pretend to host a cooking show with no food.|Welcome to air soup|Today we stir|Taste the nothing
Give your left shoe a compliment.|Great laces|Nice sole|Very grounded
Do a tiny dance while staying seated.|Shoulder shuffle|Finger wiggle|Invisible drum solo
Speak like a royal announcing snack time.|The feast is served|Bring forth biscuits|Long live the samosa
Describe a pencil as a luxury item.|Hand-crafted wood|Limited edition|Writes with elegance
Give a dramatic apology to a chair.|I sat on you|You deserved better|We can rebuild
Pretend the floor is lava for three seconds.|Feet up|A dramatic hop|Safe on a cushion
Invent a new greeting and teach it.|Two taps|A tiny salute|The sideways wave
`,
);
add(
  "after",
  "truth",
  `
What’s a flirtatious compliment you still remember?|Great smile|Nice hands|You smell amazing
What’s your funniest almost-hookup interruption?|Roommate came home|Delivery arrived|The cat stared
What’s your most awkward flirting fail?|Called them dude|Forgot their name|Sent the text to them
What’s a surprisingly hot personality trait?|Patience|Good humour|Being direct
What’s a silly thing you’d do to impress a crush?|Learn their coffee order|Watch their favourite film|Pretend to know football
What’s the weirdest excuse you’ve used to leave a date?|Need to feed my plant|My ride is outside|My sock feels strange
What’s your most chaotic date location?|A laundromat|A hardware shop|The wrong restaurant
What’s your funniest “we should do this again” moment?|Both meant never|We booked it immediately|We forgot each other’s names
What would your ex say is your best bedroom skill?|Finding the blanket|Making snacks|Setting an alarm
What’s the best low-effort way someone can turn you on?|A voice note|A slow smile|A thoughtful text
What’s your most revealing dating app prompt answer?|I like naps|My dog decides|Ask my friends
What’s the worst sexy outfit idea you’ve had?|Leather trousers|A tie only|A feather boa
What makes you nervous before a hookup?|Finding the place|Picking music|Whether the sheets are clean
What’s the funniest place you’ve flirted?|A queue|A funeral reception|A parent-teacher meeting
What do you wish dates asked you more often?|What makes you laugh?|What do you want?|Want to split dessert?
What’s one thing that makes you feel instantly desirable?|Being listened to|A specific compliment|Someone making a plan
What’s your favourite awkward post-date ritual?|Text my best friend|Replay every word|Order fries
What’s the pettiest reason you’ve rejected a date?|Bad hat|Slow texter|Says “expresso”
What’s a surprisingly romantic thing to do after sex?|Bring water|Find my glasses|Order breakfast
What’s your funniest bedroom miscommunication?|Wrong name|Wrong playlist|Wrong room
What’s a harmless secret you’d share on a date?|I read horoscopes|I sleep with socks|I hate fancy cheese
What’s your most obvious “I want a kiss” hint?|Long eye contact|I stop talking|I lean in and panic
What’s your worst almost-romantic timing?|They were leaving town|My parents called|The lights came on
What’s an unexpected green flag in bed?|Checking in|Laughing together|Finding the charger
What’s the funniest way someone has tried to seduce you?|Sent a calendar invite|Brought a sandwich|Quoted a movie
What do you want immediately after a great date?|A second date|A snack|To tell everyone
What’s your most awkward romantic voice note?|I sent a yawn|I said their name wrong|My mum walked in
What’s a sexy skill that’s actually practical?|Cooking|Listening|Making a bed
What would be your signature move in a rom-com?|Trip into their arms|Steal their fries|Miss the train
What’s the funniest thing you’ve said while trying to be sexy?|Are you comfortable?|Is the fan on?|I like your curtains
`,
);
add(
  "after",
  "dare",
  `
Deliver a dramatic pickup line to your own reflection.|Are you free tonight?|I like your face|We should split dessert
Give a 10-second TED Talk on the sexiest snack.|Warm toast|Mango slices|A perfect samosa
Flirt with someone using only a compliment about their shoes.|Great laces|Very confident soles|You walk with purpose
Read a fake late-night text in a soap-opera voice.|Are you awake?|I saved you pizza|Come see this meme
Do your best impression of someone trying to be seductive but sneezing.|Very smooth|Achoo, darling|That was planned
Invent an over-the-top name for your imaginary yacht.|The Love Boat|Wet Dream|Sail Me Maybe
Show a fully clothed red-carpet pose for a date night.|Hand on hip|Slow turn|One eyebrow raised
Give your hand a flirty compliment.|Nice fingers|Great grip|Very supportive
Say “I made you a playlist” like it’s a grand confession.|It has three songs|Track four is us|The cover is a selfie
Make up a 5-second bedroom perfume advert.|Notes of laundry|A hint of chai|Very questionable
Do an impression of your best post-date goodbye.|One more hug|See you soon|Text me when home
Invent a cheesy name for a kiss.|The smooch sprint|Lip meeting|The tiny romance
Seductively describe a completely ordinary object.|This charger|A soft towel|The spoon
Give the air a compliment like it’s your crush.|Lovely atmosphere|Nice invisible jacket|Great listening
Act out sending a risky text then regretting it.|Type|Delete|Throw phone
Make up three fake dating profile achievements.|Can parallel park|Owns a plant|Shares fries
Say “your order is here” in your best bedroom voice.|Delivery for one|Special sauce|Please sign here
Do a slow-motion walk to collect an imaginary rose.|The approach|The reach|The dramatic sniff
Give a five-second apology for being too attractive.|I’m working on it|It’s a burden|Sorry everyone
Describe an ordinary kiss like a food critic.|Subtle notes|A bold finish|Could use salt
Invent a secret code word for wanting to leave a date.|Need the blue socks|The moon is early|Order the soup
Make up a seductive weather forecast.|Warm front|Moist conditions|Storm expected later
Give the nearest pillow your best first-date question.|What’s your hobby?|Do you like snacks?|Where’s your charger?
Do a slow wink, then rate it out of ten.|A confident eight|A sleepy two|Needs rehearsal
Pretend to be a romance novelist describing a sandwich.|Our eyes met|The filling was warm|It was love at first bite
Make up a fake dating app notification.|Your crush liked chai|You matched with a lamp|Someone saved your playlist
Flirt with a chair using only movie quotes.|You had me at hello|Here’s looking at you|I’ll be back
Give your imaginary date a heartfelt compliment.|Great laugh|Nice energy|Lovely charger
`,
);
for (const [pack, types] of Object.entries(moreTopics))
  for (const [type, cards] of Object.entries(types))
    topics[pack][type] = [
      ...new Set([...(topics[pack][type] || []), ...cards]),
    ];
/** Next Truth or Dare card. This phone remembers what it has shown across visits. */
export function nextTopic(pack, type, group) {
  // Dares that need a partner come up half the time, and only with names added.
  const kind =
      group && type === "dare" && Math.random() < 0.5 ? "together" : type,
    deck = topics[pack][kind],
    key = "wheel-" + pack + "-" + kind,
    text = pickCard(
      deck,
      loadSeen(key, deck.length).map((i) => deck[i]),
    );
  markSeen(key, deck.length, deck.indexOf(text));
  return text;
}
