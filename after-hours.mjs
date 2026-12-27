import { cards } from "./cards.mjs";
export const afterHours = {
  fill: cards(`
My safe word is ___|Paneer|Unsubscribe|Mummy
I tried dirty talk and said “___”|Kindly do the needful|Present, ma’am|Payment received
The bed broke. I blamed ___|Leg day|The upstairs neighbours|Gravity
I meant to send a nude. I sent ___|My Aadhaar photo|A picture of my lunch|My screen time report
My sex life in one emoji is ___|🪫|🫠|🦗
My last hookup deserves a medal for ___|Speed|Attendance|Creative excuses
My bra came off. Out fell ___|An AirPod|Emergency cash|A French fry
The worst song to have sex to is ___|Baby Shark|The national anthem|My alarm
I got a hickey. I told Mum it was ___|A mosquito with ambition|A curling iron|A Bluetooth mark
I named my vibrator ___|Vijay|Low Battery|The substitute
The condom glows in the dark. So does ___|My retainer|His smartwatch|The exit sign
I’d trade a night with my crush for ___|Free rent|Eight hours of sleep|My hairline back
My most embarrassing turn-on is ___|Good parking|A rolled-up sleeve|Excel shortcuts
We got naked. Then we heard “___”|Your order is here|Alexa, lights on|Is this seat taken?
My bedroom nickname would be ___|Buffering|The intern|One Hit Wonder
I left their place wearing nothing but ___|A hotel towel|Confidence|A raincoat
`),
  who: cards(`
What turns you on way too easily?|A deep voice|Eye contact across a room|A good perfume
What’s your go-to excuse to stay the night?|My phone died|One more episode?|Cabs are too expensive
What’s your worst flirting habit?|Calling them bro|Laughing at everything|Replying to a year-old photo
What’s the thirstiest text you’ve sent?|Send that gym pic again|My flatmate’s away|Still up?
Where do you like being kissed most?|My neck|My forehead|Behind my ear
What’s your favourite part of a hookup?|The first kiss|The tension beforehand|The food afterwards
What’s the last thing you hid from a date?|My laundry pile|My ex’s hoodie|My search history
What makes you lose interest mid-kiss?|Open eyes|A wet moustache|A running commentary
What’s one thing you’d like to try in bed?|A blindfold|Taking the lead|An entire night of sleep
What’s your tell when you’re horny?|I bite my lip|I send voice notes|I start complimenting people
What’s your biggest weakness in an ex?|Their laugh|The way they smell|Their late-night voice
What’s the boldest move you’ve made on a date?|Asked for a kiss first|Booked the next date|Gave them my number on a receipt
What do you secretly want after sex?|A cuddle|A shower together|Cheese toast
What do you notice first on a naked date?|Their tattoos|Their smile|Whether they kept the socks on
What’s the weirdest place you’ve had a crush on someone?|The dentist’s office|A passport queue|A blood donation camp
Which fictional adult would you sleep with?|A pirate captain|A vampire count|The villain in a suit
`),
  hot: cards(`
___ is hotter than abs.|A nice voice|Being able to cook|Good manners
___ counts as cheating.|Sexting an ex|Secret dates|Keeping a dating app
Sex is better with ___ on.|The lights|Music|Socks
___ is worse than bad sex.|Bad kissing|A boring date|A surprise bill
___ should always make the first move.|The taller one|Whoever asked for the date|The shy one
___ is too soon to say “I love you”.|After sex|Before breakfast|Six months
___ ruins a nude.|A dirty mirror|A thumbs-up reply|A watermark
___ is the sexiest accent.|French|Mumbai English|Irish
___ is a terrible place to hook up.|A car|A tent|A friend’s wedding
___ is more intimate than sex.|Washing someone’s hair|Sharing a password|Sleeping in the same bed
___ makes dirty talk awkward.|Baby voices|Full legal names|Saying please
___ is the worst thing to fake.|An orgasm|Being single|Liking their friends
___ is a good reason to text your ex.|Great sex|A birthday|A missing charger
___ is the hottest thing to wear to bed.|An oversized tee|Nothing|Matching pyjamas
___ is off-limits on a first date.|Talking about exes|Sex|Splitting the bill
___ is the best time for sex.|Before breakfast|After a fight|A rainy afternoon
`),
  red: cards(`
They moan the name of ___|Their gym trainer|My best friend|An IPL team
They keep ___ next to the condoms.|A stopwatch|A tip jar|A loyalty card
They rate my kiss out of ___|Five stars|Ten exes|Their last three dates
Their sex playlist starts with ___|A podcast ad|A motivational speech|Their own voice
Right after sex they ask “___”|Can you pay for parking?|What was your name again?|Can I get a review?
Their idea of foreplay is ___|A PowerPoint|A firm handshake|Reading my horoscope
They call their private parts ___|The management|Junior|A limited edition
They bring ___ to our first hookup.|A ring light|Matching jerseys|A packed lunch
Their bedroom mirror says “___”|Try harder|Smile, champion|Visitors must sign out
They kiss like ___|A vacuum cleaner|A confused fish|A hungry puppy
Their signature move in bed is ___|Snoring|Stealing the blanket|The worm
Their dating bio says “___”|My wife made this account|Here for your Wi-Fi|Looking for a sponsor
They only take their clothes off after ___|A countdown|Checking their step count|A drumroll
They flirt by sending photos of ___|Their toes|Their payslip|Their hair transplant
They stop mid-kiss to check ___|Their fantasy team|Their reflection|Their ex’s location
They refuse to take off their ___ during sex.|Backpack|Bike helmet|Office ID
`),
};

const extra = (rows) => cards(rows);
afterHours.fill.push(
  ...extra(`
I sent a risky text to ___ by mistake|My dentist|The family group|My manager
My flirting style is mostly ___|Typing and deleting|Sending a meme|Eye contact then panic
The mood was ruined by ___|A delivery notification|My flatmate’s cooking|A phone alarm
My worst date outfit included ___|Gym shorts|A raincoat|My lucky hoodie
I got caught practising a kiss on ___|My hand|A pillow|The mirror
My pickup line should be ___|Are you a charger?|Did it hurt?|Is this seat taken?
My thirst trap was interrupted by ___|A parcel delivery|My mum calling|A low battery warning
My bedroom is 90% ___|Laundry|Fairy lights|Unfinished snacks
I was trying to look seductive but ___|I sneezed|My knee clicked|The music changed
I sent a spicy photo of ___|My dinner|My elbow|The ceiling fan
My crush texted “come over” and I brought ___|A toothbrush|A board game|Leftover curry
The worst thing to say after a kiss is ___|Was that it?|You look like your profile|I should go revise
My best seduction tactic is ___|Making tea|Remembering their order|Finding the good blanket
My bedroom has mood lighting from ___|A broken lamp|My laptop screen|The fridge door
I tried to be mysterious and said ___|I know a place|I have a coupon|The bus is coming
Our make-out session got rated one star by ___|My cat|The building security|The Uber driver
A very flirty emoji is ___|🫠|🍞|🧾
My post-date text was just ___|Made it home|Nice shoes|Send the playlist
The sexiest household object is ___|A dishwasher|A clean bedsheet|A working fan
Our safe word should be ___|Tax audit|Mild inconvenience|Please hydrate
`),
);
afterHours.who.push(
  ...extra(`
What’s the boldest text you’ve sent?|Come over?|I miss your face|I saved you a seat
What’s a surprisingly attractive skill?|Cooking well|Changing a tire|Being good with kids
What’s your funniest date disaster?|Wrong restaurant|A split trouser seam|We both knew the same ex
What’s your most obvious flirting tell?|I laugh too much|I fix my hair|I forget my own sentence
What’s a small gesture that gets you?|A jacket offered|A thoughtful text|Remembering my coffee
What’s your most awkward kiss story?|Bumped teeth|Wrong direction|A phone rang mid-kiss
What’s your favourite kind of tension?|Almost holding hands|A long look|Waiting for the text
What’s a harmless fantasy you have?|A hotel with room service|A surprise date|A whole weekend offline
What’s your funniest post-hookup moment?|Ordered breakfast|Couldn’t find my socks|Said “nice meeting you”
What do you find attractive that others might not?|Quiet confidence|A neat handwriting|A good laugh
What’s your biggest first-date green flag?|Kind to staff|Asks good questions|Shares dessert
What’s the worst line someone used on you?|You look familiar|Are you from here?|Can I borrow your charger?
What would make you cancel a second date?|Rude to staff|Only talks about crypto|Calls everyone “bro”
What’s your most chaotic crush?|A flatmate’s friend|A professor’s twin|Someone in the queue
What do you secretly want more of in bed?|Kissing|Laughing|A glass of water
What’s one thing you would never fake for a date?|My interests|My laugh|Being a morning person
What’s the weirdest thing you find sexy?|Good posture|A rolled sleeve|A very clean kitchen
What’s a text that would make you blush?|I made you a playlist|I saved you dessert|Thinking of you
Who was your most unexpected crush?|A rival|A friend’s sibling|A character in a suit
What makes you feel wanted?|A thoughtful check-in|Being listened to|A spontaneous kiss
What’s your favourite place for a first kiss?|Outside the cinema|By the car|In the rain
What’s your most awkward morning-after line?|Is that my sock?|Do you want coffee?|Your cat likes me
What’s a date activity you secretly love?|Arcade games|Bookstore browsing|Late-night food
What’s your most embarrassing secret turn-on?|Competence|A nice voice|Someone who can parallel park
What’s your perfect after-date text?|Home safe?|That was fun|Want to see my dog?
`),
);
afterHours.hot.push(
  ...extra(`
___ is a better first move than a DM.|A compliment|A smile|A meme
___ makes flirting instantly awkward.|A handshake|A voice note|The word “m’lady”
___ is the best place for a first kiss.|Outside the cinema|In the rain|By the taxi
___ is more intimate than a nude.|A playlist|A voice note|Sharing your location
___ is a terrible time to sext.|During a family dinner|At work|In the group chat
___ makes a date instantly hotter.|Good manners|A good laugh|Remembering my order
___ should be a required bedroom skill.|Making the bed|Communicating|Finding the charger
___ is the funniest post-hookup snack.|Cheese toast|Cereal|A full biryani
___ is an underrated turn-on.|Good parking|A clean bathroom|A calm voice
___ should be banned from bedroom playlists.|Baby Shark|The news theme|A motivational podcast
___ is a bigger mood killer than bad kissing.|A phone call|A smoke alarm|A roommate asking for Wi-Fi
___ is a good reason to text an ex.|A shared playlist|A forgotten jacket|Absolutely nothing
___ is a sexy thing to be good at.|Listening|Cooking|Reading a map
___ is more awkward than buying condoms.|The cashier knows your dad|A coupon won’t scan|Meeting a flatmate
___ should stay on during sex.|Socks|A playlist|The fan
___ is the worst thing to hear mid-kiss.|Your mum’s calling|The food is here|Is this a good angle?
___ is a better way to say “come over”.|I made snacks|Your dog misses me|I saved you a blanket
___ is the least sexy date location.|A bank queue|The dentist|The passport office
___ is too much for a first date.|A love playlist|A joint calendar|Meeting the parents
___ is the ultimate sign of chemistry.|Finishing each other’s fries|Laughing at the same joke|Sharing the charger
`),
);
afterHours.red.push(
  ...extra(`
They whisper “sexy” like ___|A school principal|A GPS|A weather reporter
They send a nude with ___|A work badge|A laundry basket|A dramatic filter
Their bedroom playlist starts with ___|The news|A meditation track|The canteen jingle
After the kiss they ask ___|Did you see my story?|Want to split the bill?|Do you have a charger?
Their secret turn-on is ___|Ironed pillowcases|Good tax planning|A labeled spice rack
They arrive for a hookup wearing ___|A bike helmet|A reflective vest|A hotel robe
They describe their body as ___|A limited edition|Under construction|Premium subscription
Their dirty talk sounds like ___|A customer survey|A team meeting|A recipe video
Their bedside table holds ___|An inhaler|Three chargers|A framed selfie
They rate their kissing as ___ out of 10|A confident 11|Depends on the lighting|Pending review
Their aftercare plan is ___|A glass of water|A snack review|Calling their mum
They keep condoms next to ___|A stapler|A box of cereal|Their work ID
They say “I’m a good kisser” before ___|A sneeze|A burp|Asking for directions
Their fantasy date includes ___|A dentist appointment|Grocery shopping|A tax refund
They bring ___ to the bedroom|A ring light|A packed lunch|Noise-cancelling headphones
Their flirting opener is ___|Want to see my spreadsheet?|Are you free for a survey?|My mum loves you
Their sexiest feature is ___|A working printer|Good posture|Their shoe collection
They say “I’m very adventurous” then ___|Order plain pasta|Choose the same movie|Ask for directions
Their bedroom rule is ___|No shoes, no socks|No talking before coffee|No skipping the playlist
`),
);
