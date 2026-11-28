# [Game Title] — Game Design Document

> **How to use this template**
>
> - A GDD is a **living document**. It starts mostly empty and grows as you prototype and decide things. Never try to fill every section before writing code.
> - Lines starting with `>` are guidance. Delete them as you fill each section.
> - Write decisions, not wishes. "Combat is turn-based" is a decision; "combat should be fun" is a wish. Every wish becomes a decision or an open question.
> - Prefer tables, lists and diagrams over long prose. People (including future you) skim.
> - When something is undecided, write it in **Open questions** (section 15) instead of guessing.
> - Fill order that works well: 1 → 2 → 3 → 4 (only the core system) → 12 → 15. Everything else as you get there.

---

## 1. Document info

| Field | Value |
|---|---|
| Version | 0.1 |
| Status | Draft / In review / Approved |
| Last updated | YYYY-MM-DD |
| Author(s) | |

### Changelog

| Version | Date | Change |
|---|---|---|
| 0.1 | YYYY-MM-DD | Initial draft |

---

## 2. Overview

> The whole game on one page. If someone reads only this section, they should understand what the game is.

### 2.1 One-line pitch

> One sentence. Formula that works: "*[Genre] where you [main action] to [goal], but [twist/tension].*"

### 2.2 Core fantasy

> What should the player **feel**? (e.g. "growing from powerless to unstoppable", "outsmarting a hunter", "building something huge from nothing").

### 2.3 Key facts

| | |
|---|---|
| Genre | |
| Platform(s) | |
| Target audience | |
| Session length | e.g. 5–15 min sessions / 1–2 h sessions |
| Total play time | e.g. ~10 h to finish |
| Age rating target | |
| Languages | |

### 2.4 Design pillars

> 3–5 short principles that every decision is checked against. If a feature doesn't serve a pillar, it's probably cut.
> Example form: "**Power has a price** — every upgrade gives something and costs something."

1. **Pillar** — explanation
2. **Pillar** — explanation
3. **Pillar** — explanation

### 2.5 Unique selling points

> What makes this game different from its references? 2–4 bullets.

### 2.6 References

> Games (and books, films) you borrow from, and **exactly what** you borrow. "Like Game X" alone tells nobody anything.

| Reference | What we take | What we do differently |
|---|---|---|
| | | |

---

## 3. Gameplay overview

### 3.1 Core loop

> The action cycle the player repeats most. Usually 3–5 steps that feed back into the start. Draw it.

```
[Action] → [Reward] → [Spend / Upgrade] → [Stronger action] → back to [Action]
```

### 3.2 Loops by time scale

| Loop | Time scale | What the player does |
|---|---|---|
| Moment-to-moment | seconds | |
| Session | minutes | |
| Long-term / meta | hours–days | |

### 3.3 Game flow

> What happens from launch to the end: first minute, first session, mid-game, end-game.

1. **First minute (onboarding):**
2. **Early game:**
3. **Mid game:**
4. **End game:**

### 3.4 Win, lose and end conditions

| Condition | Trigger | Result |
|---|---|---|
| Win | | |
| Lose | | |
| Restart / prestige | | |

---

## 4. Systems and mechanics

> One subsection per system. Copy the template below for each one. Keep systems small and focused; describe how they connect in 4.N "System interactions".

### 4.1 [System name]

**Purpose:** Why this system exists, and which pillar it serves.

**Player actions:** What the player can do in it.

**Rules:**
- Rule 1
- Rule 2

**Inputs → Outputs:** What it consumes and produces (resources, stats, events).

**Connections:** Which other systems read from it or write to it.

**Tuning parameters:** Numbers you'll balance later (costs, timers, chances). List names here; values go in section 5 or data files.

| Parameter | Meaning | Initial value |
|---|---|---|
| | | |

**Edge cases:** What happens at zero, at maximum, when two things happen at once, on load/save.

**Open questions:**
- ?

### 4.2 [System name]

> (copy the template above)

### 4.N System interactions

> A table or diagram of how systems affect each other. This is where most of the interesting design lives.

| From system | To system | Effect |
|---|---|---|
| | | |

---

## 5. Economy and progression

### 5.1 Resources

> Every resource must have at least one **source** (how you get it) and one **sink** (how you spend or lose it). A resource without a sink becomes meaningless; without a source, useless.

| Resource | Sources | Sinks | Cap? | Persists on reset? |
|---|---|---|---|---|
| | | | | |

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

---

## 16. Glossary

> Game-specific terms, so everyone uses the same words (in docs **and** in code names).

| Term | Meaning | Code name |
|---|---|---|
| | | |
