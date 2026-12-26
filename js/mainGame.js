// Breed traits behind the tags (from AKC, VCA, Chewy breed profiles):
//   German Shepherd  - The Leader: confident, alert, loyal, protective, takes charge
//   Husky            - The Adventurer: social, mischievous, high energy, escape artist
//   Border Collie    - The Planner: brilliant, needs a job, likes order, overwhelmed by chaos
//   Golden Retriever - The Caregiver: gentle, patient, people-pleasing, a little clingy
//   Labrador         - The Social Butterfly: exuberant, playful, loves everyone, water and food
//   Corgi            - The Performer: cheerful, lively, determined, a tiny bossy herder
//   Beagle           - The Investigator: curious, follows the nose, friendly, wanders off
//   Shiba Inu        - The Independent One: independent, reserved with strangers, dramatic
const gameData = {
    "1": {
        "text": "Your boss emails you a task and says it's important and urgent. So how do you respond?",
        "image": "dog_images/workingmorty.png",
        "choices": {
            "Puppuccino break!": [2, ["Labrador", "Border Collie"]],
            "The only thing urgent and important is snack time.": [2, ["Husky", "Beagle"]],
            "Maybe I'll get a treat if I finish super early!": [2, ["Golden Retriever", "Border Collie"]],
            "What email?": [2, ["Shiba Inu", "Corgi"]]
        }
    },
    "2": {
        "text": "Mom brings back strawberries, but you specifically asked for a double patty bacon cheeseburger. You",
        "image": "dog_images/mortychomp.png",
        "choices": {
            "think your mom is the greatest for looking out for you and making sure your stay healthy.": [3, ["Labrador", "Corgi", "Border Collie"]],
            "Curtly tell her to leave the watermelon on the table. MAYBE you'll eat it. You wonder, \"Is anyone in my life is competent? Do I have to do everything myself?\"": [3, ["Husky", "Labrador", "Golden Retriever"]],
            "are debating if getting up from your cozy warm bed for watermelon is worth it.": [3, ["Beagle", "German Shepherd", "Husky"]],
            "make a deal with mom. For her mistake, you get TWO double patty bacon cheeseburgers next time.": [3, ["Shiba Inu", "Golden Retriever"]]
        }
    },

    // ---------- Tahoe Time ----------
    "3": {
        "text": "Mom says you are going to Tahoe for xmas. What are you packing?",
        "image": "dog_images/snowmorty.png",
        "choices": {
            "Bacon. Bacon. More Bacon. Bacon and snow is my perfect weekend.": [4, ["Labrador", "Golden Retriever"]],
            "Heated blanket with matching coat and sunglasses": [4, ["Border Collie", "Corgi"]],
            "Tahoe? AGAIN? Why am I getting dragged to this? I'm not packing. Mom needs to pack everything for me and then I'll go.": [4, ["Beagle", "German Shepherd"]],
            "Everything except the stuff I actually need. Hoping mom remembers all my treats.": [4, ["Shiba Inu"]]
        }
    },
    "4": {
        "text": "After a long 2 minutes of chasing squirrels with friends, all you want to do is...",
        "image": "dog_images/sleepymorty.png",
        "choices": {
            "do it again. this booty isn't staying thicc on its own.": [5, ["Corgi", "Beagle"]],
            "take a nice long nap. too much sensory experience": [5, ["Border Collie", "German Shepherd"]],
            "go to the beach then stop by in n out then meet friends for puppucino. I am just getting started.": [5, ["Husky", "Labrador"]],
            "eat bacon": [5, ["Shiba Inu"]]
        }
    },
    "5": {
        "text": "Your friend throws the ball way too far. It rolls under the fence and into a glowing, \
                 humming hole in the ground...",
        "image": "dog_images/glowing_hole.png",
        "choices": {
            "That's MY ball. Diving in": [15, ["Labrador", "Husky"]],
            "Warn everyone to stay back, then go in first to check": [15, ["German Shepherd", "Golden Retriever"]],
            "Calculate the angle of the hole before jumping": [15, ["Border Collie"]],
            "It's not my ball. Not my problem. (Gets dragged in anyway)": [15, ["Shiba Inu", "Corgi"]]
        }
    },

    // ---------- Beach ----------
    "6": {
        "text": "Sand between your paws and salty wind in your ears! What are you doing first?",
        "image": "dog_images/beach.png",
        "choices": {
            "Straight into the ocean. Fetch the waves!": [7, ["Labrador", "Golden Retriever"]],
            "Dig a hole so deep you reach the other side": [7, ["Husky", "Beagle"]],
            "Herd the seagulls into a neat little group": [7, ["Border Collie", "Corgi"]],
            "Guard everyone's towels like it's your job": [7, ["German Shepherd", "Shiba Inu"]]
        }
    },
    "7": {
        "text": "A crab pinches your friend right on the nose! They let out a tiny yelp.",
        "image": "dog_images/crab.png",
        "choices": {
            "Rush over and lick it better": [8, ["Golden Retriever", "Labrador"]],
            "Stand between your friend and the crab. Back off, buddy": [8, ["German Shepherd", "Corgi"]],
            "Investigate the crab. What even IS that?": [8, ["Beagle", "Husky"]],
            "Scream on their behalf. Very loudly. Very dramatically": [8, ["Shiba Inu"]]
        }
    },
    "8": {
        "text": "The sky goes dark. A giant wave rises out of the ocean, scoops up the whole pack, \
                 and everything goes swirly and blue...",
        "image": "dog_images/giant_wave.png",
        "choices": {
            "Doggy paddle like your life depends on it (it does)": [15, ["Labrador", "Husky"]],
            "Grab your friend's collar and don't let go": [15, ["Golden Retriever", "German Shepherd"]],
            "Count the seconds and look for the way out": [15, ["Border Collie"]],
            "Ride it like a surfer pup. Cowabunga!": [15, ["Corgi", "Shiba Inu"]]
        }
    },

    // ---------- Woods ----------
    "9": {
        "text": "Deep in the woods, you catch a scent you've never smelled before. Sweet, smoky... a little bit like bacon?",
        "image": "dog_images/mystery_scent.png",
        "choices": {
            "Nose down, tail up. You MUST find it": [10, ["Beagle", "Labrador"]],
            "Tell the pack to stay close while you check it out": [10, ["German Shepherd", "Border Collie"]],
            "Run ahead into the trees! Adventure awaits!": [10, ["Husky", "Corgi"]],
            "Pretend you don't care. You absolutely care": [10, ["Shiba Inu"]]
        }
    },
    "10": {
        "text": "The trail splits in two. One of your friends whimpers, \"Um... I kinda wanna go home.\"",
        "image": "dog_images/trail_split.png",
        "choices": {
            "Walk them home. Friends first": [11, ["Golden Retriever", "Labrador"]],
            "Promise them you'll lead the way and keep them safe": [11, ["German Shepherd", "Border Collie"]],
            "Already gone down the left trail. Sorry, the nose decides": [11, ["Beagle", "Husky"]],
            "\"You'll be fine. Come on, the snack is THIS way\"": [11, ["Corgi", "Shiba Inu"]]
        }
    },
    "11": {
        "text": "The scent leads to a hollow log. Inside, a tunnel twinkles with tiny lights. The smell is \
                 coming from in there...",
        "image": "dog_images/log_tunnel.png",
        "choices": {
            "Squeeze in nose first. Obviously": [15, ["Beagle", "Labrador"]],
            "Go in first, the others follow behind you": [15, ["German Shepherd", "Corgi"]],
            "Check if there's another exit before going in": [15, ["Border Collie", "Shiba Inu"]],
            "Wait for everyone, nobody gets left behind": [15, ["Golden Retriever", "Husky"]]
        }
    },

    // ---------- Backyard ----------
    "12": {
        "text": "Your friend's backyard has a kiddie pool, a hammock, and a very suspicious garden. What are you up to?",
        "image": "dog_images/backyard.png",
        "choices": {
            "Cannonball into the kiddie pool": [13, ["Labrador", "Corgi"]],
            "Lay in the shade and watch everyone else play": [13, ["Shiba Inu", "Golden Retriever"]],
            "Dig up the garden. For science": [13, ["Husky", "Beagle"]],
            "Patrol the fence and bark at anyone walking by": [13, ["German Shepherd", "Border Collie"]]
        }
    },
    "13": {
        "text": "Someone left the gate open. The whole wide world is right there...",
        "image": "dog_images/open_gate.png",
        "choices": {
            "FREEDOM! Out the gate before anyone can stop you": [14, ["Husky", "Beagle"]],
            "Stand at the gate so nobody escapes": [14, ["German Shepherd", "Border Collie"]],
            "Go tell your friend's human. They'll be so proud of you": [14, ["Golden Retriever", "Labrador"]],
            "Walk out slowly and casually like you own the street": [14, ["Shiba Inu", "Corgi"]]
        }
    },
    "14": {
        "text": "Whoosh! The mail truck zooms by and its RETURN TO SENDER bin scoops you up with a pile of letters. \
                 The bin lid slams shut and the world spins...",
        "image": "dog_images/mail_truck.png",
        "choices": {
            "Bark at the mail carrier. You KNEW they were up to something": [15, ["Corgi", "German Shepherd"]],
            "Eat a few envelopes to calm down": [15, ["Labrador", "Beagle"]],
            "Check that everyone is ok in the dark": [15, ["Golden Retriever", "Border Collie"]],
            "Let out a Shiba scream heard three towns over": [15, ["Shiba Inu", "Husky"]]
        }
    },

    // ---------- Kibble Kingdom (all paths) ----------
    "15": {
        "text": "You tumble out onto soft ground and blink. Gravy rivers. Rawhide castles. \
                 Trees made of chew toys. Welcome to Kibble Kingdom! What's your move?",
        "image": "dog_images/kibble_kingdom.png",
        "choices": {
            "Drink from the gravy river. No questions asked": [16, ["Labrador", "Husky"]],
            "Climb the tallest rawhide hill and scope out a route": [16, ["Border Collie", "German Shepherd"]],
            "Follow your nose toward the castle": [16, ["Beagle", "Corgi"]],
            "Make sure everyone is accounted for first": [16, ["Golden Retriever", "Shiba Inu"]]
        }
    },
    "16": {
        "text": "Suddenly you're surrounded by squirrel guards in tiny helmets! \"Seize them! These are the \
                 dogs who stole Her Majesty's Golden Acorn!\"",
        "image": "dog_images/squirrel_guards.png",
        "choices": {
            "Step forward. \"I speak for the pack. We didn't do it\"": [17, ["German Shepherd", "Golden Retriever"]],
            "Wag your tail and try to make friends with the guards": [17, ["Labrador", "Corgi"]],
            "Bolt! You can explain later": [17, ["Husky", "Shiba Inu"]],
            "Sniff the guards. One of them smells like acorns...": [17, ["Beagle", "Border Collie"]]
        }
    },
    "17": {
        "text": "You're dragged before the Squirrel Queen at Barkingham Palace. \"Prove your innocence, \
                 or you'll be sentenced to a lifetime of baths!\"",
        "image": "dog_images/squirrel_queen.png",
        "choices": {
            "Sherlock Bones time: sniff out the real thief": [18, ["Beagle", "Border Collie"]],
            "Rally the pack and give a speech about loyalty": [18, ["German Shepherd", "Golden Retriever"]],
            "Put on a show so charming the court forgets the trial": [18, ["Corgi", "Labrador"]],
            "Turn your back on the queen. You don't answer to squirrels": [18, ["Shiba Inu", "Husky"]]
        }
    },
    "18": {
        "text": "The real thief is found (it was the queen's cousin, Gary). The queen apologizes and offers \
                 a ride home on the Bone Zeppelin! Where do you stop on the way?",
        "image": "dog_images/bone_zeppelin.png",
        "choices": {
            "Tennis Ball Tundra: a snowy field of infinite fetch": [19, ["Husky", "Labrador", "Border Collie"]],
            "Belly-Rub Bay: famous for its gentle spa paws": [19, ["Golden Retriever", "Shiba Inu"]],
            "Fire Hydrant Falls: largely unexplored, smells AMAZING": [19, ["Beagle", "German Shepherd"]],
            "Mount Everpest: just to say you climbed it and post it on Pupstagram": [19, ["Corgi", "German Shepherd"]]
        }
    },
    "19": {
        "text": "The Bone Zeppelin drops you off back home in Barksville. What's the first thing you do?",
        "image": "dog_images/home.png",
        "choices": {
            "Zoomies. Around the house. Ten laps": [20, ["Husky", "Corgi"]],
            "Nap on your human's freshly cleaned laundry": [20, ["Shiba Inu", "Golden Retriever"]],
            "Tell every dog at the park what happened": [20, ["Labrador", "Beagle"]],
            "Do a headcount. Then do another headcount": [20, ["Border Collie", "German Shepherd"]]
        }
    },
    "20": {
        "text": "Last question! After a long sleep in your favorite bed, the next morning you:",
        "image": "dog_images/next_morning.png",
        "choices": {
            "Wake your human at 5am for a walk. The day is wasting!": [0, ["Border Collie", "Husky", "German Shepherd"]],
            "Bring your human your favorite toy and cuddle": [0, ["Golden Retriever", "Labrador"]],
            "Sniff around the garden to check on the night's news": [0, ["Beagle", "Shiba Inu"]],
            "Bark at your breakfast bowl until it fills itself": [0, ["Corgi", "Beagle"]]
        }
    }
};

const personalities = {
    "German Shepherd": 0,  // The Leader
    "Husky": 0,            // The Adventurer
    "Border Collie": 0,    // The Planner
    "Golden Retriever": 0, // The Caregiver
    "Labrador": 0,         // The Social Butterfly
    "Corgi": 0,            // The Performer
    "Beagle": 0,           // The Investigator
    "Shiba Inu": 0         // The Independent One
};

let currentState = 1;

function renderState(state) {
    const storyText = document.getElementById('story-text');
    const storyImage = document.getElementById('story-image');
    const choicesContainer = document.getElementById('choices');

    const img = new Image();
    img.src = gameData[state].image;

    img.onload = () => {
        storyImage.src = img.src;
        storyText.textContent = gameData[state].text;
        choicesContainer.innerHTML = '';

        for (const [choice, info] of Object.entries(gameData[state].choices)) {
            const button = document.createElement('button');
            button.textContent = choice;
            button.className = 'choice-button';
            let nextState = info[0];
            button.onclick = () => changeState(nextState, info[1]); // each choice adds points to its breeds
            choicesContainer.appendChild(button);
        }
    };
}


function changeState(newState, selectedPersonalities) {
    selectedPersonalities.forEach(personality => {
        personalities[personality]++;
    });

    currentState = newState;

    if (currentState === 0) {
        revealTopDog();
    } else {
        renderState(currentState);
    }
}

function revealTopDog() {
    // Highest score wins; ties are broken at random so no breed is favored by list order
    const maxCount = Math.max(...Object.values(personalities));
    const tied = Object.keys(personalities).filter(dog => personalities[dog] === maxCount);
    const topDog = tied[Math.floor(Math.random() * tied.length)];

    const storyImage = document.getElementById('story-image');
    const text = document.getElementById('story-text');
    const choicesContainer = document.getElementById('choices');
    const dogImagePath = `dog_images/id_cards/${topDog}.png`;

    // Preload the image
    const img = new Image();
    img.src = dogImagePath;
    img.className = 'responsive-image';

    // Create the share button
    const shareButton = document.createElement('button');
    shareButton.textContent = 'Share the game with Friends';
    shareButton.className = 'choice-button';

    // Once the image is loaded, update the DOM
    img.onload = () => {
        storyImage.style.display = 'none';
        choicesContainer.style.display = 'none';

        text.textContent = "Drumroll... here is your Dog ID! Don't lose it! (Right click or hold the image to save)";
        text.appendChild(img);

        shareButton.onclick = () => {
            const shareMessage = `Check out my Dog ID! You can create yours at ${window.location.origin}${window.location.pathname}`;
            navigator.clipboard.writeText(shareMessage).then(() => {
                alert('Link copied to clipboard!');
            }).catch(err => {
                alert('Failed to copy link. Please try again.');
            });
        };

        text.appendChild(shareButton);
    };
}


function startGame() {
    document.querySelector('.title').style.display = 'none';
    document.getElementById('homescreen').style.display = 'none';
    document.querySelector('.start-button').style.display = 'none';
    document.getElementById('game-container').style.display = 'block';
    renderState(currentState);
}

window.onload = () => {
    renderState(currentState);
}
