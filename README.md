# MIND ARENA (Brain Survival Game Platform)

A real-time strategy, deduction, memory, and puzzle arena inspired by *The Devil's Plan* and *The Genius*.

---

## 📂 Project Architecture

```
mind-arena/
├── docs/
│   └── brain_survival_game_catalog.md   # Master reference catalogue (38 games & design specs)
├── backend/                             # Server, room state, real-time Socket.io & game authorizers
├── frontend/                            # React Web App (TypeScript, responsive UI, micro-animations)
├── shared/                              # Shared GameModule interfaces, types, and deterministic rules
└── README.md
```

---

## 🎮 Core Game Modes Planned

1. **Elimination Gauntlet (Multiplayer):**
   - Multi-player rooms (6–11 players)
   - Sequential rounds with safety threshold, tokens, and progressive eliminations.

2. **Friend Rooms & Point Duels:**
   - 2-player, 3-player, or group private matches.
   - Point-based rounds where placements count as points (no one gets eliminated out of the room).

3. **Vibe & Pool Selector:**
   - Filter by vibes: *Pure Logic & Math*, *Bluffing & Psychology*, *Board & Territory*, *Memory & Speed*, or *Random Mix*.
   - Automatically adapts games based on active player count.

4. **Play vs AI:**
   - Solo 1v1 / multi-seat tables against heuristic, search, and probabilistic AI.
   - Fill empty room seats when waiting for friends.

5. **Solo Campaign & Daily Challenge:**
   - Single-player puzzle ladder and daily global seed challenges.

---

## 🎯 MVP Starter Selection (5 Diverse Families)

1. **Slitherlink / Loop Fence Puzzle** (*Pure Logic / Constraint Puzzle*)
2. **Secret Code** (*Deduction / Constraint Race*)
3. **Remove One** (*Simultaneous Sealed-Bid / Game Theory & Bluffing*)
4. **Nine Men's Morris** (*1v1 Abstract Strategy Board Game*)
5. **Time Auction** (*Simultaneous Auction / Real-Time Timing*)

---

## 🚀 Next Steps
When you are ready to write the code:
1. Initialize the monorepo dependencies (`package.json` with npm workspaces or root setup).
2. Define the core `GameModule` interface in `shared/`.
3. Implement the first starter game engine & server authoritative loop.
4. Launch the React UI client shell.
