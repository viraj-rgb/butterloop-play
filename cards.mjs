// One prompt and three short alternatives for the bots.
export function cards(text) {
  return text
    .trim()
    .split("\n")
    .map((line) => {
      const [prompt, ...replies] = line.trim().split("|");
      return {
        prompt,
        replies: replies.length
          ? replies
          : [
              "A suspiciously confident answer",
              "My last functioning brain cell",
              "The group chat knows",
            ],
      };
    });
}
export const classic = {
  fill: cards(`
My only job in the group project was ___|Making the group chat|Ordering food|Changing the font
Our professor banned ___ in class.|Eye contact|Hope|Breathing too loudly
My biggest talent is ___|Missing deadlines|Finding free food|Sleeping upright
My attendance is lower than ___|My phone battery|My standards|The canteen prices
I would sell my best friend for ___|A free trip|Two samosas|A window seat
I opened my bag and found ___|A fossilised banana|Someone’s slipper|Last year’s notes
The secret ingredient in hostel food is ___|Fear|Yesterday’s lunch|Chalk
I got kicked out of the library for ___|Snoring|Starting a podcast|Taking attendance
My résumé says I’m good at ___|Looking busy|Copy and paste|Making excuses
My mum thinks I’m studying. I’m actually ___|Naming my future dog|Watching a pigeon|Ordering dessert
My bank balance just said “___”|Get a job|Who are you?|Try again next month
The worst name for a college fest is ___|Backlog Bash|Attendance Day|Parent Trap
My last brain cell is busy ___|Loading|Applying for leave|Picking a song
I’d skip my own wedding for ___|A nap|An India final|Free biryani
Our group chat should be called ___|Typing…|Plans That Never Happen|The Complaint Box
My dream job is professional ___|Napper|Meme inspector|Chai taster
My Wi-Fi password is ___|AskDad|NiceTry|PayRentFirst
The one thing I’d bring to a zombie fight is ___|My fastest friend|A pressure cooker|A selfie stick
My alarm should scream “___”|Free breakfast!|Mum’s coming!|Quiz in five minutes!
My villain story starts with ___|A blue tick|A group assignment|One missing sock
`),
  who: cards(`
What’s your weirdest snack combo?|Chips and curd|Fries in ice cream|Mango with ketchup
What’s your most useless talent?|Wiggling my ears|Guessing ad jingles|Sleeping anywhere
What’s your usual excuse for being late?|Traffic|My alarm betrayed me|I was looking for socks
What did you fear as a kid?|The pressure cooker|Escalators|The dark hallway
What would you buy with your last ₹100?|Momos|An auto ride|Iced coffee
What’s your most used emoji?|😭|🙃|💀
What’s the weirdest thing in your bag?|A spoon|One sock|A tiny screwdriver
What song do you sing in the shower?|My own remix|The birthday song|Whatever my neighbour plays
What’s a food you pretend to like?|Sushi|Oats|Dark chocolate
What’s your first move when you see a crush?|Look away|Fix my hair|Check my phone
What’s your secret nickname at home?|Laddoo|Chotu|Boss
What did you want to be at age six?|A pilot|A superhero|An ice cream seller
What’s the last thing you lost?|My earphones|My ID card|My patience
What’s your favourite way to waste time?|Reading reviews|Reels|Planning trips
What’s one thing you never share?|My fries|My charger|My pillow
What do you always order at the canteen?|Chai|Cold coffee|Nothing, I steal bites
`),
  hot: cards(`
___ is better cold.|Pizza|Coffee|Chocolate
___ should be free on campus.|Printing|Tea|Parking
___ is the worst pizza topping.|Pineapple|Corn|Olives
___ is overrated.|Gym selfies|Beach trips|College fests
___ is the best place for a first date.|A bookshop|A food stall|A bowling alley
___ is a waste of money.|Concert tickets|Fancy water|Branded shoes
___ is the worst seat in class.|The front row|The middle seat|Next to the door
___ beats coffee.|Chai|Sleep|Lemon soda
___ should be an Olympic sport.|Bargaining|Napping|Finding parking
___ is a valid excuse to skip class.|Rain|A haircut|A friend’s birthday
___ is the worst film snack.|Nachos|Popcorn|Anything crunchy
___ belongs in the fridge.|Ketchup|Bread|Chocolate
___ is the best midnight snack.|Maggi|Leftover rice|Toast
___ is the worst text reply.|K|A thumbs-up|Haha
___ makes any party better.|Karaoke|A dog|An early finish
___ should count as exercise.|Shopping|Dancing|Running for the bus
`),
  red: cards(`
They clap whenever ___|The lift opens|They finish a meal|I finish a sentence
They bring ___ on our first date.|Their mum|A measuring tape|Their own chair
Their phone wallpaper is ___|Their own abs|My old profile picture|A QR code
They eat pizza with ___|A spoon|Tea|The box
They call me ___ in public.|Bro|My full legal name|Backup
Their only hobby is ___|Arguing online|Counting calories|Watching themselves dance
They smell like ___|A wet towel|Too much perfume|An onion
Their alarm sound is ___|Their own laugh|A police siren|A baby crying
They make me pay for ___|Petrol by the kilometre|A free sample|Their ex’s birthday gift
Their biggest flex is ___|A blue tick|Winning in kindergarten|Their dad’s car
They say “I love you” to ___|The delivery guy|Every mirror|My dog first
They keep ___ under their pillow.|A spare sandwich|A photo of themselves|The TV remote
They wear ___ to the gym.|Jeans|A tie|Sunglasses
Their idea of a gift is ___|A coupon that expired|Their autograph|A gym membership
Their first text is “___”|Send your marksheet|Do you have Netflix?|What’s your blood group?
They chew louder than ___|A tractor|My ringtone|The cinema speakers
`),
};

const extra = (rows) => cards(rows);
classic.fill.push(
  ...extra(`
My browser history would worry ___|My mother|My professor|The IT guy
The Wi-Fi password should be ___|PleasePayTheBill|NotTheExamAnswer|AskTheDog
I got famous for ___|Falling asleep in class|One dramatic sneeze|A very specific sandwich
My superhero name is ___|Captain Procrastination|The Human Alarm|Professor Snacks
The worst thing to hear during an exam is ___|Time’s up|Surprise oral test|The Wi-Fi is down
My group project role is ___|Moral support|Last-minute slides|Finding the meeting link
I accidentally sent ___ to the class group|A voice note of me singing|A screenshot of the chat|My grocery list
My phone battery dies whenever ___|I leave home|Someone says selfie|I need the map
My autobiography would be called ___|I’ll Do It Tomorrow|Where’s My Charger?|That Wasn’t My Alarm
The canteen ran out of ___ and campus panicked|Chai|Momos|The only edible option
My most dramatic exit was from ___|A family group chat|The wrong classroom|A video call
My alarm clock and I are in a ___|Toxic relationship|Long-distance relationship|Mutual-blocking situation
I would survive a zombie movie by ___|Hiding in the library|Bringing snacks|Befriending the zombies
The worst thing to borrow and forget is ___|A pen|A hoodie|Someone’s notes
I knew the day was doomed when ___|My sock got wet|The lift stopped|My tea spilled
My search history is mostly ___|How to cook rice|Is this normal?|How to fix my Wi-Fi
I have a black belt in ___|Avoiding phone calls|Finding snacks|Looking busy
My most used phrase is ___|Wait, what?|I’m on my way|This could’ve been an email
My dream job is getting paid to ___|Nap|Taste-test snacks|Cancel meetings
A sign I need a holiday is ___|I packed snacks for a five-minute walk|I called my teacher Mum|I forgot my own PIN
`),
);
classic.who.push(
  ...extra(`
What’s a tiny thing that instantly annoys you?|Wet sleeves|Loud chewing|Slow walkers
What’s a food you could eat every day?|Noodles|Rice and dal|Pizza
Which chore do you avoid the most?|Laundry|Dishes|Making the bed
What’s the strangest thing you’ve googled?|Can birds get hiccups?|How long is a giraffe’s neck?|Why is my plant sad?
What’s your most irrational fear?|A balloon popping|Calling a stranger|The lift stopping
What’s the worst gift you’ve received?|A calendar from last year|A mug that says boss|A single sock
What’s your go-to comfort show?|A cooking show|Old cartoons|The same sitcom again
What’s a skill you wish you had?|Whistling|Speaking another language|Waking up early
What do you always forget to bring?|An umbrella|My water bottle|The thing I went out for
What’s the weirdest thing you believed as a kid?|Teachers lived at school|Swallowed gum stayed forever|The moon followed our car
What’s your most embarrassing autocorrect?|Calling my boss bestie|Typing duck|Sending “love you” to the group
Which smell reminds you of home?|Fresh rice|Rain on hot pavement|Laundry soap
What do you do when you’re home alone?|Narrate everything|Dance in the kitchen|Talk to the pet
What’s your worst excuse for being late?|My shoe felt weird|The lift was suspicious|I forgot time exists
What’s one thing you’d ban forever?|Alarm clocks|Tiny spoons|Reply-all emails
What’s your most useless purchase?|A novelty mug|A phone tripod|A planner I never opened
What’s your signature dance move?|The shoulder shrug|The confused turn|The hands-up apology
What’s the weirdest place you’ve fallen asleep?|A lecture hall|An auto|On a pile of laundry
What’s your favourite thing to do on a free afternoon?|Eat|Nap|Ignore my notifications
What would your pet say about you?|Needs more treats|Very loud|Leaves the house too much
`),
);
classic.hot.push(
  ...extra(`
___ is a better study buddy than coffee.|A nap|Chai|Panic
___ should be allowed during lectures.|Snacks|Pajamas|A tiny support dog
___ is the true campus currency.|Chai|Notes|Charger access
___ is worse than a Monday morning.|A group presentation|A dead phone|Rain with no umbrella
___ deserves its own holiday.|Midterm week ending|The last day of class|Free food day
___ is a valid meal at any hour.|Maggi|Leftovers|Toast
___ makes someone instantly cooler.|Being kind to waiters|Good playlists|Sharing snacks
___ should be illegal before 9 a.m.|Presentations|Loud alarms|Group chats
___ is the best seat in a classroom.|By the window|Near the exit|Anywhere with a plug
___ is the worst thing to forget.|Your ID|Your charger|Why you entered the room
___ belongs in every group project.|One organised person|A snack break|A clear deadline
___ is a better first date than dinner.|A bookshop|Arcade games|Street food
___ should have a fan club.|The campus dog|The canteen uncle|The quiet study room
___ is the best way to waste five minutes.|Reels|Looking at maps|Reading reviews
___ is more awkward than a first date.|A class reunion|Seeing your ex at the gym|A voice note played aloud
___ should count as a talent.|Finding parking|Folding a fitted sheet|Remembering passwords
___ makes a bad day better.|A funny meme|A warm snack|A friend checking in
___ is the most suspicious phrase.|Trust me|I read the terms|We need to talk
___ is better than getting a good grade.|A cancelled class|Extra sleep|A surprise meal
___ should be the official campus mascot.|A pigeon|A sleepy cat|A very determined dog
`),
);
classic.red.push(
  ...extra(`
They clap when ___|The plane lands|The microwave finishes|I open a jar
Their phone has ___ percent battery at all times|One|A suspicious 97|No one knows
Their idea of a romantic date is ___|Watching printer ink dry|A spreadsheet review|The hardware store
They say “I’m five minutes away” from ___|The shower|Their bed|The other side of campus
Their family group chat is named ___|The Board of Directors|Do Not Reply|Emergency Memes
They bring ___ to a movie date|A packed dinner|A clipboard|Their own subtitles
They correct people about ___|The moon landing|Pronouncing GIF|The rules of Monopoly
Their profile photo is ___|Their car|A blurry sunset|Someone else’s dog
They call every restaurant ___|A hidden gem|Mid|Overpriced
They always know ___|The Wi-Fi password|The gossip|Where the nearest snack is
Their ringtone is ___|An airhorn|A custom song|The default alarm
They own ___ matching outfits|Zero|Seven|A concerning number
Their fridge contains mostly ___|Sauces|Half a lemon|Takeaway boxes
They say “no offence” before ___|An insult|A life lesson|Asking for your charger
Their dream holiday is ___|A supermarket tour|A work conference|An airport layover
They use a fork to eat ___|Chips|A burger|A slice of pizza
Their most prized possession is ___|A cracked mug|A loyalty card|A receipt from 2019
They wave at ___|A stranger across the street|A taxi they did not call|Their own reflection
Their morning routine starts with ___|Three snoozes|A full skincare routine|Checking the group chat
They have a playlist for ___|Doing laundry|Taking the lift|Walking to the fridge
`),
);
