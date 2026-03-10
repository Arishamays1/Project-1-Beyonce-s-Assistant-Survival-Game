# Beyoncé's Assistant Survival Game - Stats System Documentation

## Overview
This game features a dynamic stats system where players must maintain Beyoncé's wellbeing while building enough goodwill to earn second chances when mistakes happen.

---

## Core Stats

### 1. PATIENCE (Scale: 0-10)
**Starting Value: 5**

The most critical stat - represents how tolerant Beyoncé is of mistakes.

**Thresholds:**
- **0-2**: 🔥 DANGER ZONE - Next bad choice = instant fire (no forgiveness)
- **3-5**: ⚠️ SAFE ZONE - Normal gameplay
- **6-7**: ✅ GOOD ZONE - Minor protection
- **8-10**: ⭐ GOLDEN ZONE - Unlocks "Second Chance" power-up

**How It Changes:**
- Mediocre right choices: +1 patience
- Great right choices: +2 patience
- Perfect choices: +3 patience
- Time passing/neutral events: No change (doesn't decay naturally)
- Being kept waiting: -2 patience
- Incompetence: -1 patience

---

### 2. HAPPINESS (Scale: 0-10)
**Starting Value: 4**

Represents Beyoncé's mood and satisfaction - key to unlocking power-ups.

**Thresholds:**
- **0-3**: 😞 Unhappy - No bonuses
- **4-6**: 😐 Content - Normal gameplay
- **7-8**: 😊 Happy - +1 patience buffer on mistakes
- **9-10**: 🤩 EUPHORIC - Unlocks "Mulligan" power-up (1 free mistake forgiven)

**How It Changes:**
- Mediocre choices: +1 happiness
- Great choices: +2 happiness
- Perfect choices (favorite things): +3 happiness
- Stressful situations: -1 happiness
- Major setbacks: -2 happiness
- Talking to loved ones: +1 happiness
- Favorite activities/foods: +2 to +3 happiness

---

### 3. HUNGER (Scale: 0-10)
**Starting Value: 4**

Physical need that affects Beyoncé's mood and patience.

**Thresholds:**
- **0-2**: 🍽️ Well fed - +1 patience bonus
- **3-6**: Normal
- **7-8**: 😤 Getting hangry - -1 patience, -1 happiness per turn
- **9-10**: 😡 STARVING - -2 patience per turn, high fire risk

**How It Changes:**
- Snacks/light food: -1 to -2 hunger
- Full meals (tuna): -3 to -4 hunger
- Physical activity (swimming, painting): +1 to +2 hunger
- Time passing: +1 hunger every 2-3 decisions

---

### 4. SLEEPINESS (Scale: 0-10)
**Starting Value: 2**

Energy levels that affect decision-making and mood.

**Thresholds:**
- **0-3**: 😌 Well rested - Better decision making
- **4-6**: Normal
- **7-8**: 😴 Tired - -1 happiness, slower responses
- **9-10**: 😫 EXHAUSTED - -2 patience, -2 happiness, grumpy Beyoncé

**How It Changes:**
- Relaxing activities (painting): +1 sleepiness
- Strenuous activities (swimming): +2 sleepiness
- Rushing/stress (getting ready in car): +2 sleepiness
- Rest/calm moments: -2 sleepiness

---

### 5. REPUTATION (Scale: 0-10)
**Starting Value: 5** *(formerly "Age")*

Your standing with Beyoncé - builds career security and unlocks major protections.

**Thresholds:**
- **0-3**: 📋 Probationary - No perks
- **4-6**: 👍 Trusted Assistant - Small bonuses
- **7-8**: 💎 FAVORED - Unlocks "Redemption Arc" (survive 1 bad choice)
- **9-10**: 👑 RIDE OR DIE - Can survive 2 bad choices in a row

**How It Changes:**
- Perfect choices: +2 reputation
- Great choices: +1 reputation
- Mediocre choices: +0 reputation
- Using a second chance/power-up: -1 reputation
- Surviving a fire moment with power-up: -2 reputation

---

## Power-Up System

### Power-Up #1: "Second Chance"
**Unlock Condition:** Patience reaches 8+

**Effect:** Next bad choice doesn't fire you immediately
- Shows warning: *"Beyoncé takes a deep breath... 'I'm giving you ONE more chance baby...'"*
- Patience drops to 3
- Happiness drops by 2
- Power-up is consumed
- Player continues with consequences

**Strategy:** Build patience early to create safety net for risky decisions

---

### Power-Up #2: "Mulligan" 
**Unlock Condition:** Happiness reaches 9+

**Effect:** Bank 1 free mistake that can be used anytime
- Visual indicator: "★ Beyoncé is LOVING you right now! ★"
- When triggered on bad choice: *"Beyoncé laughs, 'You're lucky I'm in a good mood!'"*
- Happiness drops to 6
- Power-up is consumed
- Can retry the choice OR continue differently

**Strategy:** Focus on her favorite things to build maximum happiness

---

### Power-Up #3: "Redemption Arc"
**Unlock Condition:** Reputation reaches 7+

**Effect:** Transform a "fire" moment into a learning moment
- Shows: *"Beyoncé shakes her head but smiles, 'You've been doing so well... I'll let this slide.'"*
- Patience: -3
- Happiness: -2
- Reputation: -2
- Power-up is consumed
- Continue playing

**Strategy:** Consistent excellence builds reputation that forgives major mistakes

---

### Power-Up #4: "Patience Buffer" (Passive)
**Unlock Condition:** Happiness 7-8 (passive while in range)

**Effect:** Small mistakes cost less
- Normal -2 patience mistakes only cost -1
- Doesn't consume the happiness
- Active as long as happiness stays 7-8
- Visual: Subtle glow around happiness stat

**Strategy:** Maintain happiness in sweet spot for ongoing protection

---

## Combo Effects & Synergies

### 🌟 Perfect Storm (All Stats High)
**Condition:** Patience > 7 AND Happiness > 7 AND Hunger < 3

**Effect:** "Untouchable Mode" for next 2 choices
- Cannot be fired for 2 decisions
- Message: *"✨ You're on FIRE! Beyoncé trusts you completely! ✨"*
- Most powerful state in the game

---

### 💪 Well-Fed + Well-Rested Bonus
**Condition:** Hunger < 3 AND Sleepiness < 4

**Effect:** Passive patience regeneration
- +1 patience after each good decision
- Message: *"Beyoncé seems refreshed and focused!"*

---

### ⚠️ Danger Zone (Multiple Stats Low)
**Condition:** Patience < 3 AND Happiness < 4

**Effect:** High alert warning
- Show warning: *"⚠️ Beyoncé is getting irritated..."*
- Next choice MUST be excellent or game over
- No power-ups will trigger if both stats this low

---

### 😤 Hangry Effect
**Condition:** Hunger > 7

**Effect:** Passive negative
- -1 patience per turn
- -1 happiness per turn
- Can cascade into game over if not addressed

---

### 😫 Exhaustion Effect
**Condition:** Sleepiness > 8

**Effect:** Severe mood penalty
- -2 patience immediately
- -2 happiness immediately
- Must rest or provide energy boost

---

## Choice Tier System

Every decision in the game is categorized by quality:

### ⭐⭐⭐ PERFECT CHOICE
**Stats:** +3 happiness, +2 patience, +2 reputation

**Examples:**
- Tuna fish sandwich (her favorite meal)
- Calling Blue Ivy (her oldest daughter)
- Oat cakes (her favorite snack)
- Posting on fake Twitter (smart social media management)
- Mom's sequin dress (sentimental + fashionable)

**Strategy:** These are the "golden path" choices that build maximum goodwill

---

### ⭐⭐ GREAT CHOICE
**Stats:** +2 happiness, +1 patience, +1 reputation

**Examples:**
- Granola with berries (healthy but not her favorite)
- Swimming (good activity)
- Painting (relaxing and creative)
- Taking shower after mineral pool (proper hygiene)
- Getting ready in car (time management)

**Strategy:** Safe choices that steadily build stats

---

### ⭐ OKAY CHOICE
**Stats:** +1 happiness, +0 patience, +0 reputation

**Examples:**
- Chlorine pool (not ideal but functional)
- Telling her Sir John is late (honest but stressful)
- Some neutral navigation choices

**Strategy:** Survivable but doesn't build strong relationship

---

### 💀 BAD CHOICE (FIRE)
**Stats:** Instant game over (unless power-up active)

**Examples:**
- All Star Breakfast (unhealthy/wrong)
- Calling Rumi (she's only 2 years old)
- Hot Cheetos (junk food)
- Gossiping and drinking (unprofessional)
- Sandcastles song (too sad, makes her cry)
- Posting on official Twitter (bad PR management)
- Hot pink Givenchy (she doesn't wear pink)

**Strategy:** Avoid these unless you have power-up protection

---

## Critical Thresholds & Auto-Events

The game checks for these conditions after every choice:

```
IF hunger >= 9:
  → "Beyoncé is starving and can't function!"
  → Trigger potential fire (check for power-ups)

IF sleepiness >= 9:
  → "Beyoncé is exhausted and irritable!"
  → -2 patience, -2 happiness immediately

IF patience <= 1:
  → Immediate game over (even power-ups can't save you)
  → "Beyoncé has completely lost patience!"

IF happiness <= 2 AND patience <= 3:
  → Danger combo
  → "Beyoncé is miserable and losing patience fast!"

IF patience >= 8:
  → Unlock Second Chance power-up
  → Show notification

IF happiness >= 9:
  → Unlock Mulligan power-up
  → Show notification

IF reputation >= 7:
  → Redemption Arc available
  → Show subtle indicator
```

---

## Winning Conditions & Endings

The game can have multiple endings based on final stats:

### 🏆 PERFECT ENDING
**Requirements:**
- Complete all decisions without using power-ups
- Final stats: All stats > 6
- Reputation: 9-10

**Message:** *"Beyoncé hugs you. 'You're the best assistant I've ever had. Welcome to the family!' You've earned RIDE OR DIE status!"*

---

### ⭐ EXCELLENT ENDING
**Requirements:**
- Complete game with 1 power-up used
- Final stats: Patience > 5, Happiness > 6
- Reputation: 7-8

**Message:** *"Beyoncé smiles. 'You had some rough moments but you really pulled through. Let's do this again tomorrow!' You've been promoted!"*

---

### ✅ GOOD ENDING
**Requirements:**
- Complete game with 2+ power-ups used
- Final stats: Patience > 3, Happiness > 4
- Reputation: 5-6

**Message:** *"Beyoncé nods approvingly. 'You survived your first day. That's more than most people can say!' You keep your job!"*

---

### 😅 SURVIVAL ENDING
**Requirements:**
- Complete game with multiple power-ups used
- Final stats: Any positive stats
- Reputation: 3-4

**Message:** *"Beyoncé sighs. 'Well... you made it. Barely. We'll see if you last the week.' You survived, but you're on thin ice!"*

---

### 💀 FIRED ENDINGS
Various fired endings based on what went wrong:
- Starved Beyoncé (hunger too high)
- Exhausted Beyoncé (sleepiness too high)
- Lost patience (patience hit 0)
- Bad choices (picked wrong options)
- Multiple failures (used all power-ups and still messed up)

---

## Strategy Guide

### Early Game Strategy (Decisions 1-5)
**Goal:** Build strong foundation in patience and happiness

- Prioritize PERFECT choices (tuna, Blue Ivy)
- Keep hunger low with good meals
- Build toward first power-up unlock
- Target: Patience 7+, Happiness 6+

### Mid Game Strategy (Decisions 6-10)
**Goal:** Maintain stats while navigating challenges

- Use GREAT choices to stabilize
- Watch for hunger/sleepiness creep
- Aim to unlock at least 1 power-up
- Target: All stats in normal range

### Late Game Strategy (Decisions 11-15)
**Goal:** Push for highest possible stats

- Try for Perfect Storm combo (Untouchable Mode)
- Use power-ups strategically on risky decisions
- Build reputation for multiple endings
- Target: Patience 8+, Happiness 8+, Reputation 7+

### Recovery Strategy (When Stats Are Low)
**Priority Order:**
1. Fix patience first (prevents immediate fire)
2. Address hunger if > 7 (causes cascading problems)
3. Boost happiness (unlocks protective power-ups)
4. Manage sleepiness (affects other stats)
5. Build reputation last (long-term investment)

---

## Technical Implementation Notes

### Power-Up Tracking Object
```javascript
let beyonce = {
    hunger: 4,
    sleepiness: 2,
    happiness: 4,
    reputation: 5,
    patience: 5,
    
    // Power-up flags
    hasMulligan: false,
    hasSecondChance: false,
    hasRedemption: false,
    untouchableTurns: 0
};
```

### Check Power-Ups Function
```javascript
function checkPowerUps() {
    // Check thresholds and unlock power-ups
    // Update UI with notifications
    // Track active power-ups
}
```

### Modified Stop Game Function
```javascript
function stopGame(reason) {
    // Check untouchable mode first
    // Then check mulligan
    // Then check second chance
    // Then check redemption
    // Finally, actual game over
}
```

### Apply Stats Function
```javascript
function applyStats(hunger, sleepiness, happiness, patience, reputation) {
    // Apply stat changes
    // Check for threshold triggers
    // Check for combo effects
    // Update UI
    // Check power-ups
}
```

---

## Future Enhancement Ideas

1. **Visual Stat Bars:** Color-coded bars that change based on thresholds
2. **Power-Up Inventory UI:** Show collected power-ups with icons
3. **Achievement System:** Track perfect runs, fastest wins, etc.
4. **Difficulty Modes:** 
   - Easy: Start with 1 power-up
   - Normal: Standard rules
   - Hard: No power-ups allowed
5. **Stat History:** Show stat changes after each decision
6. **Multiple Assistants:** Different starting stats/abilities
7. **Time-Based Events:** Random events that test your built-up stats
8. **Relationship Tree:** Visual representation of reputation growth

---

## Balancing Notes

**Power-Up Availability:**
- Players should be able to unlock 1-2 power-ups in a typical playthrough
- Perfect play should unlock 2-3 power-ups
- Makes the game forgiving but still challenging

**Stat Decay:**
- Only hunger decays naturally (every 2-3 turns)
- Sleepiness increases with activity
- Patience/happiness stay stable unless affected by choices
- This prevents unfair "ticking clock" pressure

**Critical Threshold Placement:**
- Set thresholds so 2-3 mediocre choices don't cause game over
- But 1 bad choice without power-ups does cause game over
- Rewards building stats proactively

**Reputation Pacing:**
- Should reach Reputation 7 by decision 8-10 with good play
- Allows Redemption Arc for late-game mistakes
- Rewards consistency over perfection

---

## Conclusion

This stats system transforms the game from simple trial-and-error into a strategic resource management game. Players must:
- Balance multiple competing needs
- Build goodwill proactively 
- Make strategic decisions about when to take risks
- Manage power-ups as precious resources

The result is a game with high replayability, multiple paths to success, and satisfying "comeback" moments when power-ups save the day.

**Remember:** The best assistants don't just avoid mistakes—they build such strong relationships that occasional mistakes can be forgiven!
