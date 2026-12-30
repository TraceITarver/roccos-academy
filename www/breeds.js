// Breed tips: [name, energy 1-3, trainability, challenges[], tips[], problem ids]
const BREEDS=[
["Labrador Retriever",3,"Very eager to please and food-motivated — learns fast.",["Jumping on people","Mouthing and chewing","Pulling on leash"],["Use part of their daily food as training rewards.","Give them a job: fetch, carrying, scent games.","Teach a calm 'Settle' early — they mature slowly."],["jumping","chewing","pulling"]],
["Golden Retriever",3,"Gentle and very trainable; sensitive to harsh tones.",["Jumping","Mouthing as puppies","Counter surfing"],["Keep training upbeat and reward-heavy.","Fetch and retrieving games burn energy fast.","Practice calm greetings with every visitor."],["jumping","mouthing","counter"]],
["German Shepherd",3,"Highly intelligent and loves work; needs structure.",["Reactivity to strangers or dogs","Herding/nipping","Over-guarding"],["Socialize widely before 16 weeks and keep it going.","Mental work (scent, tricks) matters as much as exercise.","Teach a reliable 'Look at me' for walks."],["reactivity","mouthing","guarding"]],
["French Bulldog",1,"Smart but can be stubborn; short sessions work best.",["Potty training","Stubbornness","Heat sensitivity"],["Keep sessions to 2–3 minutes with high-value treats.","Avoid exercise in heat — train indoors on warm days.","Use a harness, never neck pressure."],["potty"]],
["Bulldog",1,"Laid-back and stubborn; motivated by food and praise.",["Stubbornness","Resource guarding","Overheating"],["Make training a game and keep it short.","Trade-up games prevent guarding.","Short, cool walks; watch breathing."],["guarding"]],
["Poodle (Standard/Miniature)",2,"Exceptionally smart; learns tricks quickly and gets bored easily.",["Boredom barking","Separation stress","Jumping"],["Rotate new tricks to keep their brain busy.","Practice short alone-time from day one.","Puzzle feeders at mealtime."],["barking","separation","jumping"]],
["Toy Poodle",2,"Very smart and quick; can become vocal and clingy.",["Barking","Separation stress","Potty training"],["Reward quiet moments.","Build alone-time in tiny steps.","Use a strict potty schedule — small bladders."],["barking","separation","potty"]],
["Beagle",3,"Friendly but nose-driven; recall is the big challenge.",["Poor recall","Howling/barking","Food stealing"],["Use a long line outside until recall is rock solid.","Scent games satisfy that nose.","Keep counters clear and teach 'Leave it'."],["recall","barking","counter"]],
["Rottweiler",2,"Confident and trainable; needs early socialization.",["Guarding","Pulling (strong!)","Reactivity"],["Teach loose-leash walking before they're big.","Socialize with many calm people and dogs.","Clear routines and consistent rules."],["guarding","pulling","reactivity"]],
["Dachshund",2,"Clever and independent; can be stubborn.",["Barking","Potty training","Digging"],["Protect their back: no jumping off furniture.","Give a digging box or snuffle mat.","Reward quiet, don't scold barking."],["barking","potty","digging"]],
["Yorkshire Terrier",2,"Bright and bold; small-dog spoiling is the main pitfall.",["Barking","Potty training","Separation stress"],["Train like a big dog — same rules.","Frequent potty breaks.","Teach 'Quiet' as a cue."],["barking","potty","separation"]],
["Boxer",3,"Playful and goofy; trainable with patience and play.",["Jumping","Mouthing","Pulling"],["Use tug as a reward with clear 'Drop it' rules.","Teach 'Sit to greet'.","Lots of exercise before training."],["jumping","mouthing","pulling"]],
["Siberian Husky",3,"Independent thinker; motivated by fun, not obedience.",["Escaping and poor recall","Howling","Chewing"],["Secure fencing, long line outside.","Pulling sports (canicross) channel the drive.","Frozen chews and puzzle toys."],["recall","barking","chewing"]],
["Cavalier King Charles Spaniel",1,"Gentle and eager to please; very easy to train.",["Separation stress","Clinginess","Potty training"],["Practice alone-time early.","Gentle, positive sessions — very sensitive.","Keep them lean; use small treats."],["separation","potty"]],
["Shih Tzu",1,"Sweet but can be stubborn about potty training.",["Potty training","Barking","Resource guarding"],["Consistent potty schedule and big rewards.","Short sessions on a soft surface.","Trade-up games with toys."],["potty","barking","guarding"]],
["Australian Shepherd",3,"Brilliant worker; needs lots of mental and physical exercise.",["Herding/nipping","Reactivity","Barking"],["Daily jobs: tricks, agility, frisbee.","Redirect nipping to a tug toy.","Teach an 'Off switch' with Settle."],["mouthing","reactivity","barking"]],
["Border Collie",3,"Possibly the smartest breed; needs a job every day.",["Herding/chasing","Obsessive behaviors","Reactivity to motion"],["Mental work is a must — 2+ trick sessions a day.","Teach impulse control around moving things.","Scheduled rest so they learn to switch off."],["reactivity","barking"]],
["Pembroke Welsh Corgi",2,"Smart and bossy; herding instincts show up as nipping heels.",["Nipping heels","Barking","Weight gain"],["Redirect to a toy when they nip.","Reward calm, quiet behavior.","Use low-calorie treats."],["mouthing","barking"]],
["Pomeranian",2,"Clever and lively; can get yappy.",["Barking","Potty training","Small-dog fearfulness"],["Socialize gently with confident dogs.","Teach 'Quiet'.","Frequent potty breaks."],["barking","potty"]],
["Chihuahua",2,"Smart and loyal; can be wary of strangers.",["Barking","Reactivity","Potty training"],["Let strangers toss treats instead of reaching.","Keep them on the ground, not always carried.","Indoor potty option in bad weather."],["barking","reactivity","potty"]],
["Shetland Sheepdog",2,"Very trainable and sensitive.",["Barking","Chasing","Noise sensitivity"],["Reward quiet; teach 'Speak' and 'Quiet'.","Gentle sound desensitization.","Herding games with a ball."],["barking","reactivity"]],
["Boston Terrier",2,"Friendly and smart; quick learners with playful methods.",["Jumping","Excitability","Potty training"],["Play-based training.","Sit-to-greet practice.","Avoid heat."],["jumping","potty"]],
["Miniature Schnauzer",2,"Alert and smart; natural watchdogs.",["Barking","Chasing small animals","Stubbornness"],["Teach 'Thanks, quiet' for alert barks.","Strong 'Leave it'.","Varied, short sessions."],["barking","reactivity"]],
["Doberman Pinscher",3,"Very trainable, loyal, and sensitive.",["Separation stress","Reactivity","Pulling"],["Lots of socialization early.","Mental work daily.","Calm alone-time practice."],["separation","reactivity","pulling"]],
["Great Dane",2,"Gentle giant; trainable but grows fast.",["Pulling (strong!)","Jumping","Counter surfing"],["Train leash manners before they're full size.","Teach 'Off' and four-on-the-floor.","Keep counters clear."],["pulling","jumping","counter"]],
["Pit Bull / American Staffordshire",3,"Eager, people-loving, and very trainable.",["Pulling","Jumping","Dog reactivity"],["Positive socialization with well-matched dogs.","Tug with rules is a great reward.","Loose-leash work early."],["pulling","jumping","reactivity"]],
["Bernese Mountain Dog",2,"Gentle and willing; matures slowly.",["Pulling","Heat sensitivity","Jumping as puppies"],["Train leash manners early.","Exercise in cool hours.","Calm greetings."],["pulling","jumping"]],
["Cocker Spaniel",2,"Sweet and eager; can be sensitive.",["Resource guarding","Submissive peeing","Barking"],["Trade-up games.","Low-key greetings help excitement peeing.","Gentle, reward-based training."],["guarding","potty","barking"]],
["Havanese",2,"Cheerful and very trainable.",["Separation stress","Potty training","Barking"],["Build alone time slowly.","Strict potty schedule.","Trick training is a favorite."],["separation","potty","barking"]],
["Maltese",1,"Gentle and smart; small bladder.",["Potty training","Separation stress","Barking"],["Frequent potty breaks.","Practice alone time.","Reward quiet."],["potty","separation","barking"]],
["Bichon Frise",2,"Happy and trainable; potty training takes patience.",["Potty training","Separation stress","Excitability"],["Consistent schedule.","Calm departures.","Short, fun sessions."],["potty","separation"]],
["Jack Russell Terrier",3,"Smart and intense; tons of energy.",["Digging","Chasing","Barking"],["Flirt pole and fetch for energy.","Digging box.","Strong 'Leave it'."],["digging","reactivity","barking"]],
["Australian Cattle Dog",3,"Tough, smart, and driven.",["Nipping","Reactivity","Boredom"],["Daily mental work.","Redirect nipping to toys.","Socialize widely."],["mouthing","reactivity"]],
["Shiba Inu",2,"Independent and cat-like; motivated by what's in it for them.",["Poor recall","Handling sensitivity","Resource guarding"],["Long line outside always.","Gentle handling practice with treats.","Trade-up games."],["recall","guarding"]],
["Weimaraner",3,"Smart and high-energy; very attached to people.",["Separation stress","Pulling","Chewing"],["Lots of exercise and nose work.","Practice alone time early.","Durable chews."],["separation","pulling","chewing"]],
["Vizsla",3,"Velcro dog; sensitive and eager.",["Separation stress","Jumping","Mouthing"],["Settle on a mat daily.","Gradual alone time.","Lots of off-leash running in safe areas."],["separation","jumping","mouthing"]],
["Basset Hound",1,"Gentle but nose-led and stubborn.",["Poor recall","Howling","Food stealing"],["Scent games.","Long line outside.","Keep food out of reach."],["recall","barking","counter"]],
["Belgian Malinois",3,"Extremely driven; needs an experienced, active home.",["Mouthing/biting","Reactivity","Obsessive behavior"],["Structured work every day.","Teach an off switch.","Consider a pro trainer early."],["mouthing","reactivity"]],
["Greyhound",1,"Sensitive couch potato; strong chase instinct.",["Chasing small animals","Recall","Fearfulness"],["Always leash in unfenced areas.","Gentle confidence building.","Soft bed and calm routine."],["recall","reactivity"]],
["Cane Corso",2,"Powerful and loyal; needs early structure.",["Guarding","Reactivity","Pulling"],["Socialize early and often.","Consistent rules.","Consider a pro trainer."],["guarding","reactivity","pulling"]],
["Mixed / Unknown",2,"Every mix is unique — watch what your dog loves and use that.",["Varies by mix"],["Notice what motivates them most (food, toys, praise).","Start with Name, Sit and Come.","Use the Behavior tracker to spot patterns."],[]]];
const BRD=n=>{n=(n||"").toLowerCase().trim();if(!n)return null;return BREEDS.find(b=>b[0].toLowerCase()==n)||BREEDS.find(b=>b[0].toLowerCase().split(/[ /(]/)[0]&&n.includes(b[0].toLowerCase().split(/[ /(]/)[0]))||(/mix|unknown|mutt/.test(n)?BREEDS[BREEDS.length-1]:null)};
const ENERGY=["","🔋 Low","🔋🔋 Medium","🔋🔋🔋 High"];
const BREED_GROUP={
"labrador retriever":"sporting","labrador":"sporting","lab":"sporting","golden retriever":"sporting","golden":"sporting",
"cocker spaniel":"sporting","spaniel":"sporting","weimaraner":"sporting","vizsla":"sporting",
"german shepherd":"herding","australian shepherd":"herding","aussie":"herding","border collie":"herding",
"pembroke welsh corgi":"herding","corgi":"herding","shetland sheepdog":"herding","sheltie":"herding",
"australian cattle dog":"herding","belgian malinois":"herding","malinois":"herding",
"siberian husky":"working","husky":"working","boxer":"working","rottweiler":"working","doberman pinscher":"working","doberman":"working",
"great dane":"working","bernese mountain dog":"working","cane corso":"working",
"beagle":"hound","dachshund":"hound","basset hound":"hound","greyhound":"hound",
"jack russell terrier":"terrier","jack russell":"terrier","miniature schnauzer":"terrier","schnauzer":"terrier",
"yorkshire terrier":"toy","yorkie":"toy","cavalier king charles spaniel":"toy","cavalier":"toy","shih tzu":"toy",
"pomeranian":"toy","chihuahua":"toy","maltese":"toy","havanese":"toy","toy poodle":"toy",
"french bulldog":"nonsporting","frenchie":"nonsporting","bulldog":"nonsporting","poodle (standard/miniature)":"nonsporting",
"poodle":"nonsporting","boston terrier":"nonsporting","bichon frise":"nonsporting","bichon":"nonsporting","shiba inu":"nonsporting","shiba":"nonsporting",
"pit bull / american staffordshire":"terrier","pit bull":"terrier","mixed / unknown":"mixed"
};
function breedGroup(n){n=(n||"").toLowerCase().trim();if(!n)return null;if(BREED_GROUP[n])return BREED_GROUP[n];
 const hit=Object.keys(BREED_GROUP).sort((a,b)=>b.length-a.length).find(k=>n.includes(k));
 if(hit)return BREED_GROUP[hit];
 if(/mix|mutt|unknown/.test(n))return "mixed";
 return null}
