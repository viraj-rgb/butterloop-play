// More Truth or Dare cards. “together” dares need someone else, so solo spins skip them.
// Append new lines at the end only: phones remember seen cards by position.
import { lines } from "./parse.mjs";
const list = (text) => lines(text).map((card) => card.prompt);
export const moreTopics = {
  classic: {
    truth: list(`
Who in your life do you find hardest to say no to?
What’s the meanest thing you’ve done and never apologised for?
What’s a secret you kept from your parents for years?
Which friend would you trust with your phone unlocked?
What’s something everyone likes that you secretly hate?
What’s the biggest risk you’ve taken for someone?
What’s the last thing that made you properly jealous?
Who was the last person you stalked online?
What’s the worst thing you’ve said behind someone’s back?
What’s a compliment you give without meaning it?
What’s the cringiest message you’ve ever sent a crush?
What’s the most illegal thing you’ve done, roughly speaking?
Which opinion of yours would get you cancelled?
What’s something you’re pretending to be fine about?
When did you last lie to someone in this room?
What’s the longest you’ve ignored a message on purpose?
Who do you miss but would never text?
What’s your most expensive mistake?
What are you most insecure about when you meet new people?
What’s a rumour about you that was actually true?
What did you do the last time you were truly alone?
Which of your habits would drive a partner mad?
What’s the most childish reason you’ve stopped liking someone?
What would your parents be shocked to learn?
What’s the weirdest thing you’ve done to avoid work?
What’s your most shameful late-night meal?
Who would you swap lives with for a week?
What’s a dream you gave up on?
What’s the nicest thing you’ve done that nobody knows about?
What have you stolen and kept?
What’s the worst date or hangout you’ve sat through?
Which person’s approval do you still want?
What’s the first thing you’d change about yourself?
What’s a lie that got way out of hand?
What’s the most embarrassing thing in your room right now?
Which friendship ended because of you?
What’s the last thing you regretted buying?
What’s a hobby you only did to impress someone?
What did your last argument really come down to?
What’s the pettiest revenge you’ve taken?
If you could read one person’s mind today, whose?
What’s your worst memory of a school performance?
What do you brag about more than you should?
What’s the strangest thing you’ve believed for years?
Which relative do you avoid at family events?
What’s your most irrational hatred?
What was the last thing you cried about?
What’s one thing you’d never forgive?
What do you do when you’re jealous?
What’s your honest first impression of someone here or a friend?
What’s the closest you’ve come to being caught?
What would you do if you had one year left?
What’s a question you hope nobody asks you?
Which emoji do you overuse to hide what you feel?
What’s the biggest promise you’ve broken?
What do you wish you’d learnt ten years ago?
What’s the most desperate thing you’ve done for money?
What’s the worst thing about being your friend?
Who gave you the best advice, and did you follow it?
What’s your most awkward encounter with a neighbour?
What’s something you still do that you were told to stop as a kid?
What’s the last thing you deleted before anyone could see it?
Who would play you in a film, and who should?
What’s the worst gift you’ve given someone?
What did you do the last time you were very bored?
What’s one thing you’d ask your future self?
When were you last wrong about a person?
What’s the most awkward silence you’ve caused?
What small thing do you judge people for?
What’s the best compliment you could get today?
`),
    dare: list(`
Talk without moving your lips until your next turn.
Do ten squats while naming ten foods.
Read your last sent message aloud like a newsreader.
Balance a book on your head for thirty seconds.
Hum a song until someone guesses it.
Speak only in questions until your next turn.
Draw a self-portrait with your eyes closed.
Do your best impression of a famous politician.
Say a tongue twister five times, fast.
Do a plank while explaining why pigeons exist.
Act out your morning in fifteen seconds.
Narrate everything you do for the next minute.
Put on a piece of clothing backwards for three turns.
Do an impression of your favourite teacher.
Keep a totally straight face for thirty seconds.
Sing the last message you received.
Eat something without using your hands.
Pretend you’re a cat until your next turn.
Do your best slow-motion football goal celebration.
Make up a poem about the person or object to your left.
Walk like a crab to the door and back.
Tell a joke. If nobody laughs, tell another.
Give yourself a new name and accent for three turns.
Imitate three animals in ten seconds.
Hold an ice cube until it hurts or melts a little.
Do your best robot dance with no music.
Show the last photo in your camera roll.
Say everything in a whisper until your next turn.
Stand on one leg and recite a film dialogue.
Commentate on someone or something moving like it’s a cricket final.
Sell a sock to an imaginary rich customer.
Do your most dramatic faint.
Pretend to be a flight attendant doing a safety demo.
Beatbox for fifteen seconds with no shame.
Say the days of the week backwards in five seconds.
Do your best impression of a crying baby.
Act like the room is suddenly freezing.
Make the ugliest face you can and hold it for ten seconds.
Give a eulogy for the last thing you ate.
Do an interpretive dance about traffic.
Speak like a pirate for two turns.
Wear a sock on one hand for three turns and make it talk.
Do a push-up for every letter in your first name.
Explain the internet to someone from the year 1500.
Do a news report on what’s in your pockets.
Sing a nursery rhyme like heavy metal.
Pretend you’re stuck in an invisible box.
Type a message with your nose and show it.
Recreate a famous painting with your face.
Do your best impression of someone parking badly.
`),
    together: list(`
Let someone here post an emoji of their choice as your status.
Swap one item of clothing with someone for three turns.
Have a thirty-second staring contest with someone. Loser fetches water.
Let someone style your hair for the next round.
Give someone here a sincere compliment while holding eye contact.
Do an impression of someone here until they guess who.
Let the person on your left send one harmless text from your phone.
Arm wrestle the person opposite you.
Mirror someone’s every move for one minute.
Let someone draw a tiny doodle on your hand.
Whisper a secret to one person. They must react loudly.
Slow dance with someone or something for twenty seconds.
Let the group choose your accent for three turns.
Show your screen time to the person on your right.
Play rock, paper, scissors with someone. Loser does five squats.
Let someone scroll your camera roll for five seconds.
Invent a secret handshake with someone here.
Ask someone here a question you’ve always wanted to ask.
Say what superpower each person here would misuse.
Finish a sentence with someone, one word each, for a minute.
`),
  },
  after: {
    truth: list(`
What’s the best night you’ve ever had with someone, without names?
What’s something you’ve done in bed that surprised you?
Have you ever had feelings for two people at once? What happened?
What’s your most-used fantasy?
What’s a place you’d love to have sex but haven’t?
What’s the quickest you’ve gone from hello to bed?
What’s the dirtiest text you’ve ever sent, in full?
Which body part of yours do you want more attention on?
Who’s the last person you thought about while alone?
What’s the most you’ve ever wanted someone you couldn’t have?
When did you last pretend to enjoy it?
What’s one thing a partner did that ruined everyone else for you?
Do you prefer giving or receiving, and why?
What’s the biggest age gap you’ve gone for as an adult?
What’s the naughtiest thing you’ve done at work?
Which of your exes would you sleep with again?
What’s a kink you’ve only ever googled?
What’s the longest you’ve gone without, and how did it end?
Have you ever been caught? Tell the story.
What do you wish your last partner had done differently?
What’s your biggest regret in bed?
What would make you drop everything and go to someone’s place?
What’s the most vulnerable you’ve felt with someone?
Who here, if anyone, have you thought about kissing?
What’s your opinion on sex with friends, from experience?
What’s a sound that drives you wild?
What’s the worst thing you’ve done to someone who liked you?
Would you rather be wanted or be loved, right now?
What’s the strangest thing that has turned you on?
What’s the best thing you’ve learnt from a one-night stand?
How many people have you kissed? Best guess.
What’s your secret to getting someone in the mood?
What do you think about right before you finish?
What’s the most jealous you’ve been over a hookup?
What’s your hottest memory with your clothes on?
When have you used sex to avoid a conversation?
What’s something you’d only do with the lights off?
What’s the most awkward position you’ve been stuck in?
What do you like to hear, word for word?
What’s the hottest thing you’ve watched someone do?
What’s a compliment on your performance that stuck?
Have you ever slept with someone to win a bet or prove a point?
What’s the most scandalous thing on your phone?
What’s one boundary you’re proud of?
What do you find sexier now than you did five years ago?
What’s the worst timing you’ve ever had?
Who would you call if tonight was your last chance?
What’s the boldest thing you’ve asked for in bed?
What have you never told anyone about your love life?
What would you want to happen after this game ends?
What’s your sex playlist’s most embarrassing song?
What’s the longest foreplay you’ve had?
What’s the most public place you’ve been touched?
Describe your perfect kiss from start to finish.
What do you want someone to notice about you, but nobody does?
What’s a red flag you find hot?
What’s the closest you’ve come to a threesome?
What do you do when you’re in the mood and all alone?
What’s your worst case of the wrong name?
What’s the most effort you’ve made for a night that flopped?
`),
    dare: list(`
Describe your perfect night in five words, all adjectives.
Read your most recent flirty text out loud, names removed.
Take off one item of clothing. Socks count.
Show how you’d kiss, using the back of your hand.
Moan the name of your favourite food.
Do your sexiest walk across the room.
Record a five-second voice note in your best bedroom voice, then delete it.
Say three things you want, starting with “touch my…”.
Act out your last orgasm. Oscar level, please.
Demonstrate your favourite position with two pillows.
Give a review of your last kiss, out of five stars.
Whisper something filthy to the wall.
Do a slow body roll. Then do it slower.
Bite your lip and order a pizza seductively.
Undo one button, or roll up one sleeve, as slowly as you can.
Confess the last thing that turned you on.
Trace your own collarbone and narrate it like a nature film.
Spank a cushion and thank it.
Say your best line to get someone to stay the night.
Fake a phone call with someone who’s very into you.
Lick your lips and read the ingredients of something nearby.
Name your three hottest exes or crushes by nickname only.
Perform a ten-second strip tease with a jacket or scarf.
Describe a kiss so well that someone reacts.
Show your bedroom face. Hold it for ten seconds.
Say the filthiest sentence you can without one rude word.
Pretend to answer the door in only a towel.
Do your best impression of someone faking it.
Draft the perfect “come over” text and read it out.
Touch your toes, slowly, and come up even slower.
Rate your own kissing and defend the score.
Show us your flirting stare for ten full seconds.
Turn a boring sentence about tax into dirty talk.
Describe someone you fancy without naming them.
`),
    together: list(`
Kiss someone here who says yes, anywhere they choose.
Whisper your dirtiest thought to someone who wants to hear it.
Give someone willing a thirty-second shoulder massage.
Sit on a willing person’s lap until your next turn.
Hold eye contact with someone for one minute, faces close.
Let someone willing kiss your neck for five seconds.
Give a willing person a ten-second lap dance.
Trace a word on someone’s back. They guess it.
Slow dance with someone, as close as you’re both happy with.
Tell each person here the hottest thing about them.
Let someone blindfold you and feed you something.
Say who here you’d want to be stuck in a hotel with, and why.
Remove one item of someone’s clothing, if they agree. Socks count.
Whisper in someone’s ear until they shiver or laugh.
Almost kiss someone willing. Hold it for ten seconds. Don’t.
Run an ice cube along a willing person’s arm or neck.
Act out strangers meeting at a bar with someone here.
Let someone pick a spot on your body and kiss it, if you’re happy with it.
Hold hands with someone until your next turn. Fingers laced.
Play with someone’s hair while they answer a truth.
Ask someone here what they’d do with you for one hour.
Bite a willing person’s earlobe, gently.
Spin around. Give whoever you face your best bedroom eyes.
Seven seconds of kissing with someone who’s keen, or one honest secret.
Read each other’s palms and predict each other’s sex life.
Let someone willing rest a hand wherever you place it, for one turn.
`),
  },
};
