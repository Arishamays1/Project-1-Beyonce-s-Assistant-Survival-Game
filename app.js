let beyonce = {
    hunger: 4,
    sleepiness: 2,
    happiness: 4,
    reputation: 5,
    patience: 5,
    
    // Power-up tracking
    hasMulligan: false,
    hasSecondChance: false,
    untouchableTurns: 0,
    
    // Inventory system
    inventory: {
        salad: 0,      // Reduces hunger by 3
        coffee: 0,     // Reduces sleepiness by 5
        hotSauce: 0    // Special item
    }
};

//Global Variables
let $currentImg = $('.img')
let start = document.querySelector(".start")
let restart = document.querySelector(".restart")
let hungerStat = document.querySelector("#hungry")
let sleepyStat = document.querySelector("#sleepy")
let happyStat = document.querySelector("#happy")
let reputationStat = document.querySelector("#aging") // Will rename in HTML later
let patienceStat = document.querySelector("#patiences")
let saladCount = document.querySelector("#salad-count")
let coffeeCount = document.querySelector("#coffee-count")
let hotSauceCount = document.querySelector("#hotsauce-count")
let btnElement = document.querySelector("#option-btns")
let prompt = document.querySelector(".prompt")
let gameActive = true
let beyState = {}
let music = new Audio("music/holdup.mp3")
let correct = new Audio("music/correct.mp3")
let anything = new Audio("music/anything.mp3")
let crunch = new Audio("music/crunch.mp3")
let gasp = new Audio("music/gasp.mp3")
let splash = new Audio("music/splash.mp3")
let mommy = new Audio("music/mommy.mp3")
let encore1 = new Audio("music/encore1.mp3")
let $mute = $('.mute')
let $unmute = $('.unmute')

crunch.volume = .1
music.volume = .15
correct.volume = .1
anything.volume = .3
splash.volume = .09
mommy.volume = .1

hungerStat.innerHTML = beyonce.hunger
sleepyStat.innerHTML = beyonce.sleepiness
happyStat.innerHTML = beyonce.happiness
reputationStat.innerHTML = beyonce.reputation
patienceStat.innerHTML = beyonce.patience
saladCount.innerHTML = beyonce.inventory.salad
coffeeCount.innerHTML = beyonce.inventory.coffee
hotSauceCount.innerHTML = beyonce.inventory.hotSauce

console.log(prompt)

// Helper Functions for Stats System

// Update inventory display
function updateInventory() {
    saladCount.innerHTML = beyonce.inventory.salad;
    coffeeCount.innerHTML = beyonce.inventory.coffee;
    hotSauceCount.innerHTML = beyonce.inventory.hotSauce;
    
    // Update button states based on inventory
    const saladBtn = document.getElementById('use-salad');
    const coffeeBtn = document.getElementById('use-coffee');
    const hotSauceBtn = document.getElementById('use-hotsauce');
    
    if (saladBtn) saladBtn.disabled = beyonce.inventory.salad <= 0;
    if (coffeeBtn) coffeeBtn.disabled = beyonce.inventory.coffee <= 0;
    if (hotSauceBtn) hotSauceBtn.disabled = beyonce.inventory.hotSauce <= 0;
}

// Gain an item
function gainItem(itemType, amount = 1) {
    if (beyonce.inventory.hasOwnProperty(itemType)) {
        beyonce.inventory[itemType] += amount;
        updateInventory();
        
        const itemNames = {
            salad: "🥗 Salad",
            coffee: "☕ Coffee",
            hotSauce: "🌶️ Hot Sauce"
        };
        
        showMessage(`You gained ${itemNames[itemType]}!`, 'bonus');
        console.log(`Gained ${amount} ${itemType}. Total: ${beyonce.inventory[itemType]}`);
    }
}

// Use an item
function useItem(itemType) {
    if (!gameActive) {
        showMessage("Can't use items when game is not active!", 'warning');
        return false;
    }
    
    if (beyonce.inventory[itemType] > 0) {
        beyonce.inventory[itemType]--;
        updateInventory();
        
        const itemNames = {
            salad: "🥗 Salad",
            coffee: "☕ Coffee",
            hotSauce: "🌶️ Hot Sauce"
        };
        
        // Apply item effects
        switch(itemType) {
            case 'salad':
                applyStats(-3, 0, 0, 0, 0); // Reduces hunger by 3
                showMessage(`Beyoncé ate the ${itemNames[itemType]}. Hunger -3!`, 'bonus');
                break;
            case 'coffee':
                applyStats(0, -5, 0, 0, 0); // Reduces sleepiness by 5
                showMessage(`Beyoncé had ${itemNames[itemType]}. Sleepiness -5!`, 'bonus');
                break;
            case 'hotSauce':
                applyStats(0, 0, 2, 1, 1); // Happiness boost
                showMessage(`Beyoncé used ${itemNames[itemType]}. She's happy! 🌶️`, 'bonus');
                break;
        }
        
        console.log(`Used ${itemType}. Remaining: ${beyonce.inventory[itemType]}`);
        return true;
    } else {
        showMessage(`No ${itemType} available!`, 'warning');
        return false;
    }
}

// Show message to player
function showMessage(message, type = 'info') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `game-message ${type}`;
    messageDiv.innerText = message;
    
    // Append to notification container
    const container = document.getElementById('notification-container');
    container.appendChild(messageDiv);
    
    // Remove after 3 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

// Apply stat changes with validation
function applyStats(hungerChange = 0, sleepinessChange = 0, happinessChange = 0, patienceChange = 0, reputationChange = 0) {
    // Apply changes
    beyonce.hunger = Math.max(0, Math.min(10, beyonce.hunger + hungerChange));
    beyonce.sleepiness = Math.max(0, Math.min(10, beyonce.sleepiness + sleepinessChange));
    beyonce.happiness = Math.max(0, Math.min(10, beyonce.happiness + happinessChange));
    beyonce.patience = Math.max(0, Math.min(10, beyonce.patience + patienceChange));
    beyonce.reputation = Math.max(0, Math.min(10, beyonce.reputation + reputationChange));
    
    // Update UI
    hungerStat.innerHTML = beyonce.hunger;
    sleepyStat.innerHTML = beyonce.sleepiness;
    happyStat.innerHTML = beyonce.happiness;
    reputationStat.innerHTML = beyonce.reputation;
    patienceStat.innerHTML = beyonce.patience;
    
    // Check for combo effects
    checkComboEffects();
    
    // Check for power-up unlocks
    checkPowerUps();
    
    // Check critical thresholds
    checkCriticalThresholds();
}

// Check for power-up unlocks
function checkPowerUps() {
    // Second Chance unlock
    if (beyonce.patience >= 8 && !beyonce.hasSecondChance) {
        beyonce.hasSecondChance = true;
        showMessage("💪 Second Chance Unlocked! Next mistake can be forgiven!", 'powerup');
        console.log("Second Chance unlocked!");
    }
    
    // Mulligan unlock
    if (beyonce.happiness >= 9 && !beyonce.hasMulligan) {
        beyonce.hasMulligan = true;
        showMessage("★ Mulligan Unlocked! Beyoncé is LOVING you! ★", 'powerup');
        console.log("Mulligan unlocked!");
    }
    
    // Perfect Storm (Untouchable Mode)
    if (beyonce.patience > 7 && beyonce.happiness > 7 && beyonce.hunger < 3 && beyonce.untouchableTurns === 0) {
        beyonce.untouchableTurns = 2;
        showMessage("✨ UNTOUCHABLE MODE! You're on FIRE! Protected for 2 turns! ✨", 'perfect-storm');
        console.log("Perfect Storm activated!");
    }
}

// Check combo effects
function checkComboEffects() {
    // Hangry effect
    if (beyonce.hunger >= 7) {
        showMessage("😤 Beyoncé is getting hangry...", 'warning');
    }
    
    // Exhaustion effect
    if (beyonce.sleepiness >= 8) {
        showMessage("😫 Beyoncé is exhausted!", 'warning');
    }
    
    // Danger zone
    if (beyonce.patience < 3 && beyonce.happiness < 4) {
        showMessage("⚠️ DANGER ZONE! Beyoncé is getting irritated!", 'danger');
    }
    
    // Well-fed + Well-rested bonus
    if (beyonce.hunger < 3 && beyonce.sleepiness < 4 && beyonce.patience < 10) {
        beyonce.patience += 1;
        patienceStat.innerHTML = beyonce.patience;
        showMessage("💪 Beyoncé seems refreshed and focused! +1 Patience", 'bonus');
    }
}

// Check critical thresholds
function checkCriticalThresholds() {
    // Starving - give warning first at 7, critical at 9
    if (beyonce.hunger >= 9) {
        showMessage("🚨 Beyoncé is STARVING! Use a salad if you have one!", 'critical');
        stopGame("Beyoncé is too hungry to function! You've been FIRED!");
    } else if (beyonce.hunger >= 7) {
        showMessage("⚠️ Beyoncé is very hungry! Consider using a salad.", 'warning');
    }
    
    // Exhausted - give warning first at 7, critical at 10 (increased from 9)
    if (beyonce.sleepiness >= 10) {
        beyonce.patience = Math.max(0, beyonce.patience - 2);
        beyonce.happiness = Math.max(0, beyonce.happiness - 2);
        patienceStat.innerHTML = beyonce.patience;
        happyStat.innerHTML = beyonce.happiness;
        showMessage("😫 Beyoncé is completely exhausted! -2 Patience, -2 Happiness", 'critical');
    } else if (beyonce.sleepiness >= 7) {
        showMessage("😴 Beyoncé is getting tired! Use coffee if you have one.", 'warning');
    }
    
    // No patience left
    if (beyonce.patience <= 0) {
        stopGame("Beyoncé has completely lost patience with you! FIRED!");
    }
}

$mute.click(() => {
    crunch.volume = 0
    music.volume = 0
    correct.volume = 0
    anything.volume = 0
    splash.volume = 0
    mommy.volume = 0

});

$unmute.click(() => {
    crunch.volume = .1
    music.volume = .15
    correct.volume = .1
    anything.volume = .3
    splash.volume = .09
    mommy.volume = .1
})

start.addEventListener('click', () => {
    console.log("Start button clicked!");
    btnElement.classList.remove('rm')
    start.classList.add("rm")
    startgame()
    music.play();
    $currentImg.attr("src", "./images/happybeyisofinal.gif")
    anything.play()

}
)

function startgame() {
    console.log("startgame function called!");
    if (startgame)
        gameActive = true
    
    // Give player a hot sauce to start (reference to Lemonade)
    gainItem('hotSauce', 1);
    
    beyonce,
        showTextNode(1)

}
//this creates the buttons nd allows for game to move through the array of events
function showTextNode(textNodeIndex) {
    const textNode = textNodes.find(textNode => textNode.id === textNodeIndex)
    prompt.innerText = textNode.text
    
    // Check if prompt text is scrollable and add indicator
    setTimeout(() => {
        if (prompt.scrollHeight > prompt.clientHeight) {
            prompt.setAttribute('data-scrollable', 'true');
        } else {
            prompt.setAttribute('data-scrollable', 'false');
        }
    }, 10);
    
    while (btnElement.firstChild) {
        btnElement.removeChild(btnElement.firstChild)

    }
    textNode.options.forEach(option => {
        if (showOption(option)) {
            const button = document.createElement("button")
            button.innerText = option.text
            button.classList.add("btn")
            button.addEventListener('click', () => selectOption(option))
            btnElement.appendChild(button)
        }
    });
}


function showOption(option) {
    return true
}

// function for the options
function selectOption(option) {
    console.log("this should be checked for hunger --")
    console.log("this is button.innertext", option.text)
    console.log(option.nextText)
    const nextTextNodeId = option.nextText
    
    // First, handle stat changes and check if this is a bad choice
    let isBadChoice = false;
    let badChoiceReason = "";
    
    //level 1 if granola is picked - GREAT CHOICE
    if (option.text === textNodes[0].options[0].text) {
        applyStats(-1, 0, 2, 1, 1); // hunger -1, happiness +2, patience +1, reputation +1
        gainItem('salad', 1); // Gain a salad for later!
        console.log('Granola picked - Great choice')
        correct.play();
        setTimeout(() => {
            crunch.play();
        }, 200)

    } // if tuna is picked - PERFECT CHOICE (her favorite)
    if (option.text === textNodes[0].options[1].text && gameActive === true) {
        applyStats(-3, 0, 3, 2, 2); // hunger -3, happiness +3, patience +2, reputation +2
        console.log('Tuna picked - Perfect choice!')
        correct.play();
        setTimeout(() => {
            crunch.play()
        }, 200)

    } //allstar breakfast - BAD CHOICE
    if (option.text === textNodes[0].options[2].text && gameActive === true) {
        isBadChoice = true;
        badChoiceReason = "She side eyes you and says, 'Are you trying to make me fat???' FIRED!";
    }
    //end of Level 1
    //Level 2 if granola is picked
    //calling blue - PERFECT CHOICE (oldest daughter)
    if (option.text === textNodes[1].options[0].text && gameActive === true) {
        applyStats(0, 0, 2, 2, 2); // happiness +2, patience +2, reputation +2
        console.log('Called Blue - Perfect choice!')
        setTimeout(()=>{
            correct.play();
        }, 1000)
        setTimeout(() => {
            mommy.play();
        }, 900)
    }
    //calling rumi - BAD CHOICE (she's only 2)
    if (option.text === textNodes[1].options[1].text && gameActive === true) {
        isBadChoice = true;
        badChoiceReason = "Beyoncé is silent and gives you a dirty look... 'She's only two!' FIRED!";
    }
    //Level 2.1 if tuna is picked
    //calling blue - PERFECT CHOICE
    if (option.text === textNodes[2].options[0].text && gameActive === true) {
        applyStats(0, 0, 2, 2, 2); // happiness +2, patience +2, reputation +2
        console.log('Called Blue - Perfect choice!')
        setTimeout(()=>{
            correct.play();
        },500)
        setTimeout(() => {
            mommy.play();
        }, 400)


    }
    //calling rumi - BAD CHOICE
    if (option.text === textNodes[2].options[1].text && gameActive === true) {
        isBadChoice = true;
        badChoiceReason = "Beyoncé is silent and gives you a dirty look... 'She's only two!' FIRED!";
    }    //if swimming pool is picked - GREAT CHOICE
    if (option.text === textNodes[4].options[0].text && gameActive === true) {
        applyStats(1, 2, 2, 1, 1); // hunger +1, sleepiness +2, happiness +2, patience +1, reputation +1
        console.log('Swimming picked - Great choice')
        correct.play();

    }
    //if painting picked - GREAT CHOICE (relaxing)
    if (option.text === textNodes[4].options[1].text && gameActive === true) {
        applyStats(1, 1, 2, 1, 1); // hunger +1, sleepiness +1, happiness +2, patience +1, reputation +1
        gainItem('coffee', 1); // Gain coffee while she paints!
        console.log('Painting picked - Great choice')
        correct.play();
    }

    //if gossiping and drinking is picked - BAD CHOICE
    if (option.text === textNodes[4].options[2].text && gameActive === true) {
        isBadChoice = true;
        badChoiceReason = "Beyoncé says 'I'm not drinking and gossiping with you peasant...!' FIRED!";
    }

    //if chlorine pool is picked - OKAY CHOICE (not ideal)
    if (option.text === textNodes[6].options[0].text && gameActive === true) {
        applyStats(2, 2, 1, 0, 0); // hunger +2, sleepiness +2, happiness +1
        console.log('Chlorine pool picked - Okay choice')
        setTimeout(()=>{
            correct.play();
        },300)
        setTimeout(() => {
            splash.play();
        }, 50)
    }

    // if mineral pool is picked - GREAT CHOICE (better for hair/skin)
    if (option.text === textNodes[6].options[1].text && gameActive === true) {
        applyStats(2, 2, 2, 1, 1); // hunger +2, sleepiness +2, happiness +2, patience +1, reputation +1
        console.log('Mineral pool picked - Great choice!')
        correct.play();
        setTimeout(() => {
            splash.play();
        }, 100)
    }

    //if sandcastles is picked - BAD CHOICE (too sad)
    if (option.text === textNodes[7].options[0].text && gameActive === true) {
        isBadChoice = true;
        badChoiceReason = "Beyoncé burst out in tears and fires you after 3:03 minutes! FIRED!";
    }

    //if All Night is picked - PERFECT CHOICE (her favorite happy song)
    if (option.text === textNodes[7].options[1].text && gameActive === true) {
        applyStats(0, 0, 3, 2, 2); // happiness +3, patience +2, reputation +2
        console.log('All Night picked - Perfect choice!')
        correct.play();
    }

    //if chlorine is picked and you shower - BAD CHOICE (hair damaged)
    if (option.text === textNodes[9].options[0].text && gameActive === true) {
        isBadChoice = true;
        badChoiceReason = "Beyoncé's hair is too discolored from the chlorine to fix in time! FIRED!";
    }
    //pat dry after chlorine - BAD CHOICE (ruins makeup/hair)
    if (option.text === textNodes[9].options[1].text && gameActive === true) {
        isBadChoice = true;
        badChoiceReason = "The application for Beyoncé's makeup and body glo is ruined from the chlorine! FIRED!";
    }

    //if mineral water is picked and shower - PERFECT CHOICE (clean and safe)
    if (option.text === textNodes[10].options[0].text && gameActive === true) {
        applyStats(1, 0, 2, 2, 2); // hunger +1, happiness +2, patience +2, reputation +2
        console.log('Mineral shower - Perfect choice!')
        correct.play();
    }

    //if mineral water and pat dry is picked - BAD CHOICE (ashy skin)
    if (option.text === textNodes[10].options[1].text && gameActive === true) {
        isBadChoice = true;
        badChoiceReason = "Beyonce comes out incredibly ashy and throws a bottle of Jergens at you! FIRED!";
    }

    //if you pick all night and you do her makeup - BAD CHOICE (not qualified)
    if (option.text === textNodes[12].options[0].text && gameActive === true) {
        isBadChoice = true;
        badChoiceReason = "You do great work but Beyoncé says 'This is for your own good... you need to pursue being a makeup artist!' FIRED!";
    }
    //if you pick all night and tell her sir john is late - GREAT CHOICE (honest)
    if (option.text === textNodes[12].options[1].text && gameActive === true) {
        applyStats(2, 1, 0, -2, 1); // hunger +2, sleepiness +1, patience -2, reputation +1 (honest but stressful)
        console.log('Told her Sir John is late - Great choice (stressful)')
        correct.play();

    }
    //mineral water , take bath, she is hungry and you pick oat cakes - PERFECT CHOICE (her favorite)
    if (option.text === textNodes[15].options[0].text && gameActive === true) {
        applyStats(-2, 0, 2, 2, 2); // hunger -2, happiness +2, patience +2, reputation +2
        console.log('Oat cakes - Perfect choice!')
        correct.play();
        setTimeout(() => {
            crunch.play();
        }, 200)
    }

    //mineral water, take bath, and you bring her hot cheetohs - BAD CHOICE (junk food)
    if (option.text === textNodes[15].options[1].text && gameActive === true) {
        isBadChoice = true;
        badChoiceReason = "Hot Cheetohs upset her stomach and she can't leave the house! FIRED!";
    }
    //bey paints, tell her sir john is running late, get ready in car - GREAT CHOICE (time management)
    if (option.text === textNodes[18].options[0].text && gameActive === true) {
        applyStats(0, 2, -1, -1, 1); // sleepiness +2, happiness -1, patience -1, reputation +1 (stressful but smart)
        console.log('Get ready in car - Great choice (stressful)')
        correct.play();
        setTimeout(() => {
            gasp.play();
        }, 400)
    }
    // bey paints, sir john is running late, get ready at home - BAD CHOICE (will be late)
    if (option.text === textNodes[18].options[1].text && gameActive === true) {
        isBadChoice = true;
        badChoiceReason = "You finish getting Bey ready at home. She's late and fires everybody! FIRED!";
    }
    //beyonce swims in mineral pool, you bring her oatcakes, get ready in car - GREAT CHOICE
    if (option.text === textNodes[19].options[0].text && gameActive === true) {
        applyStats(0, 2, -1, -1, 1); // sleepiness +2, happiness -1, patience -1, reputation +1
        console.log('Get ready in car - Great choice (stressful)')
        correct.play();
        setTimeout(() => {
            gasp.play();
        }, 400)
    }
    //bey swims in mineral pool, you bring oat cakes and stay home - BAD CHOICE
    if (option.text === textNodes[19].options[1].text && gameActive === true) {
        isBadChoice = true;
        badChoiceReason = "You finish getting Bey ready at home. She's late and fires everybody! FIRED!";
    }
    // if you post about the Oscar's event on her private twitter - PERFECT CHOICE (smart PR)
    if (option.text === textNodes[21].options[0].text && gameActive === true) {
        applyStats(0, 1, 2, 2, 2); // sleepiness +1, happiness +2, patience +2, reputation +2
        console.log('Posted on fake Twitter - Perfect choice!')
        correct.play();
    }
    // if you post on official twitter - BAD CHOICE (bad PR)
    if (option.text === textNodes[21].options[1].text && gameActive === true) {
        isBadChoice = true;
        badChoiceReason = "Bey gets cancelled by Twitter. @troll404 says, 'Not Beyonce getting in other folks business!' FIRED!";
    }
    // Mom's sequin dress - PERFECT CHOICE (sentimental)
    if (option.text === textNodes[23].options[1].text && gameActive === true) {
        applyStats(0, 0, 3, 2, 2); // happiness +3, patience +2, reputation +2
        console.log("Mom's dress - Perfect choice!")
        correct.play();
    }
    // Hot pink Givenchy - BAD CHOICE (she doesn't wear pink)
    if (option.text === textNodes[23].options[0].text && gameActive === true) {
        isBadChoice = true;
        badChoiceReason = "She gives you a once over and tells you to get out. Beyonce doesn't even wear pink! FIRED!";
    }
    // Red Freakum dress - GREAT CHOICE (iconic song reference)
    if (option.text === textNodes[23].options[2].text && gameActive === true) {
        applyStats(0, 0, 2, 1, 1); // happiness +2, patience +1, reputation +1
        console.log('Freakum dress - Great choice!')
        correct.play();
    }

    // After party greens scenario - Offer something else - OKAY CHOICE
    if (option.text === "Offer to get her something else from the menu" && gameActive === true) {
        applyStats(0, 0, 1, 0, 0); // happiness +1
        console.log('Offered menu - Okay choice')
        correct.play();
    }

    // Pull out hot sauce - PERFECT CHOICE (Lemonade reference!)
    if (option.text === "Pull out hot sauce from your bag" && gameActive === true) {
        // Use the hot sauce from inventory
        if (beyonce.inventory.hotSauce > 0) {
            beyonce.inventory.hotSauce--;
            updateInventory();
        }
        applyStats(0, 0, 3, 2, 2); // happiness +3, patience +2, reputation +2
        console.log('Hot sauce - PERFECT choice! Lemonade reference!')
        correct.play();
    }

    // Complain to chef - BAD CHOICE (unprofessional)
    if (option.text === "Agree and complain to the chef" && gameActive === true) {
        isBadChoice = true;
        badChoiceReason = "You complain loudly to the chef. Beyoncé is embarrassed by your unprofessional behavior. FIRED!";
    }

    // DAY 2 - Morning drinks
    // Just coffee - OKAY CHOICE
    if (option.text === "Just coffee" && gameActive === true) {
        applyStats(0, 0, 1, 0, 0); // happiness +1
        console.log('Just coffee - Okay choice')
        correct.play();
    }

    // Coffee + tea + lemon water - PERFECT CHOICE (anticipating needs)
    if (option.text === "Coffee + vocal tea + lemon water" && gameActive === true) {
        applyStats(0, -2, 2, 2, 2); // sleepiness -2, happiness +2, patience +2, reputation +2
        gainItem('coffee', 1); // Gain an extra coffee for being so prepared!
        console.log('Full drink setup - Perfect choice!')
        correct.play();
    }

    // Energy drinks - BAD CHOICE (she doesn't drink those)
    if (option.text === "Energy drinks" && gameActive === true) {
        isBadChoice = true;
        badChoiceReason = "You bring energy drinks. Beyoncé stares at them. 'Baby, I don't drink that. You know my voice is my instrument.' FIRED!";
    }

    // PHOTOSHOOT PLANNING
    // Chrome and disco balls - PERFECT CHOICE (actual direction she chose)
    if (option.text === "Chrome and disco balls - Studio 54 vibes" && gameActive === true) {
        applyStats(0, 0, 3, 2, 2); // happiness +3, patience +2, reputation +2
        console.log('Chrome disco balls - PERFECT choice! (actual RENAISSANCE aesthetic)')
        correct.play();
    }

    // Ballroom runway - GREAT CHOICE (respectful but not quite right for cover)
    if (option.text === "Ballroom runway - Voguing elegance" && gameActive === true) {
        applyStats(0, 0, 2, 1, 1); // happiness +2, patience +1, reputation +1
        console.log('Ballroom runway - Great choice but not for the cover')
        correct.play();
    }

    // Renaissance paintings - BAD CHOICE (wrong Renaissance!)
    if (option.text === "Literal Renaissance paintings - Classical art" && gameActive === true) {
        applyStats(0, 0, 0, -1, 0); // patience -1 (she has to explain)
        console.log('Renaissance paintings - Wrong era!')
        correct.play();
    }

    // Modern minimalist - OKAY CHOICE (safe but not bold enough)
    if (option.text === "Modern minimalist - Clean and simple" && gameActive === true) {
        applyStats(0, 0, 1, 0, 0); // happiness +1
        console.log('Minimalist - Okay but not the vibe')
        correct.play();
    }

    // Handle bad choices and navigation
    if (isBadChoice) {
        stopGame(badChoiceReason);
        // Only show the "fired" text node if the game is actually over (no power-up saved them)
        if (!gameActive) {
            showTextNode(nextTextNodeId);
        }
    } else {
        // Good choice - navigate normally
        showTextNode(nextTextNodeId);
    }

}


function stopGame(reason = "You've been FIRED!") {
    console.log("stopGame called with reason:", reason);
    console.log("Current power-ups:", {
        untouchableTurns: beyonce.untouchableTurns,
        hasMulligan: beyonce.hasMulligan,
        hasSecondChance: beyonce.hasSecondChance,
        reputation: beyonce.reputation
    });
    
    // Check if untouchable mode is active
    if (beyonce.untouchableTurns > 0) {
        beyonce.untouchableTurns--;
        showMessage("✨ Protected by Untouchable Mode! ✨", 'powerup');
        console.log("Untouchable Mode protected you!");
        gameActive = true; // Ensure game stays active
        return; // Don't fire
    }
    
    // Check for Mulligan power-up
    if (beyonce.hasMulligan) {
        beyonce.hasMulligan = false;
        beyonce.happiness = Math.max(0, beyonce.happiness - 3);
        beyonce.reputation = Math.max(0, beyonce.reputation - 1);
        happyStat.innerHTML = beyonce.happiness;
        reputationStat.innerHTML = beyonce.reputation;
        showMessage("Beyoncé laughs, 'You're lucky I'm in a good mood!' Mulligan used!", 'powerup');
        console.log("Mulligan saved you!");
        gameActive = true; // Ensure game stays active
        return; // Don't fire
    }
    
    // Check for Second Chance power-up
    if (beyonce.hasSecondChance) {
        beyonce.hasSecondChance = false;
        beyonce.patience = 3;
        beyonce.happiness = Math.max(0, beyonce.happiness - 2);
        beyonce.reputation = Math.max(0, beyonce.reputation - 1);
        patienceStat.innerHTML = beyonce.patience;
        happyStat.innerHTML = beyonce.happiness;
        reputationStat.innerHTML = beyonce.reputation;
        showMessage("Beyoncé takes a deep breath... 'I'm giving you ONE more chance baby...' Second Chance used!", 'powerup');
        console.log("Second Chance saved you!");
        gameActive = true; // Ensure game stays active
        return; // Don't fire
    }
    
    // Check for Redemption Arc (high reputation)
    if (beyonce.reputation >= 7) {
        beyonce.reputation = Math.max(0, beyonce.reputation - 2);
        beyonce.patience = Math.max(0, beyonce.patience - 3);
        beyonce.happiness = Math.max(0, beyonce.happiness - 2);
        reputationStat.innerHTML = beyonce.reputation;
        patienceStat.innerHTML = beyonce.patience;
        happyStat.innerHTML = beyonce.happiness;
        showMessage("Beyoncé shakes her head but smiles, 'You've been doing so well... I'll let this slide.' Redemption used!", 'powerup');
        console.log("Redemption Arc saved you!");
        gameActive = true; // Ensure game stays active
        return; // Don't fire
    }
    
    // No power-ups available - actual game over
    console.log("No power-ups available. Game Over.");
    gameActive = false;
    btnElement.classList.add('rm');
    $currentImg.attr("src", "./images/confusedbeyisofinal.gif");
    
    // Show the reason for firing
    prompt.innerText = reason;
    console.log("Game Over:", reason);
}

restart.addEventListener('click', () => {
    beyonce.hunger = 4
    beyonce.sleepiness = 2
    beyonce.happiness = 4
    beyonce.reputation = 5
    beyonce.patience = 5
    
    // Reset power-ups
    beyonce.hasMulligan = false
    beyonce.hasSecondChance = false
    beyonce.untouchableTurns = 0
    
    // Reset inventory
    beyonce.inventory.salad = 0
    beyonce.inventory.coffee = 0
    beyonce.inventory.hotSauce = 0
    
    hungerStat.innerHTML = beyonce.hunger
    sleepyStat.innerHTML = beyonce.sleepiness
    happyStat.innerHTML = beyonce.happiness
    reputationStat.innerHTML = beyonce.reputation
    patienceStat.innerHTML = beyonce.patience
    updateInventory()
    
    console.log("this is working")
    prompt.innerText = "After lying on your resume and hacking the Parkwood Entertainment database you landed the highest demanding jobs as one of 4 of Beyoncé's assistants!"
    btnElement.classList.add('rm')
    start.classList.remove('rm')
    music.pause();

})




//Below is the coding used to allow the multiple scenarios to
// pop up when the play button is clicked and you select an option
const textNodes = [
    {
        //this is textnodes[0]
        id: 1,
        text: "You're starting your first day off at her house, make sure to assist all her needs and demands, she's going to an event today what are you having her prepared for breakfast?",
        options: [
            {
                text: "Granola with berries and yogurt",

                nextText: 2.0,




            },


            {
                text: "Tuna Fish Sandwhich",

                nextText: 2.1,
            },
            {
                text: "All Star Breakfast",
                nextText: 2.3
            },
        ]
    },
    //this is textnodes[1]
    {
        id: 2.0,
        text: "She nods at you for choosing the healthy breakfast, then ask you to FaceTime her daughter who are you FaceTiming, Blue Or Rumi?",
        options: [
            {
                text: "Call Blue Ivy",
                nextText: 3.0,


            },
            {
                text: "Call Rumi",
                nextText: 3.1
            }
        ]
    },
    //this is textnodes[2]
    {
        id: 2.1,
        text: "She smiles and says, 'How did you know that was my favorite girl??' She then asks you toFaceTime her daughter who are you FaceTiming, Blue Or Rumi?",
        options: [
            {
                text: "Call Blue Ivy",
                nextText: 3.0,

            },
            {
                text: "Call Rumi",
                nextText: 3.1
            }
        ]
    },
    //this is textnodes[3]
    {
        id: 2.3,
        text: "She side eyes you and says, 'Are you trying to make me fat???' She asks you to leave and has her layers send you a temination letter.",



    },

    //this is textnodes[4]
    {
        id: 3.0,
        text: "Beyonce Facetimes Blue Ivy. Bey now needs something to do while waiting for her hair and makeup team. What do you suggest?",
        options: [
            {
                text: "Swimming",
                nextText: 4.0
            },
            {
                text: "Painting",
                nextText: 4.1

            },
            {
                text: "Gossiping and Drinking",
                nextText: 4.2
            }
        ]
    },

    { //this is textnodes[5]
        id: 3.1,
        text: "Beyoncé is silent and gives you a dirty look... She then says 'she's only two', then has her team of lawyers send you a termination letter. You're fired"
    },


    {  //this is textnodes[6]
        id: 4.0,
        text: "Beyoncé goes and gets ready to go swimming, Beyoncé has two different types of pools, which pool should Beyoncé swim in?",
        options: [
            {
                text: "Chlorine Pool",
                nextText: 5.0
            },
            {
                text: "Mineral Pool",
                nextText: 5.1
            }
        ]
    },

    { //this is textnodes[7]
        id: 4.1,
        text: "Beyonce Paints. Beyoncé is anxious and tells you to play that song from Lemonade that she loves. Which song are you playing Sandcastles Or All Night?",
        options: [
            {
                text: "Sandcastles",
                nextText: 6.0
            },
            {
                text: "All Night",
                nextText: 6.1
            }
        ]
    },

    {  //this is textnodes[8]
        id: 4.2,
        text: "Beyoncé says 'I’m not drinking and gossiping with you peasant...!' You’ve been FIRED!"

    },


    {  //this is textnodes[9]
        id: 5.0,
        text: "Beyonce swims in the chlorine infinity pool.... Beyoncé is done swimming! Her hair and makeup has arrived! Do you suggest she takes a shower and makes her stylist team wait or just dry off?",
        options: [
            {
                text: "Take shower.",
                nextText: 7.0
            },
            {
                text: " Simply dry off.",
                nextText: 7.1
            }
        ]
    },

    {  //this is textnodes[10]
        id: 5.1,
        text: "Beyonce swims in the mineral infinity pool.... Beyoncé is done swimming! Her hair and makeup team has arrived! Do you suggest she takes a shower and makes her stylist team wait or just dry off?",
        options: [
            {
                text: "Take bath.",
                nextText: 8.0
            },
            {
                text: "Dry off.",
                nextText: 8.1
            }
        ]
    },


    {  //this is textnodes[11]
        id: 6.0,
        text: "Beyoncé burst out in tears then fires you after 3:03 minutes and tells you to the get out!!! FIRED."
    },

    {  //this is textnodes[12]
        id: 6.1,
        text: "Beyoncé says, 'Oh yes that's the one!' and sings along while painting. Beyoncé's makeup artist is running late. Beyoncé doesn't know, what are you doing?",
        options: [
            {
                text: "Do her makeup yourself.",
                nextText: 9.0
            },
            {
                text: "Tell her Sir John is running late.",
                nextText: 9.1
            }

        ]
    },

    {  //this is textnodes[13]
        id: 7.0,
        text: "Beyonce takes a shower....Beyoncé's hair is too discolored from the chlorine to fix in time. You’ve been fired!",
    },
    {   //this is textnodes[14]
        id: 7.1,
        text: "Beyonce simply pats dry....The application for Beyoncé's makeup and body glo is ruined from the chlorine as well as her hair! You're FIRED!"
    },


    {  //this is textnodes[15]
        id: 8.0,
        text: "Beyonce takes a shower....All clean! Her make up team is working quickly. Beyonce is hungry. What are you bringing her?",
        options: [
            {
                text: "Oat cakes",
                nextText: 10.0
            },
            {
                text: "Hot Cheetohs",
                nextText: 10.1
            }
        ]
    },

    {
        //this is textnodes[16]
        id: 8.1,
        text: "Beyonce simply pats dry.... Beyonce comes out incredibly ashy and throws a bottle of Jergens at you. You're fired!!"

    },//this is textnodes[17]
    {
        id: 9.0,
        text: "You actually do a great job. Beyonce is shocked and says, 'This is great work baby... This is for your own good because you need to pursue being a makeup artist instead of an assistant..' AND FIRES YOU."
    },
    {//this is textnodes[18]
        id: 9.1,
        text: "Beyoncé says 'Oh baby they’re not running late, we're just ahead of schedule.!' Sir John arrives, should Beyoncé finish getting styled in the car or risk being late and have him finish at home?",
        options: [
            {
                text: "Continue getting ready in the car.",
                nextText: 11.0
            },
            {
                text: "Continue getting ready at home and risk being late.",
                nextText: 11.1
            }
        ]
    },
    {  //this is textnodes[19]
        id: 10.0,
        text: "You bring her oat cakes. She smiles and tells you how much she loves oat cakes! Sir John arrives, should Beyoncé finish getting styled in the car or risk being late and have him finish at home?",
        options: [
            {
                text: "Finish getting ready in the car.",
                nextText: 11.0
            },
            {
                text: "Finish at home and risk being late.",
                nextText: 11.1
            }
        ]
    },
    {  //this is textNodes[20]
        id: 10.1,
        text: "You bring her Hot Cheetohs and they upset her stomach and she is unable to leave the house. You're fired, love."
    },
    //this is textNodes[21]
    {
        id: 11.0,
        text: "You guys all pack into her 2022 Escalade and continue getting ready...Whew...Sir John finished in time and arrive to the Oscar's. OOP! Will Smith just slapped Chris Rock!! Beyonce says to pull out her phone and tweet about it. ",
        options: [
            {
                text: "Post about it  on her fake Twitter page.",
                nextText: 12.0
            },
            {
                text: "Post about it on her official Twitter page",
                nextText: 12.1
            }
        ]
    },
    //this is textNodes[22]
    {
        id: 11.1,
        text: "You guys finish getting Bey ready at home. She's late and fires everybody."
    },
    //this is textNodes[23]
    {
        id: 12.0,
        text: "You post about the slap on Bey's fake twitter page. @imnotjada liked it. The Oscar's ceremony goes well! Now's the after party. What dress do you think she should wear?",
        options: [
            {
                text: "Hot pink slimming Givenchy dress",
                nextText: 12.2
            },
            {
                text: "The sequin long green dress that her mom made",
                nextText: 12.3
            },
            {
                text: "A red Freakum dress",
                nextText: 12.4
            }
        ]
    },
    //this is textNodes[24]
    {
        id: 12.1,
        text: "You post about the slap on Beyonce's official Twitter page... Bey gets cancelled by Twitter. @troll404 says, 'Not Beyonce getting in other folks business in 2024.' You're fired."
    },
    {
        id: 12.2,
        text: "She gives you a once over and tells you to get out. Beyonce doesn't even wear pink. You're fired."
    },
    {
        id: 12.3,
        text: "Beyonce smirks at you and nods. 'You about to be my momma's favorite.' She puts the dress on while in the car.",
        options: [
            {
                text: "Continue to after party",
                nextText: 13.0
            }
        ]
    },
    {
        id: 12.4,
        text: "Beyonce raises an eyebrow and smirks. 'Ooh, feeling dangerous tonight.' She puts on the red Freakum dress.",
        options: [
            {
                text: "Continue to after party",
                nextText: 13.0
            }
        ]
    },
    //this is textNodes[27]
    {
        id: 13.0,
        text: "You arrive at the after party. Beyonce sits at her table and starts eating the greens. She scoffs and puts her fork down. 'A shame... these greens are bland.' What do you do?",
        options: [
            {
                text: "Offer to get her something else from the menu",
                nextText: 13.1
            },
            {
                text: "Pull out hot sauce from your bag",
                nextText: 13.2
            },
            {
                text: "Agree and complain to the chef",
                nextText: 13.3
            }
        ]
    },
    //this is textNodes[28]
    {
        id: 13.1,
        text: "Beyoncé nods politely. 'Sure, that works.' She seems fine but not impressed.",
        options: [
            {
                text: "Continue",
                nextText: 14.0
            }
        ]
    },
    //this is textNodes[29]
    {
        id: 13.2,
        text: "You pull out hot sauce from your bag and hand it to her. Beyoncé's eyes light up and she breaks into a huge smile. 'I got hot sauce in my bag...' she sings while adding it to her greens. 'SWAG! You really ARE paying attention!' You've survived your first day as Beyoncé's assistant!",
        options: [
            {
                text: "Continue to Day 2",
                nextText: 14.0
            }
        ]
    },
    //this is textNodes[30]
    {
        id: 13.3,
        text: "You loudly complain to the chef about the bland greens. Beyoncé cringes at your unprofessional behavior and the scene you're causing. 'We're leaving. And you're fired.'"
    },
    //this is textNodes[31] - DAY 2 BEGINS
    {
        id: 14.0,
        text: "☀️ DAY 2 - Next Morning ☀️\n\nYour phone buzzes at 6 AM. It's Beyoncé: 'Studio today. I'm working on something special... something FREE. Bring caffeine.' You rush to get ready. What do you bring?",
        options: [
            {
                text: "Just coffee",
                nextText: 14.1
            },
            {
                text: "Coffee + vocal tea + lemon water",
                nextText: 14.2
            },
            {
                text: "Energy drinks",
                nextText: 14.3
            }
        ]
    },
    //this is textNodes[32]
    {
        id: 14.1,
        text: "You arrive at the studio with coffee. Beyoncé nods. 'Good morning.' She's already humming a house beat.",
        options: [
            {
                text: "Continue",
                nextText: 15.0
            }
        ]
    },
    //this is textNodes[33]
    {
        id: 14.2,
        text: "You arrive at the studio with coffee, vocal tea, and lemon water. Beyoncé's eyes light up. 'Look at you! Prepared and everything.' She takes the tea first. 'My throat's been tired from all this singing.'",
        options: [
            {
                text: "Continue",
                nextText: 15.0
            }
        ]
    },
    //this is textNodes[34]
    {
        id: 14.3,
        text: "You arrive with energy drinks. Beyoncé stares at them, then at you. 'Baby, I don't drink that. You know my voice is my instrument.' She's disappointed. You're fired."
    },
    //this is textNodes[35] - PHOTOSHOOT PLANNING
    {
        id: 15.0,
        text: "🪩 Later That Afternoon 🪩\n\nBeyoncé sits you down. 'This album... it's about FREEDOM. Liberation. Dance. My Uncle Johnny introduced me to house music and ballroom culture when I was young. He passed, and this is my love letter to him and that world.' She pulls out mood boards. 'I need album photos. What direction should we go?'",
        options: [
            {
                text: "Chrome and disco balls - Studio 54 vibes",
                nextText: 15.1
            },
            {
                text: "Ballroom runway - Voguing elegance",
                nextText: 15.2
            },
            {
                text: "Literal Renaissance paintings - Classical art",
                nextText: 15.3
            },
            {
                text: "Modern minimalist - Clean and simple",
                nextText: 15.4
            }
        ]
    },
    //this is textNodes[36]
    {
        id: 15.1,
        text: "Beyoncé's eyes widen. 'YES! Chrome, disco balls, REFLECTIONS. That's it!' She pulls out her phone and starts texting. 'I'm calling Carlijn Jacobs. We're going FULL disco queen.' She sketches ideas: sitting on a disco ball, chrome horses, silver everything. 'This is the one.' She looks at you with respect. 'You GET it.'"
    },
    //this is textNodes[37]
    {
        id: 15.2,
        text: "Beyoncé smiles warmly. 'I love that you're thinking about the ballroom roots. That's important.' She pauses. 'But for the COVER, I want something more iconic, more... SHINY. Let's save ballroom imagery for the visuals and tour. I want to honor it right, not rush it.' You nod, understanding the nuance."
    },
    //this is textNodes[38]
    {
        id: 15.3,
        text: "Beyoncé tilts her head. 'Baby... Renaissance is the ALBUM title, but this isn't about that Renaissance.' She laughs gently. 'It's a rebirth of DISCO, of HOUSE music, of LIBERATION. Wrong era, wrong vibe.' She's patient but you feel a little silly."
    },
    //this is textNodes[39]
    {
        id: 15.4,
        text: "Beyoncé considers it. 'Minimalist... I respect that. But this album is about JOY, about SHINE, about being LOUD and FREE after being quiet for so long. We need something with MORE. Something that GLOWS.' You realize she wants to make a statement."
    }

    /*

    */
]




