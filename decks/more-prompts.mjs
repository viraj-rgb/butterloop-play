// More cards for the four original games (three or more players).
// Append new lines at the end only: phones remember seen cards by position.
import { cards } from "../cards.mjs";
import { lines } from "./parse.mjs";

// Short noun phrases that fit nearly any blank. Bots draw from these.
const nouns = {
  classic: [
    "A suspicious samosa",
    "My landlord",
    "Two angry pigeons",
    "A broken umbrella",
    "My uncle’s advice",
    "Free Wi-Fi",
    "One wet sock",
    "A nap",
    "The group chat",
    "Expired milk",
    "A plastic chair",
    "My maths teacher",
    "An unpaid bill",
    "Leftover biryani",
    "A motivational poster",
    "The neighbour’s dog",
    "Pure panic",
    "A borrowed charger",
    "Someone else’s Netflix",
    "A very long voice note",
    "Cold chai",
    "My gym membership",
    "A family function",
    "Bubble wrap",
    "The last slice",
    "A lost parcel",
    "An awkward hug",
    "My search history",
    "Three alarms",
    "A coupon",
    "Garlic breath",
    "A tiny hat",
    "Monday",
    "A haunted fridge",
  ],
  after: [
    "My ex",
    "A silk blindfold",
    "Two shots of tequila",
    "The neighbours",
    "A squeaky bed",
    "Bad lighting",
    "My gym trainer",
    "Eye contact",
    "A broken zip",
    "Handcuffs",
    "The wrong name",
    "A smoke alarm",
    "Whipped cream",
    "A mirror",
    "Cramp",
    "An audience",
    "Lower back pain",
    "My smartwatch",
    "A calendar invite",
    "The dog",
    "A loud moan",
    "One sock",
    "My best friend’s cousin",
    "A towel",
    "Pure confidence",
    "A risky voice note",
    "Breakfast",
    "A hotel key",
    "My mum on video call",
    "A stopwatch",
    "Deep regret",
    "A cold hand",
  ],
};
const SAMPLE = 3;
const blanks = (pack, text) =>
  lines(text).map(({ prompt }, i) => ({
    prompt,
    replies: Array.from(
      { length: SAMPLE },
      (_, k) => nouns[pack][(i * SAMPLE + k) % nouns[pack].length],
    ),
  }));

export const more = {
  classic: {
    fill: blanks(
      "classic",
      `
Scientists have finally proved that ___ is alive.
I didn’t cry at the film. I cried at ___
The new national bird is ___
My therapist quit because of ___
The wedding was perfect until ___
I’d rather marry ___ than go on another blind date.
Breaking news: local man defeated by ___
The first thing aliens will ask us about is ___
My superpower is useless. I can control ___
I got a tattoo of ___
Grandma’s last words were “never trust ___”
The museum’s newest exhibit is just ___
I was fired for bringing ___ to work.
My new perfume smells like ___
The real treasure was ___ we ignored along the way.
In my will, I’m leaving you ___
My horror film is called “Night of ___”
The pilot announced we were landing because of ___
I found out I’m allergic to ___
The school play was ruined by ___
I’ve been ghosted by ___
My signature dish is ___ with extra salt.
I didn’t choose ___. It chose me.
The astronaut went to space to escape ___
I’m not lazy. I’m just protecting ___
The magician pulled ___ out of his hat.
My secret family recipe needs one cup of ___
The hotel gave us one star for ___
I’d start a religion around ___
My wedding vows will mention ___
The dentist found ___ between my teeth.
I once lost a fight to ___
You can’t buy happiness, but you can buy ___
The king was overthrown by ___
Our startup is like Uber, but for ___
I swiped right because of ___
The lift is broken because of ___
I have a restraining order against ___
The worst thing to find in your bed is ___
My autobiography has a whole chapter on ___
What’s that noise? Oh, it’s ___
Nobody warned me that adult life is mostly ___
The Olympics just added ___
The doctor looked worried and said “it’s ___”
I sold my kidney and bought ___
My first words were “___”
Instead of flowers, bring me ___
The only thing I learned in college is ___
I brought ___ to the potluck. Nobody spoke to me.
A clown’s biggest fear is ___
I have trust issues because of ___
Under my bed there is definitely ___
The cat has been plotting against ___
Rich people secretly bathe in ___
The time traveller only wanted to see ___
I faked my own death to avoid ___
My ringtone is the sound of ___
I would end a friendship over ___
The next pandemic will be caused by ___
My parrot only says “___”
The worst souvenir I’ve bought is ___
I told the police it was ___
The haunted house was scary because of ___
In 2050, children will have never seen ___
There’s a support group for people addicted to ___
The secret to a long marriage is ___
My phone autocorrects my name to ___
My neighbour thinks I’m a spy because of ___
The one thing I’d save from a fire is ___
I peaked the day I met ___
The gym now charges extra for ___
Santa stopped visiting because of ___
My evil twin is obsessed with ___
The bride walked in to a song about ___
I’m writing a poem about ___
The museum guard caught me licking ___
My dog left me for ___
Love is blind, but it can still smell ___
The worst pizza topping ever invented is ___
I run faster when I think about ___
`,
    ),
    hot: blanks(
      "classic",
      `
___ is a red flag nobody talks about.
___ is only fun for the first ten minutes.
___ peaked ten years ago.
___ should be taught in school.
___ is a personality trait now.
___ is worse than people admit.
___ should cost twice as much.
___ is for people with no friends.
___ is the best thing about getting older.
___ should be banned at weddings.
___ is just showing off.
___ is a scam everyone accepts.
___ is better alone.
___ makes you look desperate.
___ is the most useless school subject.
___ is a bigger flex than money.
___ is perfectly fine to lie about.
___ should never be said in a job interview.
___ is a good reason to end a friendship.
___ is more stressful than work.
___ is the best smell in the world.
___ is a crime against breakfast.
___ will be embarrassing in ten years.
___ is the most overrated city.
___ is the most overrated film.
___ is the most annoying app.
___ is what’s wrong with our generation.
___ is what our parents got right.
___ is an acceptable dinner for an adult.
___ deserves an apology from everyone.
___ should be a public holiday.
___ is the worst superpower.
___ is the hardest thing to say out loud.
___ is worth going into debt for.
___ is never worth the queue.
___ is the best excuse to leave early.
___ is a terrible gift.
___ is cooler than it was in school.
___ should be allowed on planes.
___ is the most boring sport to watch.
___ is secretly everyone’s guilty pleasure.
___ is the best invention of the century.
___ is the rudest thing you can do at dinner.
___ is a skill, not a talent.
___ is better the next day.
___ is a waste of a weekend.
___ should be free for everyone.
___ is the best season to fall in love.
___ is worth waking up at 5 a.m. for.
___ is an instant mood killer.
___ is what separates kids from adults.
___ makes any film better.
___ is the most dangerous household item.
___ is too expensive for what it is.
___ should come with a warning label.
___ is the most trustworthy profession.
___ is the least trustworthy profession.
___ is a fair reason to block someone.
___ is better as a kid.
___ is the best part of any wedding.
___ is something you should never share.
___ is only popular because of the internet.
___ is a lie we tell children.
___ is the ultimate comfort food.
___ is the worst thing to hear from a doctor.
___ is a good test of character.
___ should have stayed in the 2000s.
___ needs to make a comeback.
___ is braver than people think.
___ is a perfectly good reason to cry.
`,
    ),
    red: blanks(
      "classic",
      `
They have a shrine to ___
They introduced me to their parents as ___
They take ___ on every holiday.
They got a tattoo of ___ on their neck.
They won’t eat anything except ___
They broke up with their ex over ___
They talk to ___ more than they talk to me.
They have strong opinions about ___
They cry whenever they see ___
They spent their whole salary on ___
They have never heard of ___
Their biggest fear is ___
They practise ___ in the mirror.
They asked me to pay for ___
Their childhood dream was to marry ___
They store ___ in the bathroom.
They believe ___ is a government plot.
Their job title is “Head of ___”
They named their car after ___
They keep a spreadsheet of ___
They only shower after ___
They’re banned from the mall because of ___
They think ___ is a love language.
They proposed with ___
Their fridge has one shelf just for ___
They set an alarm for ___ every night.
They brought ___ to a funeral.
They carry ___ in their wallet.
They pick their teeth with ___
They have a separate phone just for ___
Their best friend is ___
Their karaoke song is about ___
They post daily updates about ___
They get jealous of ___
They still sleep with ___
They clap for ___
They whisper “perfect” when they see ___
Their dating profile says “must love ___”
They lied about ___ on our first date.
They licked ___ to claim it.
They only tip in ___
They have framed photos of ___
They argue with strangers about ___
They told the waiter about ___
They wear ___ to weddings.
They reply to everything with “___”
Their mum still helps them with ___
They judge people by their ___
They stole ___ from a restaurant.
They call themselves “the king of ___”
They have an emergency supply of ___
They won’t date anyone who dislikes ___
They keep asking me to smell ___
They consider ___ a breakfast food.
They made me sign a contract about ___
Their therapist asked for a break from ___
They think they invented ___
They read ___ out loud on the train.
They fall asleep to the sound of ___
Their screensaver is a slideshow of ___
They ranked all their exes by ___
They forgot my birthday but remembered ___
They keep ___ from every person they’ve dated.
They use ___ as a pillow.
They’ve been in three fights over ___
They brush their teeth with ___
They ask every waiter for ___
They named their Wi-Fi after ___
They can’t leave home without kissing ___
They started a petition to ban ___
`,
    ),
    who: cards(`
What’s the pettiest thing you’ve ever done?|Unplugged a charger|Changed the Wi-Fi name|Ate the last slice out of spite
What’s a rule you live by?|Never skip dessert|Reply tomorrow|Trust no one before chai
What’s a compliment you’ve never forgotten?|You smell nice|You’re the funny one|You explain things well
Which smell takes you straight back in time?|New textbooks|Petrol|My grandmother’s kitchen
What’s the longest you’ve held a grudge?|Two years|Since kindergarten|A solid afternoon
What’s the best lie you’ve ever got away with?|The dog did it|I was in the library|It was on sale
What do you do that you hope nobody has noticed?|Sniff my clothes|Count stairs|Talk to myself
What did you last cry about?|A dog video|An onion, honestly|A mean email
What would your villain name be?|The Procrastinator|Doctor Nap|Lady Overthink
Which famous person would you be friends with?|A cricketer|A grumpy chef|A quiet actor
What’s the most trouble you’ve been in?|Broke a window|Lost a passport|Skipped a whole week
What’s one thing you’d un-invent?|Read receipts|Leaf blowers|Group projects
What’s your most controversial food opinion?|Fruit in salad is wrong|Biryani needs potato|Cake is overrated
What’s a weird thing you do when alone?|Interview myself|Dance to adverts|Eat over the sink
What’s the worst advice you’ve followed?|Just be yourself|Cut your own fringe|Buy the dip
What’s the strangest dream you remember?|My teeth became rice|I married a lamp|I was late to space
Which decade would you live in?|The 90s|The 70s|2050
What’s something you’re oddly good at?|Guessing prices|Peeling oranges|Parallel parking
What was your first online username?|cooldude_99|sparkle.panda|killer_x
What would you do if the internet died for a day?|Sleep|Panic|Finally clean my room
What’s a small thing that makes you happy?|Cold pillow|Exact change|An empty lift
What’s your worst fashion era?|Skinny ties|All neon|Cargo everything
What are you secretly competitive about?|Step counts|Scrabble|Who sleeps less
Which film can you quote from start to end?|3 Idiots|Shrek|Mean Girls
What’s the most childish argument you’ve had?|Who sits in front|Which colour is best|Whose turn it was
What do people always get wrong about you?|That I’m angry|That I’m rich|That I’m listening
What’s the last thing you searched for?|How to boil eggs|Is it a holiday tomorrow|Shoes
What’s a phrase you say too much?|Literally|To be fair|One second
What’s something you’d happily do for free?|Taste food|Name babies|Pet dogs
What’s your worst travel story?|Wrong train|Lost bag|Food poisoning in a bus
What would you ban from weddings?|Speeches|Tight shoes|Drones
Which person do you call when you mess up?|My sister|My roommate|Nobody
What’s the bravest thing you’ve done?|Quit|Said sorry first|Ate street sushi
What’s a sound you find comforting?|Rain|A ceiling fan|The kettle
What’s the worst thing you’ve eaten to be polite?|Raw onion curry|Burnt cake|Mystery meat
What do you want on your gravestone?|Finally asleep|Told you I was ill|Back in five
What’s one app you’d delete for everyone?|The one with reels|The work one|All of them
What did you get told off for as a kid?|Talking|Drawing on walls|Asking why
What’s your most used excuse?|Bad signal|I just saw this|I’m five minutes away
What is a hill you’ll die on?|Rain is good weather|Books beat films|Naps are productive
What’s the oldest thing you own?|A blanket|A coin|My phone, basically
What’s your guilty pleasure song?|A 2010 party song|A jingle|A devotional remix
What would make you quit your phone?|A big bet|Heartbreak|Nothing
What’s the kindest thing a stranger did for you?|Paid my bus fare|Returned my wallet|Shared an umbrella
What’s your hidden talent at parties?|Leaving unseen|Finding snacks|Making playlists
What’s the most money you’ve wasted at once?|A course|Concert tickets|A broken scooter
What’s the first thing you’d buy if you won big?|A house for my parents|A silly car|Silence
Which chore would you pay to never do again?|Dishes|Ironing|Cleaning the bathroom
What do you miss about being ten?|Summer holidays|No bills|Being carried to bed
What’s a tiny lie on your CV?|Excel expert|Fluent French|Team player
`),
  },
  after: {
    fill: blanks(
      "after",
      `
The sexiest thing you can do in the dark is ___
I knew it was a one-night stand when I saw ___
We tried a new position called “The ___”
My safe word saved me from ___
Foreplay should always include ___
The condom broke because of ___
I’ve never come so close to ___ in my life.
Our sex tape would be called “___”
The last thing I licked was ___
I only take my clothes off for ___
They tied me up with ___
My toy drawer is just batteries and ___
I moaned so loudly that ___ woke up.
The strip club banned me for ___
My fantasy involves a stranger, a lift and ___
Nothing kills a boner like ___
Nothing makes me wetter than ___
I faked it because of ___
Tantric sex is just regular sex plus ___
We had sex on ___ and I regret nothing.
My ex could only finish while thinking of ___
Our threesome failed because of ___
The hotel charged us extra for ___
I put chocolate sauce on ___
My kink is ___, but only on weekends.
The walk of shame was worse because of ___
I matched with them because of ___
My dirtiest secret starts with ___
They whispered “___” and I left.
He said size doesn’t matter. Then I saw ___
She slapped my ass and yelled “___”
My OnlyFans would mostly feature ___
The priest was not ready to hear about ___
I got a rash from ___
The couple next door is into ___
We role-played as a plumber and ___ got jealous.
I can unhook a bra using only ___
My longest relationship is with ___
The orgy ran out of ___
After sex, I always crave ___
The best lubricant is ___
I sat on their face and thought about ___
My next bad decision will involve ___
Never have sex near ___
Rough sex, but make it ___
I hid ___ before my parents visited.
The massage had a happy ending: ___
My pubes are shaped like ___
Naked yoga was ruined by ___
The kinkiest thing in my kitchen is ___
My body count includes ___
I got caught with my trousers down and ___
Bend me over and show me ___
Viagra’s new slogan is “___”
I left a five-star review for ___
My last sext just said “___”
`,
    ),
    hot: blanks(
      "after",
      `
___ is overrated in bed.
___ is underrated in bed.
___ is cheating, no debate.
___ is not cheating.
___ is the best part of sex.
___ is the most awkward part of sex.
___ is hotter than being naked.
___ should be discussed before the first time.
___ is a dealbreaker in bed.
___ is the least sexy thing people think is sexy.
___ is better than an orgasm.
___ is worse than no sex at all.
___ ruins friends with benefits.
___ should be normal by the third date.
___ is the most overrated position.
___ is a good reason to fake it.
___ is never a good reason to fake it.
___ is the biggest lie on dating apps.
___ is too intimate for a hookup.
___ is the right way to end a hookup.
___ is the sexiest thing a person can say.
___ is the worst thing to say during sex.
___ belongs in every bedroom.
___ has no place in a bedroom.
___ is what makes someone good in bed.
___ is an ick you can’t come back from.
___ is the best place outside a bed.
___ matters more than size.
___ is a fair reason to stop halfway.
___ is a kink everyone has but nobody admits.
___ is weird until you try it.
___ is the best revenge on an ex.
___ is the worst way to be dumped.
___ is hotter in theory than in practice.
___ should be on every first date.
___ is a sign they only want sex.
___ is a sign they’re falling for you.
___ is an acceptable reason to sleep with an ex.
___ is the sexiest body part.
___ is the most neglected body part.
___ is more fun with the lights on.
___ is the perfect length for a session.
___ is the best thing to do right after.
___ is worth waking the neighbours for.
___ should stay a fantasy.
___ is what people really want on a Friday night.
___ is a bigger turn-on than money.
___ makes a one-night stand worth it.
___ is a good test before moving in together.
___ is too much too soon.
`,
    ),
    red: blanks(
      "after",
      `
They keep a trophy for ___
They asked me to call them “___”
They film ___ and call it art.
They only get hard for ___
They brought ___ to a threesome.
They won’t have sex without ___
They stopped to eat ___ halfway through.
They have a poster of ___ above the bed.
They finish and immediately mention ___
They asked if ___ could watch.
They use ___ as lube.
They own handcuffs but lost ___
They compared me to ___
They narrate sex like ___
They named their ass “___”
They cried and blamed ___
Their safe word is my ___
They high-five me after ___
They measured ___ in front of me.
They sent my nude to ___ for feedback.
They shave their legs with ___
They treat my clit like ___
They charge by ___
They have a loyalty scheme for ___
They set a timer for ___
Their favourite foreplay is ___ on full volume.
They want ___ to be our third.
They wear ___ and nothing else.
They told their mum about ___
They put ___ on my pillow afterwards.
They asked to borrow ___ mid-thrust.
They have a sex injury from ___
They say “brace yourself” before ___
They learned everything about sex from ___
They keep their socks on because of ___
They sniffed ___ and winked.
They call sex “___”
They roll over and start talking about ___
Their dirty talk is mostly about ___
They bite ___ without asking.
They have a tattoo of ___ on their thigh.
They asked for a refund on ___
They schedule sex around ___
Their idea of kinky is ___
They got jealous of my ___
They keep used condoms next to ___
They refuse to kiss after ___
They moan like ___
They logged our night in ___
They still have their ex’s ___
`,
    ),
    who: cards(`
What’s the riskiest place you’ve done something naughty?|A stairwell|A beach|A parked car
What’s a fantasy you’ve never told a partner?|Being watched|A stranger at a hotel|Being completely in charge
What’s the most you’ve done on a first date?|Everything|A kiss and a half|Held hands
What’s the first thing you want someone to take off?|Their shirt|Their glasses|My clothes
Which word turns you on when whispered?|Stay|Please|Now
What’s the worst thing to happen to you mid-sex?|Cramp|A phone call from Dad|The bed gave up
How would you describe your sex life in three words?|Under heavy construction|Surprisingly good lately|Loading, please wait
What’s your biggest bedroom insecurity?|My stomach|The noises I make|Being too quiet
What’s the longest you’ve gone in one go?|All night|Twenty honest minutes|A full playlist
What’s your most-used category, be honest?|Amateur|Anything with a plot|I read instead
What’s the dirtiest thing someone’s said to you?|Not here, but wow|Don’t move|Do that again
What’s something you tried once and never again?|Shower sex|Food in bed|A costume
What’s a turn-on you’d be shy to explain?|Forearms|Being ignored a little|The smell of rain on someone
Who was the best kisser of your life?|A stranger|My ex, annoyingly|Someone I shouldn’t name
What makes you instantly undress someone in your head?|A suit|A low laugh|Rolled sleeves
What’s the last thing that made you horny?|A song|A text|This game
When did you last have sex?|This week|I’d need a calendar|This morning
What’s the strangest thing you’ve used as a sex toy?|No comment|A scarf|My imagination
What’s your secret move?|Behind the ear|The slow stop|Eye contact, then nothing
Which rule have you broken for good sex?|Never text an ex|Never on a weeknight|Never at work
What’s the worst thing you’ve heard in bed?|Is it in?|Are you done?|Hold on, it’s my mum
What do you think about to last longer?|Tax|Cricket stats|Old exam papers
What’s your honest number of rounds?|One|Two and a nap|Depends on dinner
What’s the best thing you’ve ever been called in bed?|Trouble|Perfect|My name, twice
What’s a thing you want done to you tonight?|A long massage|Kisses down my back|Being pinned
Which celebrity gets a free pass?|A certain cricketer|A brooding actor|A pop star
What’s the pettiest reason you’ve refused sex?|Bad joke|New sheets|The match was on
How did your worst hookup end?|In a cab in silence|With a lecture|With pizza, so not bad
What’s your walk-of-shame record?|Two bus changes|Three streets barefoot|Straight to a meeting
What’s the most honest thing in your bedside drawer?|Batteries|Old receipts|Something purple
What do you do when someone’s bad at it?|Give directions|Take over|Fake a cramp
What’s a part of your body you love being touched?|Lower back|Scalp|Hips
What’s your make-out soundtrack?|Slow R&B|Rain sounds|Whatever covers the noise
What’s the most reckless thing you’ve done for sex?|A six-hour bus|Skipped a wedding|Climbed a gate
What would you confess to this group after three drinks?|Who I fancy here|My number|My search history
What’s the hottest non-sexual thing a partner’s done?|Cooked for me|Fixed my bike|Defended me
What’s a kink you respect but don’t share?|Feet|Balloons|Being shouted at
What’s your go-to move on a dance floor?|Close behind|Hands on hips|Panic and spin
How do you want to be woken up?|Slowly, by hand|With coffee|By nobody before ten
What’s your most embarrassing sex noise story?|A squeak|A duet with the bed|The neighbour clapped
What’s your worst sexting autocorrect?|Duck me|I want your diction|I’m so hungry for you
What did you think sex would be like, and wasn’t?|Quieter|Longer|More elegant
What’s your favourite thing to wear to be undressed?|A shirt with buttons|Good underwear|Nothing complicated
Which emoji have you used most for sex?|👀|🔥|🍑
What’s the most romantic sex you’ve had?|On a rooftop|During a power cut|After a long trip
What’s one thing people should stop doing in bed?|Rushing|Asking for ratings|Biting too hard
What’s a compliment on your body you still think about?|My shoulders|My smile lines|My arse
What would you do with one night and no consequences?|An ex|Two strangers|Sleep twelve hours
`),
  },
};
