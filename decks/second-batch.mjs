// Extra cards for the games that burn through a deck fastest.
// Append new lines at the end only: phones remember seen cards by position.
import { choices, lines, pairs } from "./parse.mjs";
export const second = {
  classic: {
    sync: pairs(`
Be able to fly at walking speed|Run at car speed
Have a famous sibling|Have a rich cousin
Lose your keys every week|Lose your phone once a year
Win every argument|Win every game
Sleep in a haunted hotel|Sleep in a bus station
Only wear black|Never wear black
Have a clone who does your work|Have a clone who goes to your social events
Know the ending of every film|Never remember any film
Have your mum read your messages|Have your boss read your messages
Eat breakfast food forever|Eat dinner food forever
Be the first person on Mars|Be the last person on Earth
Live next to a nightclub|Live next to a rooster farm
Have a voice like a cartoon|Have a laugh like a goat
Be two feet taller|Be two feet shorter
Always feel like you’re about to sneeze|Always have a song stuck in your head
Get one wish today|Get three wishes in ten years
Give up hot showers|Give up air conditioning
Travel only by train|Travel only by plane
Have unlimited books|Have unlimited games
Be able to teleport but only home|Teleport anywhere but only once a week
Live in a world with magic|Live in a world with robots
Have a bodyguard|Have a personal comedian
Miss the first ten minutes of a film|Miss the last ten minutes
Have your childhood room back|Have your childhood energy back
Speak to your future self for five minutes|Speak to your past self for five minutes
Be brilliant at maths|Be brilliant at dancing
Receive a letter a day|Receive a gift a month
Get rid of mosquitoes|Get rid of traffic
Always tell the best stories|Always hear the best gossip
Work with your best friend|Live with your best friend
Eat a cockroach for a lakh|Shave your head for a lakh
Have a scary dog that’s sweet|Have a sweet dog that’s scary
Go a week without talking|Go a week without sitting
Have dinner with your favourite singer|Have dinner with your favourite sportsperson
Own a tiny house by a lake|Own a huge flat in a loud city
Only use a keypad phone|Only use a computer from 1998
Have everyone laugh at your jokes|Have everyone remember your name
Always arrive with the perfect gift|Always have the perfect comeback
Learn one new skill instantly|Lose one bad habit instantly
Be able to pause traffic|Be able to skip queues
Never be embarrassed|Never be bored
Have your life made into a musical|Have your life made into a horror film
Get stuck on a Ferris wheel|Get stuck in a cable car
Never get ill|Never get tired
Be a morning person who’s annoying|Be a night person who’s grumpy
Find out you’re adopted|Find out you have a secret twin
Eat a bowl of lemon slices|Eat a bowl of raw garlic
Always have to skip instead of walk|Always have to sing instead of speak
Read the last page first|Never know how a book ends
Be trusted by everyone|Be feared by everyone
Have a garden|Have a balcony with a view
Give up festivals|Give up birthdays
Own a restaurant|Own a bookshop
Dance in public alone|Sing in public alone
Have dreams you can control|Have dreams that predict the future
Drive a tiny car|Drive a giant truck
Have a friend who’s always late|Have a friend who’s always early
Only have cold drinks|Only have hot drinks
Have a photo of every meal ever|Have a recording of every laugh ever
Lose a day every week|Lose an hour every day
Be a cat for a day|Be a baby for a day
Win a talent show|Win a quiz show
Have a chauffeur who never talks|Have a chauffeur who never stops
Always pick the slowest queue|Always hit every red light
Break up over the phone|Break up over dinner
Be stuck in winter|Be stuck in summer
Get a standing ovation|Get a handwritten thank you
Be the oldest child|Be the youngest child
Wake up in a stranger’s house|Wake up in a different country
Know when someone fancies you|Know when someone hates you
Have a perfect memory for faces|Have a perfect memory for names
Be brave and unlucky|Be careful and lucky
Fix the past|Guarantee the future
Tell everyone your salary|Tell everyone your crush
Have five kids|Have five dogs
Live alone|Live with four flatmates
Never lose a sock|Never lose a pen
Be a street food expert|Be a fine dining expert
Take one long holiday|Take twelve weekend trips
Give a toast|Cut the cake
Be stuck in a rom-com|Be stuck in a heist film
Smell like onions|Smell like petrol
Always know the time without a clock|Always know the way without a map
Have a tree that grows money, slowly|Have a goose that lays gold, rudely
`),
    never: lines(`
said “five minutes” and arrived an hour later
hidden food from my own family
rehearsed what to order before the waiter came
stayed friends with someone just out of habit
pretended to be asleep so I didn’t have to talk
changed my route to avoid someone
been locked in or out of a bathroom
googled the symptoms and planned my funeral
written a fake review
read someone else’s diary or letters
broken up with someone by text
eaten pet food
dropped a phone in a toilet
got into the wrong car
practised my signature in case I got famous
kept a present meant for someone else
laughed when I should have been listening
been so lost I cried
worn something with the tag on and returned it
sung on stage
stood up someone, or been stood up
said “I’m not angry” while furious
used a child as an excuse to go on a ride
owned a plant for less than a week
been stuck in a lift
taken the blame for a friend
got a friend a job, or lost one for them
taken a photo of a stranger’s outfit
lied about knowing a song
been chased by an animal
had an imaginary friend
made a wish on 11:11
checked if the fridge had new food five minutes later
been told off by a librarian or usher
cheated on a diet within an hour
driven or ridden somewhere and forgotten why
got someone’s name wrong for months
fallen for an online scam
said yes to something I didn’t hear
bitten someone as an adult
spied on neighbours
accidentally insulted someone to their face
been mistaken for staff in a shop
broken a promise to a child
opened a parcel that wasn’t mine
stolen a street sign or something ridiculous
burst into tears at work or in class
kept talking after the call had dropped
tried to pay with an empty card
lost a bet I had to act out in public
cooked something so bad I ordered food
sent “haha” with a completely straight face
kept a baby tooth or something equally odd
been to a party I wasn’t invited to
dressed up with nowhere to go
been awake for more than 36 hours
sat on something and broken it
walked around with my zip open for hours
told a story as mine that happened to someone else
pretended not to see a message and then replied by accident
had a neighbour complain about me
wanted to swap families for a week
slid into a celebrity’s messages
hidden a bad mark from my parents
pretended to be from another country
hugged someone who was going for a handshake
won a fight against a vending machine
used a fake ID or someone else’s pass
felt proud of a really mean comeback
clapped at the wrong moment
taken a sick day for a match, a sale or a concert
got attached to someone I knew for one day
`),
    know: choices(`
What would you do with an extra hour a day?|Sleep|Work out|Scroll|See people
Which would you confess first?|A crime|A crush|A bad gift opinion|A white lie
What do you do when you’re the only one laughing?|Laugh louder|Explain the joke|Go silent|Leave
How do you spend a long train ride?|Window and music|Talking to strangers|Sleeping|Eating non-stop
What’s your first thought when the phone rings?|Who died?|Not picking up|Finally!|Spam
You break a friend’s mug. You…|Confess at once|Hide the pieces|Buy a new one quietly|Blame gravity
What would you be in a kingdom?|The ruler|The jester|The spy|A farmer, in peace
Which would you ask a genie for?|Money|Health|Love|More genies
How do you react to being teased?|Tease back harder|Laugh it off|Act fine, remember forever|Actually get hurt
What’s your relationship with cooking?|I’m the chef|Survival only|I just wash up|I burn water
What’s your ideal Sunday?|Bed all day|Out all day|Family lunch|Getting my life together
How do you study or work best?|Deadline panic|Early and calm|With music|With someone watching
Which childhood thing do you miss most?|Afternoon naps|Cartoons|Playing outside|No responsibilities
Which small thing instantly lifts you?|A good song|Fresh sheets|Free food|A voice note from someone
Who wins when you argue with yourself?|My lazy side|My anxious side|My sensible side|Nobody, it goes on for days
What would you do at a silent retreat?|Love it|Last one hour|Whisper to someone|Get asked to leave
What’s the state of your inbox?|Zero unread|A few hundred|Thousands|I don’t open it
Which goodbye is hardest for you?|Airports|Pets|Old homes|Fictional characters
What’s your talent in a crisis?|Staying calm|Making calls|Making jokes|Panicking productively
How do you feel about surprises?|Love them|Only good ones|Hate them|I always find out early
What would you do if a stranger sat beside you in an empty bus?|Move|Freeze|Chat|Stare back
What do you do with a crush’s old message?|Reread it|Screenshot it|Delete it|Reply three weeks later
Which bill would you fight to pay?|Friends’ dinner|A date|My parents’|None, please go ahead
How do you apologise?|Food|A long message|Acting normal again|A real, awkward sorry
What are you like when you’re ill?|Dramatic|Silent hero|Demanding|In denial
`),
  },
  after: {
    sync: pairs(`
Sex in a library|Sex in an art gallery
Eyes closed|Eyes open the whole time
Watch your partner alone|Have them watch you
Be woken up at 3 a.m. for it|Be kept up until 3 a.m. for it
A partner who bites|A partner who begs
Wear a remote toy to dinner|Hold the remote at dinner
Receive filthy voice notes|Receive filthy photos
Be the best night of someone’s life|Have the best night of your life
Undress in front of a window|Undress over video call
Only have sex on holiday|Never have sex on holiday
Kiss your ex’s best friend|Kiss your best friend’s ex
Be handcuffed to the bed|Be handcuffed to each other
Get it on in a tent at a festival|Get it on in a five-star hotel with thin walls
Have your partner choose your underwear|Choose your partner’s underwear
One hour of kissing only|Ten minutes with no kissing
Have a partner who laughs in bed|Have a partner who growls in bed
A lover who writes you poems|A lover who fixes your wardrobe naked
Slow hands|Greedy hands
Be blindfolded and touched|Be blindfolded and made to wait
Send the first risky text|Receive the first risky text
Sleep with someone you can’t stand|Sleep with someone you’ll definitely fall for
Get undressed by teeth|Get undressed by candlelight
Do it on the floor|Do it against a wall
Have sex to silence|Have sex to your partner’s awful playlist
Know exactly how good you are|Never be told
Admit your last fantasy to its subject|Admit it to your family group
A sleepy Sunday morning|A drunken Friday night
A stranger’s accent|A familiar smell
Be teased under the table|Tease under the table
Never fake it again|Never be faked with again
A strict no-hands rule|A strict no-talking rule
Get caught sexting by your boss|Get caught sexting by your grandmother
Dress as the doctor|Be the patient
Have rough sex and soft cuddles|Have soft sex and no cuddles
Swap partners for a kiss|Swap phones for an hour
Feather|Paddle
Leave the heels on|Leave the shirt on
Have a hookup who cooks after|Have a hookup who leaves quietly
Admit you’re inexperienced|Be told you seem experienced
Sex before the party|Sex after the party
Join someone in the shower|Be joined in the shower
Do it once, perfectly|Do it five times, badly
A kiss in front of everyone|A secret hand under the blanket
Be somebody’s secret|Have a secret somebody
Be worshipped|Be ruined
Lose the use of your hands in bed|Lose the use of your mouth in bed
Turn a friend into a lover|Turn a lover into a friend
Read minds in bed|Never need to ask twice
Have a mirror on the ceiling|Have a mirror by the bed
Go for a third round exhausted|Stop at the best one
Have a partner who plans it|Have a partner who pounces
Only flirt, never touch|Only touch, never flirt
Phone your ex by accident mid-moan|Phone your landlord by accident mid-moan
A massage from two people|A massage for two hours
Wear a sexy costume to a non-costume party|Wear pyjamas to a sexy party
`),
    never: lines(`
checked someone’s relationship status mid-date
shaved or groomed for a date that got cancelled
sent a flirty message to get someone to do me a favour
said “just a massage” and not meant it
had my flatmate walk in at the worst moment
made a noise I couldn’t explain
pulled a muscle trying to be impressive
eaten in bed immediately after, or during
been too drunk to remember if it was good
worn someone’s shirt home and kept it
tried to be quiet and failed badly
gone home with someone just for the air conditioning
ended up in bed with someone I’d friend-zoned
turned a study or work session into something else
dated someone my friends couldn’t stand because of the sex
left the lights off for a reason
kissed someone to shut them up
been kissed to shut me up
had sex with music I now can’t listen to
been turned on at a completely wrong time
stared at someone at the gym and been caught
had a crush on my friend’s older brother or sister as an adult
wanted someone more because they were taken
been rejected mid-kiss
asked “are you close?”
used a line from a film to get someone into bed
owned handcuffs
owned more than three toys
hidden something under the bed when guests arrived
had someone else find my toy
shared a bed with a friend and thought about it
crossed that line with a friend I shared a bed with
done it on a sofa while others slept nearby
done it at my parents’ house
done it on a work trip
done it in a changing room
done it on a rooftop or terrace
done it in a pool or hot tub
stopped to put on a better playlist
had to explain a bite mark
kissed someone at a wedding
flirted at a funeral
texted “home safe?” to two people the same night
had a secret folder on my phone
been recognised from a dating app in public
paid for a dating app
swiped right on everyone out of boredom
made up a job or a name for a one-night stand
met up with someone who looked nothing like their photos
climbed out of a window or over a gate for a date
spent more on a hotel than I could afford for one night
booked a cab at 2 a.m. for one reason only
cancelled on friends for a hookup
told the whole story to friends the next morning
been told the whole story and got turned on
given someone a fake number
given instructions out loud in bed
been given instructions and loved it
said something filthy and immediately apologised
had a whole relationship that was only texting
been in love with someone I’ve slept with only once
bitten a pillow
scratched someone’s back hard enough to leave lines
undone someone’s clothes with my teeth
had someone cook for me wearing only an apron
answered the door undressed or nearly
sat on someone’s lap when there were free chairs
played footsie under a table with someone I shouldn’t
thought “not again” and then done it again
`),
    know: choices(`
What’s your move when the film gets boring?|Hand on their thigh|Kiss their neck|Suggest bed|Keep watching, I paid
How do you like your lover’s voice?|Low and slow|Breathless|Bossy|Quiet, let me imagine
Which is your guiltiest hookup?|A friend|A friend’s ex|A colleague|No guilt here
Where’s the best place to be teased?|At a dinner|In a cab|In a queue|By text all day
What’s your sleepover rule?|Stay for breakfast|Stay for the weekend|Leave by sunrise|My bed, my blanket
What gets you to say yes to a second date?|The kiss|The conversation|The tension|The food
How do you handle a dry spell?|Handle it myself|Text someone old|Gym and denial|Embrace the peace
What’s your worst post-sex habit?|Checking my phone|Falling asleep|Overthinking|Raiding the fridge
What would you never do on a first night?|Stay over|Say my real name|Use toys|I have no such rule
What do you find sexiest in a text?|Good grammar|Being direct|A slow build|A photo
Which would you rather unwrap?|A present|Silk|A tight pair of jeans|A towel
How loud is too loud?|Never too loud|When the dog barks|When the neighbour knocks|Any sound at all
What kind of flirt gets under your skin?|The shy one|The cocky one|The funny one|The one who ignores me
What’s your ideal number of people in bed?|Just me|Two|Three|Two and a cat
How would you want to be seduced tonight?|A drink and a stare|A home-cooked dinner|A slow dance|Honestly, just ask
Which body feature do you show off?|Legs|Chest|Back|Smile
What do you do with a hot neighbour?|Borrow sugar|Wave from the balcony|Avoid the lift|Already done it
What’s the hottest thing about a uniform?|The confidence|The fit|Taking it off|Nothing, it’s work
What do you need before the first time?|Trust|A drink|A shower|About ten minutes
What do you want done to your hair?|Pulled|Stroked|Washed|Left alone, it took an hour
`),
  },
};
