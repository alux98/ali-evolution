# Ali Evolution — Game Design Document

> **How to use this template**
>
> - A GDD is a **living document**. It starts mostly empty and grows as you prototype and decide things. Never try to fill every section before writing code.
> - Lines starting with `>` are guidance. Delete them as you fill each section.
> - Write decisions, not wishes. "Combat is turn-based" is a decision; "combat should be fun" is a wish. Every wish becomes a decision or an open question.
> - Prefer tables, lists and diagrams over long prose. People (including future you) skim.
> - When something is undecided, write it in **Open questions** (section 15) instead of guessing.
> - Fill order that works well: 1 → 2 → 3 → 4 (only the core system) → 12 → 15. Everything else as you get there.
>
> **💬 Review blocks** (like this one) are review comments from Claude. Delete each one once you've resolved it.

---

## 1. Document info

| Field | Value |
|---|---|
| Version | 0.1 |
| Status | Draft |
| Last updated | 2026-11-28 |
| Author(s) | alux98 |

### Changelog

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-11-27 | Initial draft |
| 0.1.1 | 2026-11-28 | Typo fixes, review comments |

---

## 2. Overview

Ali — a cat-woman with a mystical ability to open spatial passages — must survive in the fantasy world of Weir-Andor and develop her dormant ability through clicker mechanics. There are also hostile forces like bandits, beasts, and an organisation aiming to capture her because of the ability. She can travel the world and find means to deal with threats, such as modifying her own body through the same clicker mechanics. At later stages the plot structure loops — the world or global location can change, which leads to new adventures about overcoming new, unknown, and potentially hostile surroundings.

### 2.1 One-line pitch

Strategy-clicker where you evolve to survive, oppose and dominate (or destroy) threats. Some of them won't wait while you idle.

### 2.2 Core fantasy

Player should feel:
- growth from powerless to unstoppable
- immersion into the world

### 2.3 Key facts

| | |
|---|---|
| Genre | Strategy-clicker |
| Platform(s) | Web-browser |
| Target audience | Me *(for now)* |
| Session length | *undecided* |
| Total play time | *undecided* |
| Age rating target | *undecided* |
| Languages | English *(later localisation possible)* |

> **💬 Review:** Session length is worth deciding early, because it shapes the time model (section 10.3): short sessions favour idle/offline progress; long sessions favour Plague Inc.-style real time with pause and speed controls. Age rating can wait, but note that the source story is violent.

### 2.4 Design pillars

1. **Threat growth** — Some threats (especially The Brotherhood) don't stay idle all the time. They start to look for the player and escalate, forcing the player to act, fight or flee, and evolve to survive.
2. **Upgrades drain resources constantly** — Some upgrades are one-time purchases, but others add mandatory 'taxes' — some abilities can boost Ali greatly but will constantly drain resources, e.g. by greatly increasing her continuous food requirements.
3. **Upgrades must be found, not only bought** — Some upgrades can only be obtained in specific places or from specific people and may require specific resources. E.g. body modifications are only available if Ali has body transmutation specialists at her disposal and supplies them with rare materials.

> **💬 Review:** Strong pillars — concrete and they create tension. The issue: each pillar needs a system that delivers it, and right now none has one.
>
> | Pillar | Delivered by | Status |
> |---|---|---|
> | 1. Threat growth | 4.4 Threats & The Brotherhood | heading only |
> | 2. Upkeep | 4.5 Survival & Upkeep | heading only |
> | 3. Found upgrades | 4.3 Upgrade Menu + 4.1 World Map | mentioned, no rules yet |

### 2.5 Unique selling points

1. Strategy and clicker mechanics combination.
2. Expanded upgrades trees.
3. Fantasy setting.
4. Character based story.

> **💬 Review:** Points 3 and 4 describe thousands of games, so they aren't *unique*. Your real USPs are already in your pillars: e.g. "abilities have upkeep — power is rented, not owned", "upgrades are found in the world, not just bought", "a hunter that escalates while you idle". Consider rewriting USPs from the pillars.

### 2.6 References

| Reference | What we take | What we do differently |
|---|---|---|
| Cookie Clicker | Clicker and transcendence | Upgrades are not linear, but tree structured |
| Plague Inc. | World map and traveling | The map conquest is not the target, the map is but a scene |

> **💬 Review:** In Cookie Clicker the reset mechanic is called **Ascension** (the general genre term is *prestige*). Plague Inc. also gives you its evolution tree with traits that have trade-offs (e.g. severity raises detection) — very close to your pillar 2, worth listing in "What we take".

---

## 3. Gameplay overview

### 3.1 Core loop

```
Click → Evolution points → Upgrades → Higher PPC (points per click) / idle income → back to click / idle
```

```
*Traveling TBD*
```

> **💬 Review — most important open problem.** The clicker loop and the map loop are not connected yet, so right now they are two separate games. The core question: **why does the player switch between clicking and moving on the map?** Each loop should need something the other one produces. One possible shape (just an example):
>
> ```
> Click (train Threshold) → Evolution points → Upgrades
>        ↑                                        │
>        │                                        ▼
>   Food, safety  ←  Travel / explore / hunt  ←  new actions & passages
>        │
>        └── clicking & abilities cost food (upkeep) → must travel to eat
>            passages leave traces → Brotherhood threat rises → must move / fight
> ```
>
> Once this is decided, sections 4.4, 4.5 and 5.1 mostly follow from it.

### 3.2 Loops by time scale

| Loop | Time scale | What the player does |
|---|---|---|
| Moment-to-moment | seconds | Click ability button |
| Session | minutes | Upgrade ability / hero |
| Long-term / meta | hours–days | Dominate or destroy The Brotherhood |

### 3.3 Game flow

1. **First minute (onboarding):** Player gets text boxes with introduction, then access to the map.
2. **Early game:** Player searches for a safe location, travels there, gets an upgrade menu, upgrades the ability, encounters threats, fights or flees.
3. **Mid game:** Player gains access to advanced upgrades and expands their abilities to offense.
4. **End game:** Player destroys the main threat and/or maybe switches the world.

### 3.4 Win, lose and end conditions

| Condition | Trigger | Result |
|---|---|---|
| Win | Boss threat is overpowered | Player can continue to exist in the current world or try to switch to a new one |
| Lose | Death by enemies, environment, resources (like food) run out | Restart menu |
| Restart / prestige | TBD | TBD |

> **💬 Review:**
> - **Prestige idea:** "switching worlds" (3.3, end game) could *be* your prestige system — like Cookie Clicker's Ascension: the world resets, but Ali keeps something permanent (a currency, some upgrades, memories). It fits your overview ("the plot structure loops").
> - **Losing needs a decision:** does death wipe everything (roguelike), reload the last save, or cost something smaller (lose resources, get captured by the Brotherhood → escape sequence)? Full restart after hours of clicking can feel very punishing. Capture instead of death would also fit the lore — the Brotherhood wants her *alive*.

---

## 4. Systems and mechanics

### 4.1 World Map

**Purpose:** Serves as a scene for the player to explore, gather resources, face threats, and unlock new upgrades and upgrade trees.

**Player actions:** Player can move across the map, discover and unlock new regions, locations, idle, explore, hunt or fight in areas on demand.

**Rules:**
- Movements drain resources like food or stamina.
- Locations have different traits e.g. hostility, threat, faction, resources, etc.

**Inputs → Outputs:** Locations produce location-specific resources and can trigger events.

**Connections:** Some locations may possess special places, characters or resources needed for special upgrades. Different locations have different levels of threat and different factions.

**Tuning parameters:**

| Parameter | Meaning | Initial value |
|---|---|---|
| Food | Can be gathered | |
| Characters | Can be engaged and unlock unique upgrades and events (initially hidden) | |
| Relics | Can unlock unique locations and trigger special quests | |

> **💬 Review:** Food, characters and relics are **content and resources**, not tuning parameters — move them to 5.1 (resources) and 6.x (content tables). Tuning parameters are the *numbers* you'll balance, e.g.:
>
> | Parameter | Meaning |
> |---|---|
> | `moveSpeed` | map distance per second while walking |
> | `foodPerDistance` | food spent per unit of travel |
> | `encounterChance` | chance of a random encounter per unit of travel, by location threat level |
> | `gatherRate` | food gathered per second while hunting/foraging |
> | `revealRadius` | how far around Ali the map is revealed |

**Edge cases:** What happens at zero, at maximum, when two things happen at once, on load/save.

> **💬 Review:** Some edge cases to decide: food reaches 0 mid-travel (stop? lose HP? keep walking slower?); an encounter triggers while another is active; the player closes the game mid-travel (save position? snap to last location?).

**Open questions:**
- ?

> **💬 Review:** Candidate questions: Is the map continuous (free movement, Plague Inc. vampire) or a graph of locations connected by roads? Is it fully visible from the start or revealed by exploring (fog of war)? Is it one map or several regions loaded separately?

### 4.2 Threshold Clicker

**Purpose:** The player clicks it to earn evolution points to spend on upgrades.

**Player actions:** Clicks it.

**Rules:** One click generates PPC amount of evolution points.

**Inputs → Outputs:** Clicks produce evolution points.

**Connections:** Produces evolution points necessary for the upgrades and survival.

> **💬 Review:**
> - **In-world meaning:** what is Ali doing when the player clicks? E.g. focusing on the glowing line on her palm and training the Threshold. Writing it down helps with visuals, feedback and upgrade names.
> - **"…and survival"**: how do evolution points help survival? If they're only spent on upgrades, say so; if they can be spent on food or healing, that's a rule to add.
> - **Idle income** is mentioned in 3.1 and 4.3 but not here. Is it a separate rule (points per second, PPS) of this system or of the Upgrade Menu?

**Tuning parameters:**

| Parameter | Meaning | Initial value |
|---|---|---|
| PPC | Points generated per click | 1 |

> **💬 Review:** Likely additions: `PPS` (idle points per second, initial 0), `maxClicksPerSecond` (cap against auto-clickers), and — if pillar 2 applies to clicking — `foodPerClick`.

**Edge cases:** None.

> **💬 Review:** There are always some. E.g. auto-clicker scripts (cap clicks per second?); clicking while travelling or in combat (allowed? paused?); clicking while starving (reduced PPC?).

**Open questions:**

### 4.3 Upgrade Menu

**Purpose:** Allows player to upgrade Ali to make her stronger and to increase PPC and idle income.

**Player actions:** Click available abilities to buy and upgrade them.

**Rules:** An upgrade can be bought if player has enough resources.

**Inputs → Outputs:** Resources can be spent on upgrades.

**Connections:** Affects Threshold Clicker PPC, expands World Map interaction abilities.

**Tuning parameters:** One ability from the basic tree is available at first.

> **💬 Review:**
> - "One ability from the basic tree is available at first" is a **rule**, not a tuning parameter — move it to Rules. Parameters here would be e.g. `costGrowth` (how fast an upgrade's price rises per level) and `maxLevel`.
> - **Rules are too thin for your pillars.** Each upgrade needs more than a price: prerequisites (other upgrades), **unlock conditions** from the world (location, character, material — pillar 3), **upkeep** (pillar 2), max level. Define these fields in 6.1 — they'll become your upgrade data format in code.
> - What happens if upkeep can't be paid — the upgrade switches off, or Ali takes damage? Can upgrades be refunded or turned off by the player?
> - Are there several trees (Threshold, knowledge, mystic changes, body) with one shared currency, or does each tree use its own resource?

**Edge cases:** None.

> **💬 Review:** E.g. upgrade at max level; buying with exactly enough resources; upgrade whose unlock condition is lost later (character dies, location destroyed).

**Open questions:**

### 4.4 Threats & The Brotherhood

> **💬 Review:** Delivers pillar 1. Questions to answer here: What raises the threat (passages and their traces, staying in one place, being seen in towns)? What lowers it (moving, hiding, knowledge upgrades like a trace distorter)? What happens at each threat level (scouts → ambush → hunting party)? Does it grow on its own over time? Your Sable Reach setup has a ready-made model: threat chances by exposure level ("contact lost / hiding among people / in plain sight / active hunt").

### 4.5 Survival & Upkeep

> **💬 Review:** Delivers pillar 2. Questions: Which resources are consumed continuously (food, stamina, others)? Per second, per action, or per distance? What happens when they run low, then at zero (debuffs before death)? Which upgrades add upkeep, and how is it shown so the player sees the trade-off *before* buying?

> **💬 Review:** Missing system: **Encounters / Combat** (fight or flee). It's in your pillars, game flow and lose conditions, but has no section. Consider adding **4.6 Encounters & Combat**: how an encounter starts, fight vs flee choice, active abilities and cooldowns, what decides the outcome, rewards and losses.

### 4.N System interactions

> A table or diagram of how systems affect each other. This is where most of the interesting design lives.

| From system | To system | Effect |
|---|---|---|
| Threshold Clicker | Upgrade Menu | Adds evolution points |
| World Map | Upgrade Menu | Unlocks special upgrades |
| Upgrade Menu | World Map | Unlocks new actions and areas |
| Upgrade Menu | Threshold Clicker | Increases PPC |

> **💬 Review:** Every arrow here is positive (adds, unlocks, increases). The tension from your pillars is missing — add the *cost* arrows too once 4.4 and 4.5 exist, e.g. "Upgrade Menu → Survival & Upkeep: adds upkeep", "World Map → Threats: passages leave traces", "Threats → World Map: ambushes, blocked locations", "Survival → Threshold Clicker: starving reduces PPC".

---

## 5. Economy and progression

### 5.1 Resources

> Every resource must have at least one **source** (how you get it) and one **sink** (how you spend or lose it). A resource without a sink becomes meaningless; without a source, useless.

| Resource | Sources | Sinks | Cap? | Persists on reset? |
|---|---|---|---|---|
| | | | | |

> **💬 Review:** The document already mentions these resources — collect them here: **evolution points** (clicks; sink: upgrades), **food** (gathering, hunting; sink: movement, upkeep), **stamina** (?; sink: movement), **rare materials** (locations; sink: body modifications), **relics** (locations; sink: unlocking locations/quests — or are they permanent items rather than a resource?). Check each has both a source and a sink.

### 5.2 Progression structure

> How the player gets stronger: upgrade trees, levels, unlocks, prestige. Describe the shape, not every item (items go in section 6).

### 5.3 Formulas

> Write every formula explicitly. Example: `cost(n) = baseCost × 1.15^n` where `n` = number already owned.

| Formula | Expression | Notes |
|---|---|---|
| | | |

### 5.4 Pacing targets

> Concrete targets to balance against. Example: "first upgrade within 30 s", "first map unlock at ~10 min".

| Milestone | Target time |
|---|---|
| | |

---

## 6. Content

> Lists of the actual "things" in the game. Keep them as tables here while designing; in code they become data files (JSON/TS).
> Define the **fields** first, then add rows.

### 6.1 Upgrades / skills

| ID | Name | Branch | Cost | Effect | Requires | Unlocks |
|---|---|---|---|---|---|---|
| | | | | | | |

### 6.2 Locations / levels

| ID | Name | Description | Unlock condition | Features |
|---|---|---|---|---|
| | | | | |

### 6.3 Enemies / obstacles

| ID | Name | Stats | Behavior | Where it appears |
|---|---|---|---|---|
| | | | | |

### 6.4 Events

| ID | Trigger | What happens | Choices / outcomes |
|---|---|---|---|
| | | | |

---

## 7. Narrative and world

### 7.1 Setting summary

> Only what the player needs. Link to the full lore elsewhere instead of copying it.

### 7.2 Characters

| Name | Role in game | Gameplay function |
|---|---|---|
| | | |

### 7.3 Story structure

> Main beats/chapters and what unlocks each one.

### 7.4 Story delivery

> How the player receives the story: text popups, dialogue, cutscenes, item descriptions, environment?

### 7.5 Tone and content

> Mood, humor level, violence/mature content (affects age rating).

---

## 8. User interface and controls

### 8.1 Screens

| Screen | Purpose | Reached from |
|---|---|---|
| | | |

### 8.2 Screen flow

```
[Title] → [Main game] ⇄ [Upgrade tree]
                      ⇄ [Settings]
```

### 8.3 HUD

> What is always visible during play, and why.

### 8.4 Controls

| Input | Action |
|---|---|
| | |

### 8.5 Feedback

> How the game tells the player something happened: numbers popping, sounds, shakes, notifications.

### 8.6 Accessibility

> Text size, colorblind-safe colors, remappable controls, pause anywhere, no time-critical reading.

---

## 9. Art and audio direction

### 9.1 Visual style

> Keywords, palette, references (moodboard links).

### 9.2 Asset list

| Asset | Type | Status |
|---|---|---|
| | image / animation / icon / font | todo / placeholder / final |

### 9.3 Audio

> Music mood, sound effects list, voice (if any).

---

## 10. Technical design

### 10.1 Stack

| Area | Choice |
|---|---|
| Language | |
| Build tool | |
| Rendering / UI | |
| Testing | |
| Hosting / distribution | |

### 10.2 Architecture overview

> Main modules and how they talk to each other. Key rule to document: the game logic (simulation) is separate from rendering/UI.

### 10.3 Game loop and time

> Tick rate, pause/speed controls, offline progress.

### 10.4 Save system

> What is saved, where, how often, and how old saves are migrated (save version number).

### 10.5 Data-driven content

> Which content lives in data files, and their format.

### 10.6 Performance and limits

> Target devices, frame rate, save size, large-number handling.

### 10.7 Localization

> How text is stored so it can be translated.

---

## 11. Release and business

### 11.1 Distribution

> Where the game will be released (itch.io, Steam, web, mobile stores) and what each requires.

### 11.2 Monetization

> Free / paid / donations / none. If none, say so.

### 11.3 Legal

> Licenses of used assets/libraries, age rating, privacy (does the game collect any data?).

---

## 12. Scope and roadmap

### 12.1 MVP (minimum viable product)

> The smallest version that proves the core loop is fun. Be ruthless.

### 12.2 Milestones

| Version | Goal | Contents | Done when |
|---|---|---|---|
| 0.1 | | | |
| 0.2 | | | |

### 12.3 Cut / later list

> Ideas you like but are not doing now. Writing them down makes it easier to say "not now".

---

## 13. Playtesting and metrics

### 13.1 Questions to answer by playtesting

> e.g. "Do players understand what to click in the first 10 seconds?"

### 13.2 What to measure

| Metric | Why | Target |
|---|---|---|
| | | |

---

## 14. Risks

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| | low / med / high | low / med / high | |

---

## 15. Open questions

> Everything undecided. Move items out of here as you decide them, and record the decision in the relevant section.

- [ ] Question — options considered — who/what decides
- [ ] Question

> **💬 Review:** Undecided items currently scattered through the document — suggested to track here:
>
> - [ ] How do the clicker loop and the map loop connect? (3.1 — highest priority)
> - [ ] Session length and time model: real time with pause/speed, or idle with offline progress? (2.3, 10.3)
> - [ ] Total play time target (2.3)
> - [ ] Prestige / world switch: what resets, what persists? (3.4)
> - [ ] What happens on death: full restart, reload, or capture? (3.4)
> - [ ] Map structure: free movement or location graph; fog of war? (4.1)
> - [ ] One shared currency for all upgrade trees, or one per tree? (4.3)
> - [ ] Age rating target (2.3)

---

## 16. Glossary

> Game-specific terms, so everyone uses the same words (in docs **and** in code names).

| Term | Meaning | Code name |
|---|---|---|
| | | |
