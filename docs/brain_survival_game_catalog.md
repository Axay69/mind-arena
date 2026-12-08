# Brain-Survival Game App — Selected Game Catalogue & Rulebook

> **Purpose:** A design/research reference for building an original strategy-and-puzzle game platform inspired by the *format* of brain-survival competitions such as *The Devil's Plan* and *The Genius*. This document explains the 38 games selected from the three seasons, their objectives, core mechanics, scoring, and implementation considerations.
>
> **Research snapshot:** 27 November 2026.

## Contents

- [1. Product idea and rating](#1-product-idea-and-rating)
- [2. How to read the rule descriptions](#2-how-to-read-the-rule-descriptions)
- [3. Season 1 (2023)](#3-season-1-2023)
  - [Cooperative Puzzle](#s1-01-cooperative-puzzle)
  - [Fragments of Memory](#s1-02-fragments-of-memory)
  - [Secret Number](#s1-03-secret-number)
  - [Word Tower](#s1-04-word-tower)
  - [Laying Grass](#s1-05-laying-grass)
  - [Equation High-Low](#s1-06-equation-high-low)
  - [Four Player Three in a Row](#s1-07-four-player-three-in-a-row)
  - [Nine Men's Morris](#s1-08-nine-mens-morris)
  - [Hexagon](#s1-09-hexagon)
- [4. Season 2 — Death Room (2025)](#4-season-2--death-room-2025)
  - [Remove One](#s2-01-remove-one)
  - [Time Auction](#s2-02-time-auction)
  - [Treasure Island](#s2-03-treasure-island)
  - [Wall Go](#s2-04-wall-go)
  - [Doubt and Bet](#s2-05-doubt-and-bet)
  - [Equation Pyramid](#s2-06-equation-pyramid)
  - [Big or Small](#s2-07-big-or-small)
  - [Bagh-Chal](#s2-08-bagh-chal)
  - [Question and Truth](#s2-09-question-and-truth)
- [5. Season 3 — Dead Again (2026)](#5-season-3--dead-again-2026)
  - [Count the Cubes](#s3-01-count-the-cubes)
  - [Count the Rectangles](#s3-02-count-the-rectangles)
  - [Heavy 13](#s3-03-heavy-13)
  - [Piece Puzzle](#s3-04-piece-puzzle)
  - [Mystery Stock Market](#s3-05-mystery-stock-market)
  - [Russian Roulette](#s3-06-russian-roulette)
  - [Secret Code](#s3-07-secret-code)
  - [Gem Black Market](#s3-08-gem-black-market)
  - [Loop Fence Puzzle](#s3-09-loop-fence-puzzle)
  - [Piggy Bank](#s3-10-piggy-bank)
  - [Auction Bingo](#s3-11-auction-bingo)
  - [Symmetrical Puzzle](#s3-12-symmetrical-puzzle)
  - [Hidden Word](#s3-13-hidden-word)
  - [Tower of Equations](#s3-14-tower-of-equations)
  - [Hit, Stay](#s3-15-hit-stay)
  - [Gradation](#s3-16-gradation)
  - [Point Gomoku](#s3-17-point-gomoku)
  - [Card Janggi](#s3-18-card-janggi)
  - [Color Link](#s3-19-color-link)
  - [Equation Lights / Equation Traffic Light](#s3-20-equation-lights--equation-traffic-light)
- [6. Recommended game modes](#6-recommended-game-modes)
- [7. Suggested MVP and build order](#7-suggested-mvp-and-build-order)
- [8. Shared platform architecture](#8-shared-platform-architecture)
- [9. Design, fairness, and legal boundaries](#9-design-fairness-and-legal-boundaries)
- [10. Research notes and references](#10-research-notes-and-references)

---

## 1. Product idea and rating

### The concept

Build a mobile-first **brain-survival game platform** containing several distinct strategy, deduction, memory, spatial-reasoning, auction, card, and logic games. A user can practise alone, challenge an AI opponent, invite friends to a private room, or enter a multiplayer tournament. Each game should have its own rules and identity while sharing the same account, progression, matchmaking, room, ranking, and reward systems.

The central appeal is variety. One match may reward calculation; another rewards reading opponents; another rewards remembering a board; another rewards planning several turns ahead. The player should feel that they are improving at thinking, not simply repeating the same puzzle with a different skin.

### My rating

**Concept potential: 8.5/10.** The idea has strong replay value and a clear identity. It can appeal to puzzle players, board-game players, strategy fans, and groups of friends. The combination of solo challenges, AI opponents, and live multiplayer creates more long-term value than a collection of disconnected mini-games.

**Why it is promising**

- **Different skill families:** calculation, memory, deduction, spatial reasoning, probability, negotiation, bluffing, and abstract strategy.
- **Multiple session lengths:** a quick 60-second puzzle can sit beside a 15-minute strategic match.
- **Natural competition:** fastest correct answer, highest score, best strategy, tournament brackets, and friend challenges all fit the concept.
- **Good content expansion:** new boards, puzzle packs, AI styles, seasons, and original game variants can be added without rebuilding the entire app.
- **AI has a real purpose:** it can provide solo play, fill missing multiplayer seats, teach rules, and analyse a player's mistakes.

**What could reduce the rating**

- Launching with 30–40 games at once would create a huge balancing, QA, content, and support burden.
- Multiplayer games need authoritative rules, deterministic outcomes, clocks, reconnect handling, anti-cheat checks, and clear dispute resolution.
- Some games are only partly documented publicly. Recreating them exactly from an episode is not always possible from secondary sources.
- A poor AI opponent can make a strategy game feel pointless. AI difficulty must be game-specific, not just a random difficulty label.
- The product needs its own visual identity and original content. Copying show branding, graphics, dialogue, or presenting it as an official companion would create avoidable IP problems.

### Product positioning recommendation

Do not market it as “a collection of games from a TV show.” Make the product an **online strategy arena**: a place where players test their memory, logic, reasoning, risk management, and ability to read other people.

Suggested high-level navigation:

1. **Play:** browse games by skill, player count, duration, or difficulty.
2. **Daily Challenge:** one shared puzzle or match seed for everyone.
3. **Versus:** play against AI or a friend.
4. **Rooms:** private rooms and public matchmaking.
5. **Arena:** ranked seasons, tournaments, leaderboards, and match history.
6. **Learn:** tutorials, worked examples, rule explanations, and post-match analysis.

---

## 2. How to read the rule descriptions

### Evidence levels

The programme's rules are presented on screen and explained in episodes, but there is no single public official rulebook covering every game. This catalogue combines episode summaries, episode transcripts, and unofficial fan implementations. It deliberately distinguishes the **broadcast rule that can be substantiated** from a **recommended implementation detail**.

- **Well documented:** the core objective and most important turn/scoring rules are available from a detailed episode summary or transcript.
- **Partially documented:** the broad mechanics are known, but some exact timings, card distributions, board layouts, tie-breaks, or scoring formulas are not fully published.
- **Fan reconstruction:** an online fan version adds a workable ruleset where the programme's full production rules are not available. Treat that as a practical interpretation, not as proof of every broadcast detail.

### Important naming distinctions

- **Laying Grass (Season 1)** is the 30×30 territorial polyomino main match. It is not the same as **Lay the Grass**, a separate Season 3 mini-game inside *Either Or*.
- **Wall Go (Season 2)** and **Wall Go II (Season 3)** are related territory games, but their pieces and movement rules differ.
- **Color Link (Season 3 final)** is a two-player placement/planarity game. The well-known solo “connect matching colours without crossing” puzzle is a different game variant and must not be substituted for the broadcast final.
- **Equation Lights** is referred to as **Equation Traffic Light** in the Season 3 finale transcript and as **Equation Signal** by one fan rule site. This catalogue treats these names as the same 9-cell equation-deduction final.
- Season 3's **Count the Cubes** and **Count the Rectangles** are mini-games inside the larger *Either Or* main match. They are listed separately here because they are separate playable game concepts.

### Design rule

For a commercial app, implement a clean, fully specified version of each game. Where the broadcast leaves a rule ambiguous, write your own explicit rule, label it as your version, and ensure all players see it before matchmaking.

---

# 3. Season 1 (2023)

## <a id="s1-01-cooperative-puzzle"></a>3.1 Cooperative Puzzle

**Category:** Cooperative spatial puzzle / timed relay  
**Ideal modes:** Solo practice, co-op with friends, asynchronous team challenge  
**Main skill:** Spatial reasoning, mental rotation, communication, hand-off planning  
**Documentation:** Core broadcast flow is documented; exact puzzle content is variable.

### Objective

As a group, complete a sequence of geometric packing puzzles before the rotating platform finishes its allotted time. The group succeeds only if every required puzzle is completed.

### Setup

- The broadcast used a rotating platform divided into ten sectors, with players assigned positions around it.
- The active player gets a very short viewing/working window in front of the puzzle.
- Each puzzle consists of an outline and a set of smaller geometric pieces that must fit inside it.
- The next player continues from the arrangement left by the previous player; it is a relay, not ten independent puzzles.

### Turn flow

1. A puzzle outline and its available pieces are presented.
2. The player whose turn reaches the puzzle sees it for a limited period (the episode recap reports approximately six seconds).
3. The player places or adjusts pieces, then the rotating platform moves on.
4. The next player inherits the current partial solution and continues it.
5. Repeat through the required rounds/puzzles.
6. The system checks whether the complete arrangement fills the target without overlap or pieces outside the boundary.

### Win condition and scoring

- The whole group must complete all ten puzzle rounds.
- If even one round is unsuccessful, the prize objective fails.
- In the broadcast, after a player had already been credited with one solve, later solves credited to that same player could award individual Pieces.

### Example

A silhouette may be made from four pieces. Player A places the large triangle, Player B rotates a small triangle to close the left gap, and Player C uses the remaining piece to complete the shape. The next person should not restart the arrangement; they should continue the current state.

### App implementation notes

- **Solo:** allow the player to rotate, flip, and drag all pieces with a countdown.
- **Co-op:** give every player a short turn, and preserve the board state across hand-offs.
- **Fairness:** use the same generated puzzle seed for all competing teams.
- **Validation:** store the target silhouette and valid placements; do not rely on visual judgement alone.
- Consider a “limited visibility” challenge mode where each player sees the board for only a few seconds, then must act from memory.

**Sources:** [Season 1 game breakdown](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Day_1_Prize_Match_Cooperative_Puzzle).

---

## <a id="s1-02-fragments-of-memory"></a>3.2 Fragments of Memory

**Category:** Shared-memory / knowledge relay  
**Ideal modes:** Solo study mode, team co-op, live party challenge  
**Main skill:** Observation, memory, detail retrieval, pressure management  
**Documentation:** Core rules are documented; the exact question bank is episode-specific.

### Objective

Observe a detailed scene and collectively answer a chain of ten questions about it. One incorrect answer causes the shared challenge to fail.

### Setup

- Players are shown a prepared scene (the broadcast uses a hospital scene).
- They are given an observation period to memorise people, objects, positions, labels, and details.
- During the question phase, only one player at a time enters the answering area.
- The next player takes over when the active player passes or is removed from the answer sequence.

### Turn flow

1. Everyone studies the scene. Players should memorise both obvious and incidental details.
2. The first answering player receives a question.
3. The player chooses to **answer** or **pass**.
4. A correct answer lets that player continue to the next question.
5. A pass ends that player's opportunity and moves the next player into the answering role; it is not a free skip that returns later.
6. One wrong answer fails the shared challenge.
7. The team succeeds only after all ten questions are answered correctly.

### Win condition and scoring

- All ten answers must be correct.
- One mistake ends the group attempt.
- In the original prize match, the successful completion added money to the season prize pool; for an app, convert this into team points or a completion reward.

### Example

The scene shows a nurse holding a blue folder, a clock reading 10:20, and three chairs beside a bed. Questions can test the folder colour, clock time, number of chairs, or an object partly hidden in the background.

### App implementation notes

- Use original illustrated scenes or licensed artwork.
- Each puzzle should have a structured fact sheet: object, attribute, position, count, relation, and scene region.
- Randomise question order but ensure each question has a single unambiguous answer.
- Offer difficulty levels through scene density and observation time.
- In multiplayer, don't show the same private scene to players at different resolutions or with different crop positions.
- A good solo mode is “study for 30 seconds, then answer 10 questions with no replay.”

**Sources:** [Season 1 game breakdown](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Day_2_Prize_Match_Fragments_of_Memory).

---

## <a id="s1-03-secret-number"></a>3.3 Secret Number

**Category:** Social deduction / information trading  
**Ideal modes:** 4–10 player multiplayer, AI-filled rooms, solo deduction tutorial  
**Main skill:** Bayesian reasoning, negotiation, information value, secrecy  
**Documentation:** Broad mechanics are documented; the exact scoring formula and complete clue catalogue are not consistently available in public summaries.

### Objective

Every player has a hidden number from 1 to 100. Players collect clues about the numbers, then make accurate predictions about everyone's numbers while trying to keep their own number from being discovered.

### Setup

- Each player receives one secret integer from 1 to 100.
- The number is visible only to its owner and the game system.
- Players can use tickets/actions to enter another player's private room and obtain information about a relationship or combination involving their number and another player's number.
- The information is partial: it narrows possibilities rather than simply revealing the answer.

### Turn flow

1. Players receive their secret numbers privately.
2. On a turn, a player spends a ticket/action to access a permitted private information exchange.
3. The game returns a clue about a number relationship or combination.
4. Players compare clues from different rooms and build a set of candidate values.
5. Players may discuss, trade, bluff, or misdirect, depending on the room's social rules.
6. At the scoring stage, players submit guesses for all players' numbers, including their own, under the game's submission rules.

### Win condition and scoring

- Points reward correctly identifying players' numbers.
- Keeping your own number secret also matters.
- The broadcast summary does not provide a reliable complete scoring formula. Do not assume that “most correct guesses wins” is the only factor; secrecy is explicitly part of scoring.

### Example

A clue may imply that Player A's number is 12 more than Player B's. Another clue may place Player B between 30 and 40. Those two clues narrow A to 42–52. A third clue can reduce the range further. Players must decide whether to share that information honestly or use it to manipulate another player's guess.

### App implementation notes

- Represent each clue as a constraint, e.g. `A + B = 91`, `A > B`, `A is even`, or `A - B ∈ {3, 5, 7}`.
- Use a constraint engine to generate clue sets with a known solution and a controlled number of possible candidates.
- The server must privately store each player's number and clue history.
- Add a “clue value” system: stronger clues should cost more actions/tickets.
- Publish the scoring formula before a match begins. This is essential because players cannot strategise around a hidden or ambiguous scoring rule.

**Sources:** [Season 1 game breakdown](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Day_3_Main_Match_Secret_Number).

---

## <a id="s1-04-word-tower"></a>3.4 Word Tower

**Category:** Cooperative word construction  
**Ideal modes:** Solo word challenge, co-op, team-vs-team  
**Main skill:** Vocabulary, anagramming, planning, resource use  
**Documentation:** Core objective is documented; the exact letter set and dictionary policy are not public as a reusable rulebook.

### Objective

Given a category and a collection of wooden letter blocks, form the required number of valid words while using every block.

### Setup

- The game supplies a category, such as animals, food, professions, or places.
- A tower or pool of letter blocks is provided.
- The group must produce as many valid English words as there are players.
- All letter blocks must be used across the final set of words.

### Turn flow / solving process

1. Read the category and count the available letters.
2. Players propose words that fit the category.
3. Allocate letters to words while tracking each letter's available count.
4. Avoid committing a scarce letter to a word if it prevents the remaining letters from forming enough valid words.
5. Submit the full set of words together.
6. The validator checks spelling, category membership, and exact use of the blocks.

### Win condition

The group succeeds when it constructs the required number of acceptable words and uses all blocks exactly. An unused block or an invalid word means the solution is incomplete.

### Example

If the category is “animals” and the block pool can be rearranged into `CAT`, `DOG`, and `HEN`, those words are useful only if every letter block is consumed and no letter is used more times than it exists in the pool.

### App implementation notes

- Pick a language and dictionary standard explicitly (e.g. English word list + category tags).
- Decide whether plural forms, proper nouns, abbreviations, and regional spellings are accepted.
- Use a server-side dictionary validator to prevent client manipulation.
- For multiplayer, allow a shared board with proposals or private team rooms.
- Add difficulty through letter scarcity, longer words, narrower categories, and decoy letters.

**Sources:** [Season 1 game breakdown](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Day_3_Prize_Match_Word_Tower).

---

## <a id="s1-05-laying-grass"></a>3.5 Laying Grass

**Category:** Territorial polyomino strategy  
**Ideal modes:** Multiplayer, AI opponent, turn-based asynchronous matches  
**Main skill:** Spatial planning, area control, blocking, tactical timing  
**Documentation:** Board size, placement restrictions, and broad scoring are documented; some special-square effects need to be specified in an app rulebook.

### Objective

Build the largest possible complete square inside your territory on a 30×30 grid. Players claim space by placing polyomino “grass” tiles while avoiding contact with opponents' territory.

### Setup

- A 30×30 grid is used.
- Each player has a starting territory or placement area.
- Players receive a set/sequence of polyomino tiles (connected shapes made from unit squares).
- Special key squares on the board can grant tactical effects.

### Turn flow

1. Choose a grass/polyomino tile from the available options.
2. Place it so that it touches at least one of your existing tiles.
3. The new tile must not touch another player's territory.
4. If a tile encloses or activates a special square, apply that square's effect. Reported effects include actions such as stealing from or blocking another player.
5. Continue until the game ends under the match's turn/placement limit.
6. Calculate each player's largest fully completed square of owned cells.

### Scoring

The largest complete square determines the Piece adjustment:

| Largest complete square | Piece result |
|---|---:|
| 5×5 | 0 (baseline) |
| 6×6 | +1 |
| 7×7 | +2 |
| 4×4 | −1 |
| 3×3 | −2 |

The published summary describes the pattern as one Piece gained or lost for each square-size step above or below 5×5. For an app, state whether a square must be fully owned and whether it may contain holes; the validator should enforce one unambiguous interpretation.

### Example

A player can place a long L-shaped tile to extend a boundary, but doing so may leave a gap that prevents a 6×6 square from being completed. A smaller-looking move that preserves a compact interior can be strategically stronger.

### App implementation notes

- Store polyominoes as normalised cell-coordinate arrays and rotate/flip them into legal placements.
- Use collision and adjacency checks on the server.
- A 30×30 board is a good fit for zoomable grid UI; provide minimap and territory outlines.
- This game is excellent for turn-based rooms and AI search using territory heuristics.
- Keep special powers modest and deterministic; they should create strategy, not make the board impossible to reason about.

**Sources:** [Season 1 game breakdown](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Day_5_Main_Match_Laying_Grass).

---

## <a id="s1-06-equation-high-low"></a>3.6 Equation High-Low

**Category:** Arithmetic construction + poker-style betting  
**Ideal modes:** Solo arithmetic drills, AI table, multiplayer betting game  
**Main skill:** Mental maths, risk estimation, probability, bluffing  
**Documentation:** Core deck, target values, and betting logic are documented; implement exact card distribution from the episode if strict replication is required.

### Objective

Construct an equation using number and operator cards, then bet whether your result will be closest to **20 (high)** or **1 (low)**.

### Setup

- Number cards run from 0 to 9.
- Each number appears in four quality colours/ranks: gold, silver, bronze, and black/dirt. The colour is a tie-break rank, from highest to lowest.
- Operator cards include addition, subtraction, division, multiplication, and square root. Players receive a basic set of operators; additional operators are included in the game.
- In the broadcast, Pieces are converted to betting chips before play.

### Turn flow

1. Players receive their number/operator cards.
2. Players make poker-style bets on whether they will compete for the result closest to 20 or closest to 1.
3. Once betting is settled, players construct an equation from their available cards.
4. Calculate the equation using the agreed mathematical rules.
5. Compare the result against the two target values.
6. Award the pot to the high-side winner and/or low-side winner.

### Scoring and tie-breaks

- If all players choose the same target side, the player whose equation is closest to that target wins the pot.
- If players split between high and low, the closest to 20 and closest to 1 split the pot.
- A tie near 20 is resolved using the highest number card; a tie near 1 uses the lowest number card.
- If still tied, the colour/rank of the relevant number card determines the winner.
- In the broadcast, players could be eliminated after losing all their chips.

### Example

Suppose one player forms an equation evaluating to 19. Another forms 21. If both are competing for 20, the first player is closer and wins that side. If a separate player is closest to 1, that player can win the low-side portion of the pot.

### App implementation notes

- Never evaluate user-supplied equation strings with unsafe code evaluation. Parse expressions into a restricted abstract syntax tree.
- Define operator precedence, division precision, square-root validity, and whether fractional values are permitted.
- Use a shared deterministic deck seed for multiplayer.
- A strong AI should evaluate legal equation possibilities, estimate opponents' likely targets, and manage chip risk.
- Provide a practice mode that shows all legal equations after the round.

**Sources:** [Season 1 game breakdown](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Day_6_Main_Match_Equation_High-Low) · [Episode transcript](https://www.springfieldspringfield.co.uk/view_episode_scripts.php?episode=s01e10&tv-show=the-devils-plan-2023).

---

## <a id="s1-07-four-player-three-in-a-row"></a>3.7 Four Player Three in a Row

**Category:** Hidden-role / imperfect-information tic-tac-toe variant  
**Ideal modes:** 4-player multiplayer, AI opponents, team puzzle  
**Main skill:** Pattern recognition, hidden-role deduction, coordination  
**Documentation:** The objective and hidden-role twist are documented; the production's full colour assignment and board protocol are not publicly specified.

### Objective

Three known players must prevent an unknown fourth participant from winning a three-in-a-row board game. The three informed players receive information about the starting/colour assignment that the unknown player does not have.

### Setup

- Four participants are involved in each round.
- Three are cooperating and know the hidden assignment procedure or starting information.
- One is the unknown player / impostor.
- Each participant plays a three-in-a-row game, but the information available to the players is asymmetric.

### Turn flow (safe reconstruction)

1. The system privately selects the unknown participant and generates a valid assignment of colours/starting positions.
2. The three informed players receive the information needed to identify the hidden role or coordinate their play.
3. The unknown player sees only the public board and their permitted information.
4. Players place marks according to the defined turn order.
5. The informed players must coordinate without giving the hidden player an easy winning line.
6. The round ends when someone completes a line or when no legal move remains.

### Win condition

The informed team succeeds if the unknown fourth player is prevented from winning. In the show, the players' interpretation of who was the unknown participant affected the result; this is why the game is more than a standard tic-tac-toe clone.

### What is not fully public

The exact board size/mark count, colour assignment algorithm, private briefing, and all tie conditions are not consistently described in public summaries. The game should therefore be treated as a **design reference**, not an exact production-ready ruleset.

### App implementation notes

- Make the information asymmetry visible and explicit in the tutorial.
- Use hidden roles and separate player views on the server.
- Avoid revealing role information in network payloads sent to the wrong client.
- A good variant is “three agents know one hidden fact; one player must infer it,” using a simple 3-in-a-row board as the action layer.

**Sources:** [Season 1 game breakdown](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Day_6_Prize_Match_Four_Player_Three_in_a_Row).

---

## <a id="s1-08-nine-mens-morris"></a>3.8 Nine Men's Morris

**Category:** Classic abstract strategy board game  
**Ideal modes:** Solo, AI, 1v1, ranked tournaments  
**Main skill:** Planning, blocking, tactical combinations, endgame calculation  
**Documentation:** Classic rules are well established; small tournament variants should be stated in the app.

### Objective

Form “mills” — three of your pieces in a straight connected line — to remove opposing pieces. Win by reducing the opponent to fewer than three pieces or leaving them with no legal move.

### Setup

- Two players.
- Each player has nine pieces, usually black and white.
- The board contains 24 playable points connected by lines.

### Turn flow

The game has three phases:

**Phase 1 — Placement**

1. Players alternate placing one piece on an empty point.
2. If a placement forms a mill (three pieces in one connected line), the player removes one opposing piece.
3. A piece in an opponent's mill is normally protected unless all their pieces are in mills.

**Phase 2 — Movement**

1. Once all 18 pieces have been placed, players alternate moving one piece along a board line to an adjacent empty point.
2. Forming a mill removes one opposing piece.
3. Players must make legal moves; a piece cannot jump unless the endgame flying rule applies.

**Phase 3 — Flying**

1. When a player is reduced to three pieces, that player may move a piece to any empty point rather than only an adjacent point.
2. This comeback rule continues until the game ends.

### Win condition

You win if the opponent is reduced to two pieces, or cannot make a legal move. A draw rule (repetition/turn limit) should be added by the app to prevent endless matches.

### Example

If you place your third piece on a line of three, you have formed a mill. Remove one opponent piece that is not protected in a mill if possible. Your next goal is to form another mill or block the opponent from doing so.

### App implementation notes

- This is an excellent first 1v1 game because the state space is manageable and move validation is deterministic.
- Implement a legal-move generator, mill detector, removable-piece selector, repetition counter, and AI search (minimax/alpha-beta).
- Show legal destinations and explain why a removal is or is not allowed.

**Sources:** [Dice Devil's Nine Men's Morris guide](https://quoridorgame.com/en/) · [Season 1 final format](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Final_Match).

---

## <a id="s1-09-hexagon"></a>3.9 Hexagon

**Category:** Visual memory + mental arithmetic  
**Ideal modes:** Solo, friend race, 2–4 player buzz competition  
**Main skill:** Short-term memory, mental addition, spatial indexing  
**Documentation:** Fan reconstructions provide an explicit playable version; the precise broadcast timing is not fully uniform across retellings.

### Objective

Memorise a board of 19 numbered hexagons. After the numbers are hidden and replaced by letters, identify a straight line of three neighbouring hexagons whose original values add to a target number.

### Setup

- A honeycomb board has 19 cells in rows of 3, 4, 5, 4, and 3.
- Each cell initially displays a number from 1 to 9.
- Each cell also has a fixed letter label, A to S.
- Players receive a short memorisation period (fan implementations use approximately 30–60 seconds).

### Turn flow

1. Study the numbers and memorise which letter corresponds to each value.
2. The board flips to show letters only.
3. A target sum is displayed.
4. Identify three neighbouring cells in a straight line, across or diagonally, that sum to the target.
5. Submit the three letters.
6. A correct answer earns a point; an incorrect or repeated answer loses a point in the fan reconstruction.
7. Continue until no valid unused answer remains or the round timer expires.

### Scoring

- Correct line: +1.
- Incorrect line: −1.
- Repeating an already submitted line: treated as incorrect.
- In multiplayer, award the point to the first valid answer and use a fixed response/buzz window.

### Example

If A=2, B=5, and C=7, then a straight neighbouring line A–B–C sums to 14. It is valid only if those three cells are aligned and connected in one straight direction.

### App implementation notes

- Generate valid 19-cell boards and precompute every straight three-cell line.
- Randomise labels but keep the board seed fixed for all players in a room.
- Use difficulty controls: memorisation time, target count, duplicate penalties, and number range.
- Include a training view that reveals one tile at a time, then a strict challenge view.

**Sources:** [Hexagon fan implementation and rules](https://www.puzzlthink.com/en/games#hexagon) · [Independent Hexagon recreation](https://www.heeyeonlee.com/playground/hexagon) · [Season 1 final format](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Final_Match).

---

# 4. Season 2 — Death Room (2025)

## <a id="s2-01-remove-one"></a>4.1 Remove One

**Category:** Simultaneous sealed-bid number game  
**Ideal modes:** 4–8 players, AI-filled rooms, fast ranked rounds  
**Main skill:** Game theory, opponent modelling, probability, bluffing  
**Documentation:** Detailed broadcast rules are available.

### Objective

Each round, choose one number from two revealed options. The lowest number that is selected by exactly one player wins the round. The central challenge is predicting what other players will choose.

### Setup

- Each player has cards numbered 1 through 8.
- Each player secretly selects two cards and reveals those two options simultaneously.
- Each player then secretly chooses one of the two revealed cards to submit.
- A played card is discarded. The other revealed-but-unplayed card cannot be used in the following round.
- Players receive fresh decks after every six rounds.

### Round flow

1. Everyone selects two available numbers privately.
2. All pairs are revealed simultaneously.
3. Each player secretly marks one of their two revealed numbers as their actual play.
4. The chosen numbers are revealed together.
5. Ignore every number chosen by more than one player: duplicates are cancelled.
6. Among the remaining numbers chosen exactly once, the smallest wins.
7. The winner scores points equal to the number played and receives one Victory Token.
8. Repeat for 18 rounds.

### Example

| Player | Submitted | Outcome |
|---|---:|---|
| A | 1 | Cancelled: another player also chose 1 |
| B | 1 | Cancelled: duplicate |
| C | 2 | Wins: lowest unique number |
| D | 4 | Does not win |

Player C scores 2 points and receives a Victory Token.

### Overall scoring / elimination

- After each three-round cycle (before the final six rounds), the player with the highest point total is exempt from elimination and may return to the prison area.
- If tied, Victory Tokens are used as a tie-break; if still tied, the player who won a round more recently is favoured.
- After 18 rounds, among the final three players, the highest scorer earns a Piece and the lowest scorer is eliminated.

### App implementation notes

- This is one of the strongest multiplayer MVP candidates: the rules are small, but player psychology creates depth.
- Use simultaneous commitments. Never reveal selected numbers before every player has locked in.
- Store each player's available hand and enforce the “shown but not played” restriction on the next turn.
- AI should model opponent tendencies (safe low, duplicate-seeking, high-score farming, mixed strategy), not simply choose random numbers.
- Add a post-round explanation showing which numbers were cancelled and why the winning number was eligible.

**Sources:** [Detailed Remove One recap](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Day_1_Prison_Match_Remove_One) · [Additional episode analysis](https://note.com/tetra76/n/n881f27dbc49a).

---

## <a id="s2-02-time-auction"></a>4.2 Time Auction

**Category:** Time-bank auction / resource management  
**Ideal modes:** 2–6 players, AI opponents, live private rooms  
**Main skill:** Risk management, timing, opponent reading, resource budgeting  
**Documentation:** Broadcast duration and auction mechanics are well documented.

### Objective

Win the most auction rounds by being the last player holding the bid button, while spending from a limited personal time bank. Time spent by losing bidders is also consumed.

### Setup

- The broadcast used six players.
- Each player receives a 10-minute time bank.
- There are 19 auctions.
- Each auction awards one Victory Token.
- Players do not see the exact remaining time of opponents during the auction.

### Round flow

1. Players place their hands on concealed bid buttons.
2. A five-second opt-out countdown begins. A player who releases during this window skips the auction without spending time.
3. After the countdown, each player's time bank drains while they continue holding the button.
4. Each player may release whenever they choose.
5. The last player still holding the button wins the auction and receives one Victory Token.
6. Every player who held after the countdown pays the time spent, including players who lost.
7. Repeat for all 19 auctions.

### Win condition

- The player with the most Victory Tokens receives a Piece.
- The player with the fewest tokens is eliminated.
- A tie is broken by remaining time: more time is favourable for the top position; the exact broadcast tie resolution is described as time remaining.

### Example

Player A holds for 18 seconds and releases. Player B holds for 22 seconds and releases. Player C holds for 25 seconds and wins. All three have spent the time they held; only C receives the token.

### App implementation notes

- Use server-authoritative timestamps. Client-side timers are not trustworthy for ranked play.
- The server should record each player's press and release time and compute the winner from server time.
- Hide opponents' remaining bank and live hold state if reproducing the information-asymmetry design.
- Provide a training mode with visible banks, then a competitive mode with hidden banks.
- Keep the clock accessible and show clear low-time warnings.

**Sources:** [Season 2 game breakdown](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Day_2_Prison_Match_Time_Auction) · [Fan rule reference](https://www.puzzlthink.com/en/games#time-auction) · [Dice Devil archive](https://quoridorgame.com/en/season/3/).

---

## <a id="s2-03-treasure-island"></a>4.3 Treasure Island

**Category:** Auction + route planning + hidden-object search  
**Ideal modes:** Multiplayer strategy, AI opponents, asynchronous turns  
**Main skill:** Spatial planning, bidding, risk/reward, information gathering  
**Documentation:** Board concept and scoring pressure are documented; the complete arrow, clue, and auction schedule is not fully available in public summaries.

### Objective

Explore an 81-square island board, unlock clue boxes, score points, and locate a hidden treasure. Finding the treasure gives a major reward: the finder can take four Pieces from another player.

### Setup

- The board has 81 squares.
- Terrain obstacles include fences, water, and walls.
- Ten clue boxes are distributed across the island.
- Players acquire directional-arrow tokens through auctions.
- Red dots/markers indicate where directional arrows can be connected to unlock clues.

### Turn flow (documented high-level version)

1. Players compete in auctions for directional arrows.
2. Use acquired arrows to connect the marked red points and open access to clue boxes.
3. Explore around terrain obstacles and decide which clue route to pursue.
4. Open a clue box and receive its information/points.
5. Use clue information to narrow down the location of the hidden treasure.
6. Continue until the treasure is found or the match ends.

### Scoring and penalties

- Clue boxes provide points.
- Players finishing with 20 points or fewer face Piece penalties.
- The player who finds the treasure may steal four Pieces from a chosen opponent.
- The public summary does not provide every threshold, all auction values, or the complete clue-solving method. A production-quality app version must define those before release.

### Example

A player wins a bid for a north-pointing arrow and uses it to connect two marked nodes, opening a nearby clue. That clue may reveal that the treasure is not in the water region. The player must decide whether to spend more resources on a nearby clue or save currency for a later auction.

### App implementation notes

- This game is a strong candidate for a turn-based strategy map.
- Represent the board as a graph with tile type, blocked edges, clue nodes, and hidden objective coordinates.
- Use auctions for scarce movement/information tools.
- Build a clue-generation system that guarantees solvability and avoids contradictory clues.
- Because the exact broadcast rule sheet is incomplete, give your app version a clearly stated original rulebook and balanced scoring model.

**Sources:** [Season 2 game breakdown](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Day_4_Main_Match_Treasure_Island).

---

## <a id="s2-04-wall-go"></a>4.4 Wall Go

**Category:** Territory-control abstract strategy  
**Ideal modes:** 1v1, 3-player, AI, ranked ladder  
**Main skill:** Territory optimisation, blocking, tactical movement, foresight  
**Documentation:** Broad broadcast rules and a playable fan reconstruction are available.

### Objective

Move your pieces and build walls on a 7×7 board to enclose the largest territory containing your pieces. The game ends when all players' territory is sealed off.

### Setup

- A 7×7 board is used.
- In the three-player round, each player has two pieces.
- In the one-on-one round, each player has four pieces.
- Walls are placed along the edges between cells; they divide the board into regions.

### Turn flow

1. Choose one of your pieces.
2. Move it 0–2 squares orthogonally (up, down, left, or right). A two-square movement may turn a corner in the fan reconstruction; staying still is also permitted in that version.
3. Build one wall on an available side of the piece.
4. In the three-player variant, each player may use a one-time wall-demolition action next to their piece.
5. Continue until all players' spaces are separated/fully enclosed.

### Win condition

- Count the cells in all regions containing your pieces.
- The player with the largest total territory wins the round.
- A tie can be a shared win in the playable reconstruction.
- In the broadcast prison match, the first winner was safe; the remaining two players played a rematch to decide who was eliminated.

### Example

A move that claims one extra cell may be bad if it opens a corridor for the opponent. A wall can be more valuable than moving closer to the centre because it may permanently divide a large area.

### App implementation notes

- Build the board as a 7×7 cell grid plus an edge-wall graph.
- Each move should be validated atomically: movement first, then wall placement.
- Territory counting can be done with flood-fill on the graph after the final wall is placed.
- For AI, evaluate reachable area, chokepoints, wall placement, and whether a piece is about to be isolated.
- Provide undo only in practice mode; ranked matches should be immutable after a move is committed.

**Sources:** [Season 2 game breakdown](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Day_5_Prison_Match_Wall_Go) · [Playable fan rule reference](https://www.puzzlthink.com/en/games#wallgo) · [Dice Devil game archive](https://quoridorgame.com/en/).

---

## <a id="s2-05-doubt-and-bet"></a>4.5 Doubt and Bet

**Category:** Bluffing / hidden-card bidding  
**Ideal modes:** Multiplayer table, AI opponents, private rooms  
**Main skill:** Probability, bluffing, opponent reading, risk management  
**Documentation:** Main mechanics are documented; some timing and betting edge cases need a written app rulebook.

### Objective

Players estimate how many cards of a chosen colour exist across everyone’s active card slots. A player can raise a previous prediction or challenge it. The challenge is settled by revealing the cards.

### Setup

- Each player starts with five hidden colour cards.
- Colours include red, yellow, green, blue, purple, and rainbow.
- A rainbow card counts as one card of every colour.
- Players can wager Pieces or slot chips. A slot chip sacrifices one of the player's card slots.

### Turn flow

1. A player names a colour and a quantity as a prediction (for example, “there are at least seven blue cards”).
2. The next player must either raise the quantity, change the prediction in accordance with the game's bidding rules, or challenge/doubt the previous claim.
3. If a player challenges, a poker-like betting exchange can follow: call, raise, or fold.
4. If a player folds, the other player takes the pot.
5. If the challenge reaches a reveal, all relevant cards are counted.
6. If the prediction was false, the challenger wins the pot. If it was correct, the bettor wins the pot.

### Scoring / elimination

- Wagers are paid using Pieces or slot chips.
- Slot chips reduce a player's available card slots and therefore weaken their future information position.
- The match continues until the required survivor count is reached; the broadcast summary reports periodic Piece penalties in later rounds and a final three-player stage.

### Example

A player claims there are at least six red cards across all slots. Another player believes the total is lower and challenges. Everyone reveals; if the true red count is five, the challenger wins. If there are six or more, the original bettor wins.

### App implementation notes

- Keep every hand hidden from opponents until the challenge resolves.
- The server should compute card totals, including rainbow wild-card treatment.
- Use an event log for every raise, call, fold, and slot-chip sacrifice.
- AI can estimate counts from known cards and cards removed from play; its risk appetite should vary by personality.
- Since the broadcast rules involve poker-like side actions, define exact turn order, minimum raise, pot contribution, and what happens when a player cannot cover a bet.

**Sources:** [Season 2 game breakdown](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Day_6_Main_Match_Doubt_and_Bet).

---

## <a id="s2-06-equation-pyramid"></a>4.6 Equation Pyramid

**Category:** Arithmetic optimisation puzzle  
**Ideal modes:** Solo, 1v1 race, AI arithmetic opponent  
**Main skill:** Mental maths, expression construction, optimisation  
**Documentation:** Goal and selection rule are documented; the exact operator set, pyramid geometry, and full scoring table are not consistently available.

### Objective

Select three numbers from ten numbered squares and combine them with arithmetic operations to reach a target value. Score depends on how accurately and efficiently the target is reached.

### Setup

- A board presents ten numbered choices.
- A target value is announced.
- Players must select three of the ten numbers.
- Arithmetic operations are used to combine the selected values.

### Turn flow

1. Read the target number and available number tiles.
2. Choose three distinct tiles unless the chosen app variant explicitly allows reuse.
3. Construct an expression using permitted operators.
4. Submit before the timer expires.
5. The game evaluates the expression and awards points based on target accuracy/efficiency.
6. Repeat across the required puzzle rounds.

### Scoring

The public description says players score according to how accurately and efficiently they reach the target, but does not provide a reliable full formula. An app should not invent an unexplained “closest wins” rule and label it as the show's exact rule.

### Example

If the target is 24 and the player selects 3, 5, and 8, a legal expression might be `(8 − 5) × 3 = 9`, which is not correct; the player must search other combinations/operators or accept a partial score under the app's declared scoring model.

### App implementation notes

- Use an expression parser and exact rational arithmetic where possible.
- State whether order of operations is standard and whether parentheses are allowed.
- Generate target sets where at least one exact solution exists, unless the level is intentionally an approximation challenge.
- Add a solution explainer after each round.
- This can become a great daily puzzle because number sets and targets can be procedurally generated.

**Sources:** [Season 2 game breakdown](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Day_6_Prison_Match_Equation_Pyramid).

---

## <a id="s2-07-big-or-small"></a>4.7 Big or Small

**Category:** Card comparison / prediction betting  
**Ideal modes:** Solo, 1v1, AI betting opponent  
**Main skill:** Probability, risk management, card counting, opponent modelling  
**Documentation:** Broad final-game mechanic is documented; full deck composition and betting schedule should be treated as incomplete unless checked directly against the episode.

### Objective

Predict whether a player's hidden card is higher or lower than a visible dealer card, then wager chips on that prediction.

### Setup

- A dealer reveals a face-up reference card (the finale summary describes values 1–10).
- The active player draws a face-down card from their own deck.
- The opposing player acts as bettor and must predict whether the hidden card is bigger or smaller than the dealer card.
- Players use chips to wager.

### Turn flow

1. Reveal the dealer card.
2. The active player draws one hidden card.
3. The opponent chooses “Big” or “Small” and places a chip wager.
4. Reveal the active player's card.
5. Settle the wager based on whether the hidden card is above or below the dealer's card.
6. Rotate roles and repeat according to the match schedule.

### Important rule to specify

Public summaries differ in how much detail they give about equality. The app must explicitly decide what happens when the hidden card equals the dealer card (for example: push/refund, or a third “same” outcome). Do not leave this ambiguous in competitive play.

### App implementation notes

- Keep the dealer/hidden-card deck deterministic on the server.
- Use a visible discard history if the intended strategy involves card counting.
- AI should track remaining card frequencies and adjust bet size based on confidence.
- Offer a non-betting training mode before adding chips and elimination pressure.

**Sources:** [Season 2 final-game summary](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Final_Match).

---

## <a id="s2-08-bagh-chal"></a>4.8 Bagh-Chal

**Category:** Asymmetric abstract strategy board game  
**Ideal modes:** Solo vs AI, 1v1, online ranked play  
**Main skill:** Tactical calculation, trapping, sacrifice, long-range planning  
**Documentation:** Traditional game rules are well known; the show's final used parallel role-based matches.

### Objective

One player controls four tigers; the other controls twenty goats. Tigers try to capture five goats. Goats try to immobilise all tigers so none can make a legal move.

### Setup

- A traditional Bagh-Chal board has 25 intersection points arranged in a 5×5 pattern, connected by legal movement lines.
- One player controls four tigers, initially placed on the board.
- The other controls twenty goats, which enter the board gradually.

### Turn flow

**Goat phase**

1. Goats are placed one at a time on empty points.
2. Tigers may move between connected adjacent points.
3. Once all goats have been placed, goats move one step along a legal connection to an empty point.

**Tiger phase**

1. A tiger moves one step along a legal connection to an empty point; or
2. A tiger jumps over an adjacent goat to an empty connected point immediately beyond it, capturing that goat.
3. A capture is legal only where the board geometry permits the jump.

### Win condition

- Tigers win after capturing five goats.
- Goats win by blocking all four tigers so none has a legal move.
- The app must decide whether a repetition/draw limit applies to prevent indefinite play.

### Broadcast structure

The Season 2 final had the finalists play in both roles: one match as goats and another as tigers, so each player had to demonstrate skill on both sides.

### App implementation notes

- This is ideal for AI because the rules are deterministic and the board is small.
- Use minimax/alpha-beta or Monte Carlo tree search; evaluate tiger mobility, goat density, capture threats, and escape routes.
- Provide separate tutorials for the goat placement phase and goat movement phase.
- AI difficulty can be based on search depth and evaluation quality, but do not intentionally make illegal moves.

**Sources:** [Season 2 final-game summary](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Final_Match) · [Dice Devil playable Bagh-Chal reference](https://quoridorgame.com/en/).

---

## <a id="s2-09-question-and-truth"></a>4.9 Question and Truth

**Category:** Deduction / truthful questioning / information auction  
**Ideal modes:** 1v1, AI opponent, asynchronous challenge  
**Main skill:** Logical deduction, question selection, information economics, memory  
**Documentation:** Main objective and token-bidding concept are documented; some question-list details need episode-level verification.

### Objective

Each player secretly arranges eight cards. The opponent must discover the exact full sequence by spending tokens either to ask a truthful question or to attempt a complete guess. The player who spends more gets the right to act.

### Setup

- Two players.
- Each receives a card deck and ten tokens.
- Each player secretly arranges eight cards in a private order.
- The opponent cannot lie when answering permitted questions.
- Exact card ranks/suits and the complete question catalogue should be copied from a verified in-game rule sheet before strict reproduction.

### Turn flow

1. Both players create their hidden eight-card sequence.
2. Players secretly bid tokens for the right to act.
3. The higher bidder chooses either to ask a question or to attempt the opponent's complete sequence.
4. If asking a question, the opponent must answer truthfully.
5. If attempting a full guess, the entire eight-card order must be correct.
6. A wrong guess does not win the game; play continues under the token-bidding rules.
7. The process repeats until one player correctly identifies the full arrangement.

### Information rules

- Opponents do not see the exact number of tokens remaining.
- The broadcast publicly announced when a player reached five tokens or fewer, and when they later rose above that threshold.
- More tokens create more opportunities to ask questions or make guesses, so spending is itself a strategic decision.

### Example

If the hidden sequence is `A–C–B–D–E–F–H–G`, a question such as “Is the third card a B?” may reveal one position without ending the game. A full-sequence guess risks spending tokens for a high-reward attempt.

### App implementation notes

- Create a finite question grammar (position, relative order, suit count, adjacency, card rank, etc.) so every question is objectively answerable.
- Use the server to store hidden sequences and token counts.
- Provide a deduction notebook where players can record facts without exposing notes to the opponent.
- AI should choose questions based on expected information gain per token.
- Publish bidding tie behaviour and the result of a failed full guess. These fine details matter.

**Sources:** [Season 2 final-game summary](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Final_Match).

---

# 5. Season 3 — Dead Again (2026)

> Season 3 began streaming on 10 November 2026. The selected list below contains 20 game entries; the two counting games are mini-games within the larger *Either Or* match. The Season 3 online archive is an unofficial fan-maintained index and explicitly notes that some game rules are still being worked out.

## <a id="s3-01-count-the-cubes"></a>5.1 Count the Cubes

**Category:** 3D visual counting  
**Ideal modes:** Solo, timed leaderboard, multiplayer race  
**Main skill:** Spatial visualisation, mental rotation, hidden-cube estimation  
**Documentation:** Core broadcast objective is documented; board-generation details are not fully public.

### Objective

Count every individual unit cube in a 3D arrangement and submit the total as quickly and accurately as possible.

### Setup

- The game displays a 3D structure assembled from unit cubes.
- Some cubes may be partially hidden behind or beneath other cubes.
- Players need to count the entire structure, not merely the cubes visible from one camera angle.

### Turn flow

1. Study the 3D arrangement.
2. Mentally divide the structure into rows, layers, columns, or smaller blocks.
3. Account for hidden cubes that support visible cubes.
4. Enter the total on the answer keypad.
5. A wrong answer may trigger a lockout penalty in a timed implementation; one fan recreation uses a 20-second lockout.
6. In the broadcast mini-game, speed of correct answers influenced rankings/tie-breaks in the larger match.

### Example

A stack appears to contain 12 visible cubes, but a second layer is partly hidden behind the front row. Count by layer rather than counting only visible faces. If layer one has 8 cubes and layer two has 5, the total is 13 even if some of the second layer is obscured.

### App implementation notes

- Generate voxel structures from a 3D occupancy grid.
- Precompute the exact cube count and render from a camera angle that makes the task challenging but solvable.
- Use silhouettes, shadows, and depth cues consistently.
- Difficulty controls: number of cubes, occlusion, irregular shapes, and camera angle.
- Offer an optional rotate-the-model training mode and a locked-view ranked mode.

**Sources:** [Season 3 game breakdown — Either Or](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Day_1_Main_Match_Either_Or) · [Dice Devil Season 3 archive](https://quoridorgame.com/en/season/3/).

---

## <a id="s3-02-count-the-rectangles"></a>5.2 Count the Rectangles

**Category:** Grid enumeration / arithmetic constraint puzzle  
**Ideal modes:** Solo, team co-op, race, ranked timed challenge  
**Main skill:** Exhaustive search, pattern recognition, arithmetic, attention to detail  
**Documentation:** Broadcast objective is documented; exact edge-case handling should be specified by your own implementation.

### Objective

Given a grid containing numbers and empty cells plus a target value, count the rectangular regions whose included numbers sum to the target.

### Setup

- The board is a rectangular grid.
- Some cells contain numbers; others may be blank.
- A target sum is announced.
- Rectangles can be a single cell or a larger axis-aligned region formed by grid boundaries.

### Turn flow

1. Read the target value.
2. Enumerate possible top-left and bottom-right corners.
3. For each candidate rectangle, sum the numbers inside it according to the game's blank-cell rule.
4. Count each rectangle that matches the target exactly.
5. Submit the total number of qualifying rectangles.
6. In the broadcast, players could select solo play or a team-of-three format; points and later choices depended on the selected match structure.

### Important validation decisions

Before creating levels, define:

- Are blank cells worth zero? (A natural and common implementation choice.)
- Can a rectangle contain only blank cells and still count when the target is zero?
- Are rectangles required to be contiguous axis-aligned grid regions? (They should be, for a clean digital implementation.)
- Does “rectangle” include 1×1 cells? (The broadcast summary explicitly includes single-cell rectangles.)
- Is the target exact equality, or does a particular level ask for a threshold such as “at least N”? Do not mix these two puzzle types without explaining the rule.

### Example

For the grid:

```text
1  2
3  0
```

If the target is 3 and zero is a normal numbered cell, at least three qualifying rectangles are visible: the top row (1+2), the bottom row (3+0), and the single cell containing 3. The system must still scan every possible rectangle; larger grids can contain many overlapping qualifying regions.

### App implementation notes

- Use 2D prefix sums so every rectangular sum can be computed in O(1) after O(rows×columns) preprocessing.
- Enumerate all top-left / bottom-right corner pairs; for small boards, brute force is sufficient.
- Provide an answer explanation listing each accepted rectangle so disputed answers can be resolved.
- In team mode, allow players to split the grid into regions, but ensure overlapping regions are not double-counted.

**Sources:** [Season 3 game breakdown — Either Or](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Day_1_Main_Match_Either_Or).

---

## <a id="s3-03-heavy-13"></a>5.3 Heavy 13

**Category:** Simultaneous placement / threshold-busting strategy  
**Ideal modes:** 4–7 players, AI, private multiplayer rooms  
**Main skill:** Probability, tactical timing, risk management, reading simultaneous choices  
**Documentation:** Detailed rules are available from the broadcast summary and fan rule reconstruction.

### Objective

Place weighted “rocks” onto one of three coloured stands. If your placement makes a stand reach 13 or more, you take penalty points equal to the number of other rocks already on that stand. The player with the fewest penalties after 14 rounds wins.

### Setup

Each player receives:

- Seven numbered cards: 0, 1, 2, 3, 4, 5, 6.
- Seven chips: two red, two green, two blue, and one rainbow.
- Three shared stands/scales, one for each standard colour.

### Round flow

1. Each player secretly chooses one number card and one colour chip.
2. All choices are revealed simultaneously.
3. A standard colour chip sends that player's rock to the matching stand; the number card is the rock's weight.
4. Players place rocks in priority order. A rainbow-chip player goes first and chooses which stand their rock enters; higher-number choices follow. Ties use the starting-player order.
5. A player may pass their placement to the end of the placement sequence.
6. When a rock pushes a stand's total to 13 or more, the player who caused the threshold crossing takes one penalty for every other rock already on that stand. The previous rocks are removed; the newly placed rock remains.
7. Continue through seven rounds, then players receive a fresh set of cards/chips.
8. After 14 rounds, count penalties.

### Win condition

- Fewest penalty points wins.
- The two players with the most penalties are eliminated in the broadcast format.
- First place receives the Piece reward; ties split it according to the show recap.

### Example

A stand currently totals 9 with three rocks on it. A player adds a rock of weight 4, taking the total to 13. That player takes three penalty points (one for each other rock already on that stand), and the older rocks are cleared while the new rock stays.

### App implementation notes

- This is a standout multiplayer game because every decision is simultaneous but order matters after reveal.
- Model each stand as an ordered list of rocks plus a weight total.
- Implement reveal/placement as two server phases to prevent early peeking.
- AI should estimate which stands are near 13, who is likely to target them, and whether passing changes priority.
- Add an accessible replay that animates the exact placement sequence and explains penalty attribution.

**Sources:** [Season 3 detailed game breakdown](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Day_1_Prison_Match_Heavy_13) · [Fan rule implementation](https://www.puzzlthink.com/en/games#heavy-13) · [Dice Devil playable page](https://quoridorgame.com/en/).

---

## <a id="s3-04-piece-puzzle"></a>5.4 Piece Puzzle

**Category:** Physical-piece assembly / spatial puzzle  
**Ideal modes:** Solo, timed leaderboard, head-to-head race  
**Main skill:** Spatial reasoning, mental rotation, trial-and-error planning  
**Documentation:** Broad objective and piece count are documented; the exact puzzle shape and timing are not.

### Objective

Assemble eight supplied game pieces into a target shape before the time limit expires. It was used as an elimination challenge for players entering the exile area.

### Setup

- Each participant receives eight pieces resembling the show's standard game pieces.
- A target silhouette or assembly goal is provided.
- The exact shape and allowed transformations may vary by challenge instance.

### Turn / solving process

1. Inspect the target outline and all eight pieces.
2. Identify distinctive edges, angles, and matching boundaries.
3. Rotate and, if permitted by the specific puzzle, flip pieces.
4. Place pieces so they fit the target without overlap or gaps.
5. Submit the final arrangement before the timer expires.

### Win condition

Complete the target arrangement within the allowed time. In the broadcast exile match, a player who failed to finish was eliminated permanently from the competition.

### What is not fully public

The public recap confirms eight pieces and the assembly objective, but not the exact target geometry, time limit, or whether every instance uses the same piece set. Those details must be defined for your own level pack.

### App implementation notes

- Represent each piece as a polygon or a set of unit cells.
- Precompute whether a puzzle has a valid tiling solution.
- Include snap-to-grid, rotation controls, and a silhouette overlay.
- Generate daily puzzles with one unique solution; validate them using exact-cover/backtracking search.

**Sources:** [Season 3 game breakdown](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#1st_Exile_Match_Piece_Puzzle).

---

## <a id="s3-05-mystery-stock-market"></a>5.5 Mystery Stock Market

**Category:** Hidden-rule market simulation  
**Ideal modes:** Solo against market engine, multiplayer market competition, AI opponents  
**Main skill:** Pattern discovery, statistical inference, capital allocation, risk management  
**Documentation:** Core game loop and progressive rule reveal are documented; exact stock formulas and all reward thresholds are not fully public.

### Objective

Start with virtual capital and trade ten fictional companies whose prices follow hidden rules. Discover those rules as information is progressively revealed, then finish with the strongest portfolio/cash balance.

### Setup

- Each player starts with ₩100,000 in virtual capital.
- Ten fictional stock tickers are available.
- Every company has a hidden price-movement rule.
- Additional words or hints revealing those rules appear at intervals; the broadcast summary states that more information is revealed every five rounds and all rule text is revealed by round 20.
- Each player has one use of a “Secret” action that hides one company's data for two rounds.
- Pieces can be exchanged for extra capital or early access to a portion of a stock rule.

### Turn flow

1. Review visible market prices and partial rule clues.
2. Decide which companies to buy, hold, or sell.
3. Submit trades for the round.
4. The market engine updates prices according to each company's hidden rule.
5. New rule fragments are revealed at the scheduled intervals.
6. Players can spend a special action to hide data or Pieces to buy capital/early information.
7. After the final round, calculate final wealth and apply the published bonus/penalty rules.

### Scoring

- Final virtual capital is the main performance measure.
- The show awarded additional Pieces to players above a specified threshold and gave the leader a choice affecting who stayed in the living area.
- The exact financial thresholds and full stock movement formulas are not reliably available in public summaries; a faithful replica requires extracting them from the episode.

### Example

A stock may rise by 10% whenever a certain market index is below a threshold, but fall by a fixed amount after every third round. A player who recognises the periodic pattern can buy before the rise and sell before the drop.

### App implementation notes

- This is an excellent R&D project: create a deterministic hidden-rule market simulator.
- Define rule templates (threshold, cycle, parity, relationship to another stock, event-triggered change).
- Generate the market first, then create clue fragments that progressively reveal the rule without leaking it entirely.
- Store prices and trades on the server; expose only the information a player is meant to know.
- Avoid real-money trading, deposits, or financial-advice language. Keep all assets fictional and in-game.

**Sources:** [Season 3 detailed game breakdown](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Day_2_Main_Match_Mystery_Stock_Market).

---

## <a id="s3-06-russian-roulette"></a>5.6 Russian Roulette

**Category:** Hidden-state information game / resource management  
**Ideal modes:** Multiplayer strategy table, AI opponents  
**Main skill:** Information gathering, resource budgeting, probability, predicting opponent actions  
**Documentation:** The abstract board-game mechanics are documented. This catalogue describes the simulation as a chamber-state puzzle, not real-world weapon handling.

### Objective

Track a hidden configuration across six lettered chambers, spend limited credits to inspect or manipulate the board, and survive the final resolution. The broadcast's game uses a stylised gun/chamber graphic as its theme; an app can present the same mechanics as a neutral rotating chamber puzzle.

### Setup

- Six lettered chambers are arranged around a central rotating indicator.
- Two chambers contain hidden danger markers.
- Each player starts with 14 credits.
- Players can spend credits on information or board manipulation.

### Available actions (as reported)

- Publicly reveal two chambers: 1 credit.
- Privately inspect two chambers: 2 credits.
- Rotate the indicator by one position: 3 credits.
- Rotate the indicator by two positions: 4 credits.
- Manipulate/swap the contents of two adjacent chambers: this costs multiple actions/credits and cannot be completed in a single ordinary action.

### Turn flow

1. Players act in turn order, choosing one legal action and paying its credit cost.
2. Public information is shown to everyone; private inspection information is shown only to the purchaser.
3. Players use the new information to infer the danger-marker locations and possible future rotations.
4. Continue until the trigger condition is met (the broadcast summary says when three players have run out of credits).
5. Resolve the final chamber positions and eliminate the participants in the danger positions.

### Win condition

Survive the final resolution. The show used elimination; an app can convert survival into points or use elimination in a tournament room.

### App implementation notes

- Use a server-side hidden-state model. Never send uninspected chamber contents to all clients.
- Maintain a private event log for each player's observations.
- This game is primarily about information economics, so the AI should estimate the value of an inspection versus a manipulation.
- For a safer, clearer visual presentation, theme it as a rotating vault, sealed capsule, or hazard wheel instead of depicting a real firearm.

**Sources:** [Season 3 detailed game breakdown](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Day_2_Prison_Match_Russian_Roulette) · [Fan rules reference](https://www.puzzlthink.com/en/games#russian-roulette).

---

## <a id="s3-07-secret-code"></a>5.7 Secret Code

**Category:** Constraint-satisfaction / logical deduction  
**Ideal modes:** Solo, timed multiplayer race, AI-generated puzzle challenge  
**Main skill:** Deduction, set intersection, elimination, systematic reasoning  
**Documentation:** Broadcast constraints and win condition are documented; the exact daily clue set is variable.

### Objective

Find the unique set of four cards that satisfies every clue. The cards must be arranged in ascending numerical order.

### Setup

- There are 26 cards labelled A–Z and numbered 1–26.
- Each card also has a shape/suit and a colour.
- Players receive five or six logical conditions.
- The required answer is a four-card set satisfying all conditions.

### Turn flow

1. Read every clue carefully.
2. Convert each clue into a constraint on card number, letter, colour, shape, or relationship.
3. Eliminate cards that violate any condition.
4. Find the four cards satisfying all conditions, ordered from lowest to highest number.
5. Buzz/submit the set.
6. The first correct player in a round is safe; incorrect submissions should not be accepted as correct.
7. Repeat for the required number of rounds.

### Example

Clues might say: the first card is even, exactly two cards are red, the last card is a triangle, and the second card's number is greater than the first. Build candidate sets and eliminate any set that breaks even one clue.

### App implementation notes

- This is an excellent early solo game and also works as a head-to-head race.
- Generate puzzles using a constraint solver: choose a hidden four-card solution, generate clues from a controlled rule library, and verify that exactly one set satisfies them.
- Show a “candidate grid” so players can mark possible/impossible cards.
- Add hint levels that reveal one deduction at a time instead of revealing the answer.
- In multiplayer, use server timestamps for buzz priority and define what happens after an incorrect submission.

**Sources:** [Season 3 detailed game breakdown](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#3rd_Exile_Match_Secret_Code) · [Dice Devil archive and playable version](https://quoridorgame.com/en/).

---

## <a id="s3-08-gem-black-market"></a>5.8 Gem Black Market

**Category:** Hidden-card trading / market manipulation  
**Ideal modes:** Multiplayer table, AI opponents, private rooms  
**Main skill:** Bluffing, memory, negotiation, expected-value calculation  
**Documentation:** Card zones, swap actions, bomb penalties, and buddy scoring are documented.

### Objective

Improve the value of your hidden gem card by trading with other players or shared market zones. Your final score depends on how well your gem type matches the buyer zone, and on a secret buddy multiplier.

### Setup

- Players are assigned a turn order.
- Each player receives one hidden card.
- Three additional cards are placed in the **Buyer** zone.
- One card is placed in the **Trash** zone.
- Cards can represent Diamond, Gold, Silver, Copper, or Bomb.
- Two bomb cards are present in the game.
- Each player is secretly assigned a buddy; the two players' scores are multiplied together at the end.

### Turn flow

1. Players inspect their own card privately.
2. In turn order, a player may exchange their card with another player's card, a Buyer-zone card, or the Trash-zone card, according to the legal swap rules.
3. Taking a Bomb from another player carries an additional two-point penalty.
4. The group completes two rounds of swaps.
5. All cards are revealed.
6. Non-bomb cards are scored by comparing their gem type with the Buyer-zone cards.
7. Bomb cards impose a negative score (the broadcast summary reports −4 and −6 bombs). The −6 bomb holder also receives a turn-order consequence in the next round.
8. Multiply each player's score by their buddy's score to obtain final paired scores.

### Scoring formula

For a non-bomb card:

`card value × number of Buyer-zone cards with the same gem symbol`

A matching type in the Buyer zone increases the value of that card. Bomb cards apply negative values instead. The final buddy multiplier makes small score changes potentially very consequential.

### Example

A player's card is a Diamond worth 5. There are two Diamonds in the Buyer zone. Their card earns 5 × 2 = 10 before buddy multiplication. A swap could improve the gem match, but may also expose the player to a Bomb.

### App implementation notes

- The server must own every card and swap transition.
- Keep card identity hidden until reveal; never send the entire deck to clients.
- A match log should show swaps after the reveal phase so players can analyse deception.
- Ensure buddy multipliers and negative scores are mathematically defined (especially negative × negative).
- A useful AI strategy is to maintain beliefs about other players' cards based on observed trades and reluctance to swap.

**Sources:** [Season 3 detailed game breakdown](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Day_3_Main_Match_Gem_Black_Market).

---

## <a id="s3-09-loop-fence-puzzle"></a>5.9 Loop Fence Puzzle

**Category:** Constraint logic puzzle (Slitherlink)  
**Ideal modes:** Solo, daily puzzles, multiplayer race  
**Main skill:** Deductive logic, constraint propagation, graph reasoning  
**Documentation:** Rules are clearly established.

### Objective

Draw one continuous closed loop along grid edges. Each numbered cell tells you exactly how many of its four edges belong to the loop.

### Setup

- A rectangular grid of dots creates square cells.
- Some cells contain clues from 0 to 3 (or another validated clue range if your variant supports it).
- The player draws horizontal and vertical line segments between neighbouring dots.

### Rules

1. Every numbered cell must have exactly that many of its four sides included in the loop.
2. The solution must be one single closed loop.
3. The loop cannot branch: no dot may have three or four selected edges.
4. The loop cannot have open endpoints: every used dot must have exactly two selected edges.
5. The loop cannot split into multiple separate loops.
6. Empty/un-numbered cells do not impose a local edge count.

### Solving process

1. Mark forced edges around high clues and corners.
2. Mark impossible edges around low clues.
3. Propagate constraints from each cell to neighbouring cells that share an edge.
4. Track vertex degree: a used vertex must have exactly two loop edges.
5. Prevent premature small loops unless they are the only complete solution and all remaining constraints are satisfied.
6. Verify every clue and the single-loop condition before submitting.

### Example

A cell marked `3` must have exactly three of its four borders selected. A cell marked `0` must have none of its borders selected. The shared edge between adjacent cells counts as the same line for both cells.

### App implementation notes

- Create a solver/validator using constraint propagation and backtracking.
- Generate only puzzles with a unique solution for ranked play.
- Offer notes/crosses for edges known to be absent.
- For multiplayer, use identical boards and award the first correct completion; use server verification.
- This is one of the cleanest games to build as a daily puzzle and one of the best candidates for leaderboards.

**Sources:** [Slitherlink / Loop Fence fan rules](https://www.puzzlthink.com/en/games#slitherlink) · [Season 3 game breakdown](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#4th_Exile_Match_Loop_Fence_Puzzle) · [Dice Devil archive](https://quoridorgame.com/en/).

---

## <a id="s3-10-piggy-bank"></a>5.10 Piggy Bank

**Category:** Memory + truthful claim + challenge  
**Ideal modes:** 3–4 player party game, AI memory opponents  
**Main skill:** Working memory, attention, bluff detection, social pressure  
**Documentation:** Broadcast sequence and the fan implementation's playable timing/scoring are available; the broadcast ended early, so the complete tournament finish is not observable.

### Objective

Remember the black and white coin counts in moving piggy banks. A player states how many coins of a requested colour are in the bank they received. Other players can challenge a statement they believe is false.

### Setup

- Each player starts with a piggy bank containing one black and one white coin in its lower slot.
- The starting player also receives an additional bank/coin state used to begin the chain.
- Players add black and/or white coins, then pass a bank to another player.
- The receiver is asked to state a colour count.

### Turn flow

1. The active player adds a permitted number of black/white coins to a bank and states what was added.
2. The bank is passed to another player.
3. The receiver must remember the bank's previous state and calculate the requested colour count.
4. The receiver announces a number.
5. Other players may call a suspicion/challenge if they believe the answer is wrong.
6. The bank holder continues the chain using their own bank, and play moves onward.

### Scoring

- If the challenge is correct, the challenger gains one point and the answerer loses one point.
- If the challenge is incorrect, the challenger loses one point.
- A fan implementation uses a first-to-five-points end condition and short timers, but the broadcast match ended early after a contestant withdrew. Do not present that fan end condition as a confirmed broadcast rule.

### Example

A bank originally contains 1 black and 1 white coin. The previous player adds 2 black coins and 1 white coin. The new total is 3 black and 2 white. If asked for black coins, the correct answer is 3. A challenger can score by correctly identifying an incorrect answer.

### App implementation notes

- Animate coin insertion briefly, then hide the bank's history.
- Track the true count on the server; the player-facing interface should reveal only the information allowed by the rules.
- Add a private memory notebook only in practice mode; disable it in ranked play.
- AI difficulty should vary memory accuracy and willingness to challenge, not produce impossible knowledge.
- Provide a replay after the round showing the full coin history.

**Sources:** [Season 3 detailed game breakdown](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Day_3_Prison_Match_Piggy_Bank) · [Playable fan reconstruction](https://www.puzzlthink.com/en/games#piggy-bank).

---

## <a id="s3-11-auction-bingo"></a>5.11 Auction Bingo

**Category:** Hidden bidding + bingo optimisation  
**Ideal modes:** Multiplayer auction table, AI opponents, tournament rooms  
**Main skill:** Resource allocation, bluffing, probability, board optimisation  
**Documentation:** Core currency, bid declaration, shape allocation, and ranking are documented.

### Objective

Use a limited set of coins to win shape tokens through hidden auctions. Shapes are automatically placed on a bingo card. The best bingo result wins.

### Setup

- Each player has a bingo card containing stars, circles, and triangles.
- Each player receives 30 coins: one 10, one 5, two 3s, three 2s, and three 1s.
- Coins cannot be broken into smaller denominations.
- Players declare which shape they intend to bid on before making a hidden bid.

### Turn flow

1. Each player declares a target shape (at least one coin is required in the broadcast summary).
2. The declarations are revealed.
3. Players make hidden coin bids for the declared shape.
4. The highest bidder wins that shape.
5. The winning bidder receives one instance of the shape for every player who declared that shape.
6. The game automatically assigns the won shapes to the player's bingo card in the most efficient arrangement.
7. Repeat through the auction rounds.

### Ranking / scoring

Players are ranked in this order:

1. Number of completed bingo lines.
2. Number of filled cells on the card.
3. Remaining coin balance.

### Example

Four players declare circle. The winning bidder receives four circle tokens, one for every player who selected circle. Those circles are automatically assigned to the best available positions on that player's bingo card.

### App implementation notes

- Model coin denominations as discrete inventory objects. Do not convert a 5 coin into five 1 coins.
- Keep bids hidden until every player commits.
- Use an optimiser to assign shapes to card positions according to the stated bingo rules.
- Provide a pre-bid preview showing the player's current board, possible lines, and coin inventory.
- AI should estimate both the value of a shape and opponents' likelihood of bidding for it.

**Sources:** [Season 3 detailed game breakdown](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Day_4_Main_Match_Auction_Bingo).

---

## <a id="s3-12-symmetrical-puzzle"></a>5.12 Symmetrical Puzzle

**Category:** Tangram / geometric construction  
**Ideal modes:** Solo, co-op, timed head-to-head  
**Main skill:** Spatial reasoning, reflection, rotation, geometric composition  
**Documentation:** General objective and tangram-style components are documented; exact silhouettes and all placement constraints are not.

### Objective

Use a set of tangram-like pieces to form a symmetrical target shape. The broadcast used three sets of pieces/puzzles.

### Setup

- Players receive a set of geometric pieces.
- A target image or symmetry requirement is provided.
- The set contains pieces that can be rotated and positioned to form the required figure.

### Solving process

1. Identify the required symmetry axis (or the specific symmetry rule shown in the puzzle).
2. Look for pieces with unique angles or edge lengths that must occupy constrained positions.
3. Place pieces on one side of the axis, then reason about their reflected counterparts.
4. Fill the centre/axis region and remaining gaps.
5. Ensure all pieces are used according to the level's requirements.
6. Submit the shape for validation.

### Win condition

Complete the required symmetrical shape(s). The broadcast account describes three sets of tangram-style pieces, but does not provide a complete public catalogue of target silhouettes or every geometric placement rule.

### App implementation notes

- Store each piece as a polygon with transform operations.
- Use shape matching with tolerances, or grid-based exact-cover if pieces are snapped to a grid.
- Generate symmetric silhouettes and solve them automatically before publishing a level.
- Tutorial should show reflection axes and explain rotational symmetry versus mirror symmetry.

**Sources:** [Season 3 game breakdown](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#5th_Exile_Match_Symmetrical_Puzzle) · [Dice Devil Season 3 archive](https://quoridorgame.com/en/season/3/).

---

## <a id="s3-13-hidden-word"></a>5.13 Hidden Word

**Category:** Semantic clue-giving + AI similarity / word deduction  
**Ideal modes:** Solo vs AI, 1v1, multiplayer party room  
**Main skill:** Language, abstraction, semantic association, clue strategy  
**Documentation:** Main match flow and the 95% clue threshold are documented; the original AI model and exact training/data setup are proprietary or not publicly specified.

### Objective

A player selects a secret word from a small set and gives clues. The system measures how closely a clue relates to the secret word. Once the clue reaches a threshold, opponents try to guess the word.

### Setup

- Each player selects an envelope containing five candidate words.
- One of the five becomes that player's hidden word.
- Players take turns as clue-giver and guessers.
- An AI similarity model evaluates the clue. The broadcast used a 95% threshold to move from clue-giving to the guessing stage.

### Turn flow

1. The active player chooses a secret word from their five options.
2. They submit a clue word or phrase.
3. The AI evaluates semantic similarity to the hidden word.
4. When the clue reaches at least 95%, the guessing stage begins.
5. Other players submit guesses.
6. If someone guesses correctly, the guesser receives a point and the turn ends.
7. If nobody guesses correctly, the clue-giver receives a point and may proceed to another clue stage, up to three stages total.
8. After every player has taken a turn, a second round begins with the next word; the second round's points are doubled in the broadcast summary.

### Scoring

- A correct guess awards a point to the guesser(s).
- If no one solves the word during a stage, the clue-giver earns a point.
- The game can reward both choosing a word that is hard to guess and providing clues that are just strong enough to cross the threshold.

### Example

Secret word: “doctor.” A clue such as “hospital” may score highly, while “stethoscope” may be even more directly associated. The player wants a clue strong enough to pass the AI threshold but not so direct that opponents instantly identify the word.

### App implementation notes

- Choose a language-specific embedding model or semantic similarity service and version it. Similarity scores must be stable within a match.
- If using an LLM, do not let it freely decide the score without deterministic constraints; use embeddings or a calibrated classifier for scoring and an LLM only for hints/explanations.
- Build a word bank with language, category, difficulty, and ambiguity metadata.
- Add moderation against offensive clues and an appeals policy for ambiguous words.
- For multilingual play, create separate validated word banks rather than translating the same word list mechanically.

**Sources:** [Season 3 detailed game breakdown](https://en.wikipedia.org/wiki/The_Devil%27s_Plan#Day_5_Main_Match_Hidden_Word) · [Fan rules and AI adaptation](https://www.puzzlthink.com/en/games#hidden-word).

---

## <a id="s3-14-tower-of-equations"></a>5.14 Tower of Equations

**Category:** Arithmetic + block-stack optimisation  
**Ideal modes:** Solo puzzle, AI challenge, 2–4 player race  
**Main skill:** Mathematical reasoning, spatial planning, sequence manipulation  
**Documentation:** Fan rule reconstruction provides a playable description; the show did not publish the complete block set.

### Objective

Move and flip numbered/operator blocks among four stacks until one tower has the required height and evaluates to the target number. Fewer moves are better in the fan reconstruction.

### Setup

- Nine blocks are used in one fan reconstruction: three plain number blocks and six blocks carrying mathematical operators.
- The blocks are arranged into four stacks.
- Each round specifies a target value and a required tower height.
- Blocks may be moved as a bundle from the top of one stack to another stack.

### Turn flow

1. Inspect the stacks, block faces, and target.
2. Choose a stack and lift one or more top blocks.
3. Move that bundle to another stack.
4. The bundle may be flipped upside down; flipping in place also counts as a move in the fan rule set.
5. Build a tower of exactly the required height.
6. The top of the tower must be a plain number.
7. Read the expression from top to bottom using standard precedence (multiplication/division before addition/subtraction in the fan implementation).
8. Submit once the tower evaluates to the target.

### Example

A tower reading `5`, `+3`, `×2` is evaluated as `5 + 3 × 2 = 11` under ordinary precedence, not `(5 + 3) × 2 = 16`.

### Win condition

Produce a tower with exactly the required height and target value. The fan adaptation ranks solutions by number of moves; verify the broadcast's specific competitive timing/scoring before calling that an exact show rule.

### App implementation notes

- Encode each block with an orientation, value/operator, and legal stacking rule.
- Treat bundle movement and flipping as explicit state transitions.
- Precompute solvable target states with a search algorithm and keep puzzle difficulty based on shortest-solution length.
- Provide a move counter and optional solution playback.

**Sources:** [Fan rules for Tower of Equations](https://www.puzzlthink.com/en/games#tower-of-equations) · [Season 3 game archive](https://quoridorgame.com/en/season/3/).

---

## <a id="s3-15-hit-stay"></a>5.15 Hit, Stay

**Category:** Push-your-luck card game with betting  
**Ideal modes:** 5-player table, AI opponents, private rooms  
**Main skill:** Probability, risk tolerance, card counting, betting  
**Documentation:** A detailed fan reconstruction is available; use it as a practical rules version, not as an official Netflix rulebook.

### Objective

Build a card total as close as possible to a target without going over. At each decision point, choose **HIT** to take another face-up card or **STAY** to stop. Chips are wagered before and after the draw decisions.

### Setup

- Five players participate (AI can fill empty seats in an online version).
- Each player begins with 30 chips in the fan reconstruction.
- The deck has 35 cards: one 7, two 6s, three 5s, four 4s, five 3s, six 2s, seven 1s, and seven −1s.
- An eight-sided die determines a target/limit from 5 to 12.
- Each player receives three cards and reveals one.

### Round flow

1. The dealer rolls the die to determine the target.
2. Each player receives three cards and shows one card.
3. Players make the first betting decision (call, raise, or fold under the table's betting rules).
4. Starting with the first player, each chooses HIT or STAY.
5. A HIT draws another face-up card and adds it to that player's total.
6. A STAY locks the player's total; they cannot draw again that round.
7. After all players have stayed or the deck/round condition ends, players enter a second betting phase.
8. Reveal/compare totals and settle the pot.

### Winner and elimination

- Closest total to the target without going over wins the pot.
- If tied, the player with more cards wins in the fan reconstruction.
- Going over the target is worse than staying below it.
- The fan rule set includes a special case if all players exceed the target; the closest over-target total wins.
- A player reaching zero chips is eliminated; the last player standing wins.

### Betting schedule caveat

The fan implementation publishes a detailed escalating ante schedule. That schedule is useful for a playable clone, but it should be marked as the fan version unless verified against the episode's complete rule explanation.

### App implementation notes

- Keep deck order and draws server-side.
- Track shown cards and the remaining distribution so experienced players can count cards.
- AI should distinguish between a weak hand with high draw potential and a strong hand that should stay.
- Use non-cash virtual chips only. Do not introduce deposits or cash-out mechanics.

**Sources:** [Fan rules for Hit, Stay](https://www.puzzlthink.com/en/games#hit-stay) · [Dice Devil Season 3 archive](https://quoridorgame.com/en/season/3/).

---

## <a id="s3-16-gradation"></a>5.16 Gradation

**Category:** Hidden-number comparison / memory and inference  
**Ideal modes:** 1v1, AI opponent, private challenge  
**Main skill:** Number placement, inference from graded hints, resource optimisation  
**Documentation:** A fan implementation describes the mechanics in detail and notes a broadcast format difference.

### Objective

Secretly arrange seven numbered cubes in seven cups so the values increase from left to right and total no more than 30. Players then challenge one another cup by cup, seeing only a shade/gradation clue for the chosen position.

### Setup

- Seven cups form a symmetric shade pattern: dark at both ends, lighter toward the centre, white at the centre.
- Each player receives seven number cubes selected from values 0–9 (the fan reconstruction uses two copies of each digit in the pool).
- Each player must place one cube under each cup.

### Placement phase

1. Arrange seven values in strictly increasing order from left to right.
2. Ensure their sum is 30 or less.
3. Place one value under each cup.
4. Keep the numbers hidden from the opponent.

### Duel phase

1. The lead player chooses a cup.
2. The opponent sees only the shade/gradation associated with that cup, not the hidden number.
3. The opponent selects a cup in response.
4. Reveal both hidden numbers.
5. Higher number wins one point; a tie awards no point.
6. Continue until all seven comparisons have been made.

### Win condition

The player with more comparison points wins the match. The show's format is described as a two-wins-in-a-row contest; the cited fan version simplifies this to a single match. Be explicit about which format your app uses.

### Strategy

The increasing-order constraint means the hidden number is not independent of the cup position. A shade provides information about where a value can sit. Players must balance putting high numbers in strategically valuable positions against keeping the total at or below 30.

### App implementation notes

- Generate legal arrangements with a combination/constraint solver.
- Keep the opponent's arrangement private; reveal only the permitted shade/position information.
- AI can infer possible number ranges at each position and update beliefs after every reveal.
- Use replay to show how the clue narrowed the opponent's possible arrangements.

**Sources:** [Fan rules for Gradation](https://www.puzzlthink.com/en/games#gradation).

---

## <a id="s3-17-point-gomoku"></a>5.17 Point Gomoku

**Category:** Gomoku + simultaneous resource bidding  
**Ideal modes:** 1v1, AI, ranked strategy duel  
**Main skill:** Board tactics, resource allocation, opponent prediction  
**Documentation:** A fan rule reconstruction gives a complete playable version; the show's chooser order differs slightly.

### Objective

Create five stones in a row on a Gomoku board, but players must bid points to claim each placement. The player who outbids the opponent wins that cell.

### Setup

- Two players.
- Each round provides both players with ten bidding points.
- The chooser selects three empty points that form a straight line (horizontal, vertical, or diagonal).
- Players secretly distribute their points across those three cells.
- Each cell must receive at least one point, and only whole-number bids are allowed.

### Round flow

1. The chooser selects three consecutive empty cells in a line.
2. Both players secretly allocate their ten points across the three cells.
3. Reveal the bids.
4. The player with the higher bid on a cell places their stone there.
5. If both bids tie on a cell, the player who did not choose the line receives that cell in the fan rule set.
6. Only half of each player's unspent points (rounded down) carries into the next round.
7. Alternate the chooser for the next round.

### Win condition

- First player to form five in a row wins.
- If both have a five after the same placement, compare the number of five-in-a-row lines; more wins.
- If the number is equal, the match can be declared a draw.

### Example

You have ten points and choose a line of three cells. You bid 5, 3, and 2. The opponent bids 2, 5, and 3. You win the first cell, the opponent wins the second and third. Only half of your remaining points carry over to the next round.

### App implementation notes

- The board is ordinary Gomoku, but the move resolver is a sealed-bid allocation engine.
- Commit bids simultaneously; reveal only after both are locked.
- Prevent spending more points than a player owns.
- AI needs two layers: tactical Gomoku evaluation and opponent bid prediction.
- Add a “show bids” replay so players can understand why the board changed.

**Sources:** [Fan rules for Point Omok / Point Gomoku](https://www.puzzlthink.com/en/games#point-omok) · [Season 3 game archive](https://quoridorgame.com/en/season/3/).

---

## <a id="s3-18-card-janggi"></a>5.18 Card Janggi

**Category:** Chess-like abstract strategy with secret move cards  
**Ideal modes:** 1v1, AI, ranked tactical duels  
**Main skill:** Tactical planning, prediction, sequencing, asymmetric information  
**Documentation:** The Season 3 finale transcript and a fan rules guide describe the core game in detail.

### Objective

Use five secret movement cards to manoeuvre your pieces. Win by capturing the opponent's Great Piece/king or moving your own Great Piece onto the square where the opponent's Great Piece began.

### Setup

- A 6×5 board.
- Each player has one Great Piece (king) and three small pieces.
- Each player has five movement cards:
  - **Rat:** one step orthogonally.
  - **Horse:** knight-style move.
  - **Monkey:** one adjacent square in any direction.
  - **Elephant:** one or two diagonal steps.
  - **Giraffe:** a two-square orthogonal movement/jump as defined by the card.
- Pieces begin on fixed starting squares.

### Card sequencing

1. Players privately choose the order in which to use their five movement cards.
2. The first player must use all five cards in the first cycle.
3. The second player uses four of the five cards in the first cycle, creating a first-move compensation rule.
4. Players alternate turns, revealing/using the next card in their sequence and moving a legal piece accordingly.
5. Capturing occurs when a piece lands on an opponent-occupied square, subject to the game rules.
6. After the initial cycle, the players rearrange their cards according to the next-cycle rules.
7. The finale transcript describes an information reveal concerning the opponent's first card before a later card sequence; follow the broadcast sequence if reproducing the exact match.

### Win condition

- Capture the opponent's Great Piece; or
- Move your own Great Piece to the opponent's original Great Piece square.
- The finale was best-of-three, first to two game wins.

### App implementation notes

- This game is ideal for an AI opponent because the legal move set is small but planning the hidden card order is difficult.
- Keep the opponent's unrevealed movement sequence on the server.
- The AI can search over possible card orders and update its belief as cards are revealed.
- Provide a move preview with all legal destinations for the currently active card.
- Enforce a turn timer and define the missed-turn penalty explicitly.

**Sources:** [Season 3 Episode 14 transcript](https://www.transcripts.foreverdreaming.org/viewtopic.php?p=385991) · [Fan Card Janggi rules](https://www.puzzlthink.com/en/games#card-janggi).

---

## <a id="s3-19-color-link"></a>5.19 Color Link

**Category:** Planarity / spatial strategy / path feasibility  
**Ideal modes:** 1v1, AI, private strategy rooms  
**Main skill:** Spatial reasoning, graph theory, planning, constraint preservation  
**Documentation:** The Season 3 finale transcript provides the broadcast's two-player concept; fan sites also offer a different solo Numberlink-style puzzle, which is not the same game.

### Objective

Take turns placing coloured pieces while ensuring every same-colour pair can still be connected by a legal path without crossings or overlap. If you believe the opponent has made the position impossible, challenge them to prove that all pairs can still be connected.

### Setup

- The broadcast final uses 28 pieces forming 14 colour pairs.
- A board/map is selected and the opening player is determined (the transcript shows a black/white choice to decide the opening player).
- Each colour appears twice.
- Players take turns placing pieces, with the first player placing one piece and later turns placing two pieces of different colours under the broadcast sequence.

### Core constraints

- Every same-colour pair must remain connectable by a valid path.
- Paths must not overlap or intersect.
- A path must meet the minimum length required by the broadcast rules (the transcript/fan reconstruction describes a minimum of six board squares including endpoints).
- A placement is legal only if the remaining board still admits a valid completion for all colour pairs.

### Turn flow

1. The first player places one piece; thereafter players alternate placing two pieces of different colours. Each placement turn has a three-minute time limit.
2. After each placement, the state must still allow every pair to be connected without overlaps or intersections.
3. A player who believes the opponent has made completion impossible may call an impossibility challenge instead of placing pieces.
4. The last player must prove within five minutes that all pairs can still be connected without overlap or intersection. If a pair has only one piece on the board, the player must place its matching piece before proving the route.
5. If the proof succeeds, the player who proved feasibility earns one point; if it fails, the challenger earns one point. The match has five rounds, and the first player to three points wins.

### Why this is interesting

A move can be locally legal but strategically fatal. Players must think ahead about corridors, bottlenecks, and whether the remaining free cells can accommodate every pair. This is a graph-connectivity and path-packing game rather than a simple matching puzzle.

### App implementation notes

- Model the board as a graph and each colour pair as terminals requiring vertex-disjoint paths.
- The feasibility checker must determine whether all pairs can be routed without sharing cells/edges.
- This is computationally harder than a normal connect-the-pairs puzzle; use bounded board sizes and a solver with search pruning.
- For competitive play, the server must independently verify a challenged proof.
- Do not use a standard Numberlink board as a substitute for the finale: the broadcast version is an adversarial placement game.

**Sources:** [Season 3 Episode 14 transcript](https://www.transcripts.foreverdreaming.org/viewtopic.php?p=385991) · [Fan distinction between Color Link Duel and solo Color Link](https://www.puzzlthink.com/en/games#color-link-duel).

---

## <a id="s3-20-equation-lights--equation-traffic-light"></a>5.20 Equation Lights / Equation Traffic Light / Equation Signal

**Category:** Wordle-style arithmetic deduction  
**Ideal modes:** Solo, 1v1, 2–4 player race, AI-generated puzzle  
**Main skill:** Arithmetic, logic, symbol-frequency deduction, constraint solving  
**Documentation:** The finale transcript explains the core creation-and-guessing format; fan rules add a consistent playable interpretation.

### Objective

Each player creates a secret valid nine-cell equation. Then the opponent guesses the hidden equation using Wordle-like feedback: green, yellow, or red. The first player to discover every symbol in the correct position wins.

### Setup

- The solution is exactly nine cells long.
- Available symbols include digits 0–9 and operators `+`, `−`, `×`, `÷`, `=`, and exponent/power `^`.
- Each finalist gets five minutes to write a valid secret equation.
- Repeated symbols are permitted if they produce a valid expression.

### Equation validity rules

The broadcast transcript describes constraints including:

- The full expression must be a valid equation.
- It must occupy exactly nine cells.
- A number cannot begin with zero if it is multi-digit.
- Operators must be placed in syntactically valid positions.
- Multiplication uses the multiplication sign; exponent notation must be followed by a number.
- The app should publish a precise grammar and precedence rule before play.

### Guessing flow

1. Both players submit their hidden equations.
2. Each gets a timed window to guess the opponent's nine cells.
3. A guess does not need to be a mathematically valid equation in the broadcast-style Wordle feedback model; it is a symbol-position probe.
4. After a guess, each cell receives a colour:
   - **Green:** correct symbol in the correct position.
   - **Yellow:** symbol exists in the answer but is in another position.
   - **Red:** symbol is absent, or the guess contains more copies than the answer.
5. Players use the feedback to refine the next guess.
6. Repeat timed guessing rounds until one player finds all nine symbols in the correct positions. If both players solve their opponent's equation in the same round, replay the game rather than awarding a simultaneous win.

### Duplicate-symbol handling

The evaluator must count symbol frequency. If the answer contains one `7` and the guess contains two `7`s, only one can receive a green/yellow match; the extra copy must be marked red. Otherwise the feedback leaks incorrect information.

### Win condition

The first player to obtain nine greens wins the game. In the broadcast final, it was the deciding third game of a best-of-three series.

### App implementation notes

- Build a strict equation parser for secret-answer validity.
- Build a separate Wordle evaluator with frequency-aware duplicate handling.
- Keep the answer hidden on the server; send only the feedback result to the guessing player.
- Use answer generation to ensure each puzzle has at least one valid equation and a useful level of difficulty.
- Solo mode can generate a secret equation; multiplayer mode can use player-authored equations.
- Make the difference between “guess may be syntactically invalid” and “secret answer must be valid” crystal clear.

**Sources:** [Season 3 Episode 14 transcript](https://www.transcripts.foreverdreaming.org/viewtopic.php?t=270457) · [Fan Equation Signal rules](https://www.puzzlthink.com/en/games#equation-signal) · [Season 3 archive](https://quoridorgame.com/en/season/3/).

---

# 6. Recommended game modes

Not every game should be forced into every mode. A spatial puzzle can become a multiplayer race, but that does not mean it needs a simultaneous strategy room. Match the format to the mechanics.

| Game | Solo | Vs AI | Multiplayer | Best multiplayer format |
|---|:---:|:---:|:---:|---|
| Cooperative Puzzle | Yes | — | Yes | Team co-op relay |
| Fragments of Memory | Yes | — | Yes | Team co-op / party |
| Secret Number | Tutorial | Yes | Yes | Social deduction table |
| Word Tower | Yes | — | Yes | Team word race |
| Laying Grass | Practice | Yes | Yes | Turn-based territory match |
| Equation High-Low | Yes | Yes | Yes | Betting table |
| Four Player Three in a Row | — | Yes | Yes | Hidden-role 4-player |
| Nine Men's Morris | Yes | Yes | Yes | 1v1 board game |
| Hexagon | Yes | — | Yes | Buzz race |
| Remove One | Practice | Yes | Yes | Simultaneous sealed selection |
| Time Auction | Practice | Yes | Yes | Real-time simultaneous auction |
| Treasure Island | Practice | Yes | Yes | Turn-based auction/map strategy |
| Wall Go | Yes | Yes | Yes | 1v1 or 3-player territory |
| Doubt and Bet | Practice | Yes | Yes | Bluffing table |
| Equation Pyramid | Yes | Yes | Yes | Timed arithmetic race |
| Big or Small | Yes | Yes | Yes | 1v1 prediction/betting |
| Bagh-Chal | Yes | Yes | Yes | 1v1 asymmetric board game |
| Question and Truth | Tutorial | Yes | Yes | 1v1 deduction auction |
| Count the Cubes | Yes | — | Yes | Fastest-correct race |
| Count the Rectangles | Yes | — | Yes | Solo/team race |
| Heavy 13 | Practice | Yes | Yes | Simultaneous multiplayer |
| Piece Puzzle | Yes | — | Yes | Timed race |
| Mystery Stock Market | Yes | Yes | Yes | Turn-based market table |
| Russian Roulette | Practice | Yes | Yes | Hidden-state multiplayer strategy |
| Secret Code | Yes | — | Yes | First-correct race |
| Gem Black Market | Practice | Yes | Yes | Hidden-card trading table |
| Loop Fence Puzzle | Yes | — | Yes | Same-board race |
| Piggy Bank | Practice | Yes | Yes | Memory/challenge table |
| Auction Bingo | Practice | Yes | Yes | Hidden-bid auction table |
| Symmetrical Puzzle | Yes | — | Yes | Timed race / co-op |
| Hidden Word | Yes | Yes | Yes | Clue-giver vs guessers / 1v1 |
| Tower of Equations | Yes | — | Yes | Move-optimisation race |
| Hit, Stay | Practice | Yes | Yes | Five-player card table |
| Gradation | Practice | Yes | Yes | 1v1 hidden-number duel |
| Point Gomoku | Practice | Yes | Yes | 1v1 sealed-bid board game |
| Card Janggi | Yes | Yes | Yes | 1v1 tactical board game |
| Color Link | Practice | Yes | Yes | 1v1 adversarial placement |
| Equation Lights | Yes | Yes | Yes | Wordle-style deduction duel |

### AI should not be one generic bot

Build separate AI approaches according to the game type:

- **Search AI:** Nine Men's Morris, Bagh-Chal, Wall Go, Card Janggi, Point Gomoku.
- **Constraint solver:** Secret Code, Loop Fence, Count the Rectangles, Equation Lights, Symmetrical Puzzle.
- **Probability / opponent model:** Remove One, Time Auction, Doubt and Bet, Big or Small, Gem Black Market, Hit Stay.
- **Memory model:** Fragments of Memory, Hexagon, Piggy Bank.
- **Semantic model:** Hidden Word.
- **Economic simulation:** Mystery Stock Market.

---

### Additional / Quick-Add Games (To Expand Later)

- **Word 500** (`https://word500.com/`): Classic 5-letter word deduction game (like the original web version: guess the secret 5-letter word using letter/position feedback).

---

# 7. Suggested MVP and build order

## Do not build all 38 immediately

A broad game catalogue is a good long-term direction, but 38 games at launch would be too much. You would need 38 tutorials, test suites, scoring systems, AI behaviours, UI states, and balancing passes. Start with a small set that proves the platform can support different rule families.

### MVP recommendation: five games

| Priority | Game | Why it belongs in the MVP | Difficulty |
|---:|---|---|---|
| 1 | **Loop Fence Puzzle** | Strong solo puzzle, daily challenge, deterministic validation, easy leaderboard format | Medium |
| 2 | **Secret Code** | Demonstrates constraint generation and deduction; works solo and in a race | Medium |
| 3 | **Remove One** | Small ruleset with surprising strategic depth; ideal for multiplayer | Medium |
| 4 | **Nine Men's Morris** | Proves the platform can support turn-based board games and AI search | Medium–High |
| 5 | **Time Auction** | Proves server-authoritative real-time multiplayer and hidden simultaneous actions | High |

### Recommended phases

**Phase 1 — Core platform**

- Authentication and player profile.
- Game catalogue and rules/tutorial screen.
- Guest practice mode.
- Game state and results storage.
- Daily puzzle seed and leaderboard.

**Phase 2 — First three games**

- Loop Fence Puzzle.
- Secret Code.
- Remove One.

**Phase 3 — AI and competitive rooms**

- Nine Men's Morris with AI.
- Time Auction with server clock.
- Private room codes, reconnect handling, and match history.

**Phase 4 — Progression**

- Player rating per game (not just one global score).
- Daily streak, badges, season rankings, replay, and post-match review.
- Tournaments with a fixed ruleset and version number.

**Phase 5 — Expansion**

Add one new game at a time. Prioritise games that reuse existing technology: another constraint puzzle after Secret Code, another board game after Morris, or another hidden-bid game after Remove One.

---

# 8. Shared platform architecture

The key architectural decision is to build **one game platform with many game modules**, not 38 separate apps.

## Shared client features

- Login/profile and friends.
- Game catalogue, filters, tutorials, and rule pages.
- Room creation, invite code, matchmaking, lobby, and ready state.
- Common timer, turn indicator, round history, score display, and result page.
- Reusable board/grid/canvas components.
- Replays and match summaries.

## Shared backend services

1. **Identity and profile service** — accounts, names, avatars, friend list, settings.
2. **Room/match service** — lobby, player slots, game selection, ready state, reconnect, spectators.
3. **Authoritative game engine** — validates every move and calculates the result on the server.
4. **Realtime transport** — WebSocket or equivalent for live rooms; push/polling can be used for asynchronous games.
5. **Ranking service** — per-game ratings, seasons, leaderboards, and tournament standings.
6. **Content service** — game rules, puzzle seeds, difficulty packs, localization, and rule versions.
7. **AI worker** — search, solvers, probability models, and clue engines.
8. **Telemetry / analytics** — match completion, abandonment, queue time, win rate, average duration, and AI difficulty.

## A clean game-module contract

Every game module should implement the same conceptual interface:

```ts
interface GameModule<State, Action, PublicView, Result> {
  createInitialState(seed: string, players: Player[]): State;
  validateAction(state: State, playerId: string, action: Action): ValidationResult;
  applyAction(state: State, playerId: string, action: Action): State;
  getPublicView(state: State, viewerId: string): PublicView;
  getLegalActions?(state: State, playerId: string): Action[];
  getResult(state: State): Result | null;
  getNextActor?(state: State): string | "simultaneous" | null;
  getDeadline?(state: State): number | null;
}
```

The names are illustrative, not a required framework. The important principle is that each game owns its state transitions and validation, while the platform owns accounts, rooms, timers, rankings, and persistence.

## Multiplayer state model

- **Turn-based games:** server validates one action, persists the new state, then notifies the next player.
- **Simultaneous games:** server opens a commitment window, stores private actions, and reveals them only when every player submits or the deadline expires.
- **Hidden-information games:** server generates player-specific views. Never send opponents' hidden cards or secret values to the client and merely hide them in the UI.
- **Real-time auctions:** server timestamps button presses/releases and calculates the winner from server time.
- **Puzzle races:** everyone receives the same seed; answers are checked by the server; ranking uses server submission time.

## Suggested technical direction

For a mobile-first app, React Native can be the client, but do not make every subsystem depend on it. Keep the game rules in platform-independent TypeScript where possible, and consider a backend that can run deterministic game logic without a mobile client. For graph search, exact-cover, and other heavy solvers, use dedicated worker processes or native/server-side implementations if profiling shows a need.

---

# 9. Design, fairness, and legal boundaries

## Build inspiration, not an unauthorised clone

Use these games as mechanical references. Create original:

- App name, logo, typography, colour system, illustrations, sounds, and animation language.
- Board themes, card designs, puzzle levels, clue wording, and narrative framing.
- Game titles where necessary; avoid presenting the product as an official *The Devil's Plan* or *The Genius* companion.
- Tutorials and explanatory text. Do not reuse episode dialogue, screenshots, music, or show artwork without permission.

Whether a particular mechanic is protectable can vary by jurisdiction and by the way it is expressed. Before commercial launch, obtain IP advice for the actual branding, artwork, copied assets, and rule presentation.

## Competitive fairness checklist

- Every game has a versioned rulebook.
- Every ranked match uses a server-generated seed.
- Hidden information is never sent to the wrong client.
- Timers and action order are server-authoritative.
- Simultaneous actions are committed before reveal.
- Reconnects resume the same state; they do not generate a new board.
- The app logs every action for replay and dispute handling.
- AI difficulty does not secretly change after a match begins.
- Accessibility options do not reveal information that other players are supposed to deduce.
- Ranked games have explicit tie, timeout, disconnect, and draw rules.

## Metrics worth tracking

- Tutorial completion rate per game.
- First-match completion and abandonment.
- Average match duration.
- Rematch rate.
- Solo-to-multiplayer conversion.
- AI win rate by difficulty.
- Human win rate by rating band.
- Puzzle solve rate and average solve time.
- Queue time and reconnect rate.
- Reports of ambiguous rules or disputed answers.

---

# 10. Research notes and references

The following are the main sources used for the catalogue. Not all are official. The two independent fan archives are especially useful for seeing how complicated show mechanics can be converted into playable online versions, but their own pages state that they are unofficial projects.

1. **The Devil's Plan — season-by-season game summaries:** [Wikipedia article](https://en.wikipedia.org/wiki/The_Devil%27s_Plan). Community-edited secondary reference; useful for broad game mechanics and episode structure. Cross-check ambiguous details against the episode.
2. **Netflix Tudum — Season 2 format and structure:** [What to Know About The Devil's Plan: Death Room](https://www.netflix.com/tudum/articles/the-devils-plan-death-room-release-date-news). Official Netflix editorial page; useful for the show's overall season format, not a complete per-game rulebook.
3. **Dice Devil — Season 3 index:** [All Season 3 games](https://quoridorgame.com/en/season/3/). Unofficial fan project. It lists the Season 3 games, identifies which rules are still being worked out, and links playable implementations.
4. **Dice Devil — general game hub:** [The Devil's Plan games](https://quoridorgame.com/en/). Unofficial playable versions of several games, including Wall Go, Bagh-Chal, Time Auction, and Nine Men's Morris.
5. **PUZZLTHINK — game index and rule guides:** [All games](https://www.puzzlthink.com/en/games). Unofficial fan project with playable reconstructions and rule explanations for games including Heavy 13, Time Auction, Wall Go, Card Janggi, Color Link Duel, Equation Signal, Tower of Equations, Hit Stay, Gradation, Point Omok, Piggy Bank, and Hexagon.
6. **Season 3 finale transcript:** [Episode 14 transcript](https://www.transcripts.foreverdreaming.org/viewtopic.php?p=385991). Used for the finale's Card Janggi and Color Link introduction and the match structure.
7. **Season 3 Equation Traffic Light transcript:** [Episode 14 transcript mirror](https://www.transcripts.foreverdreaming.org/viewtopic.php?t=270457). Used for the final equation-creation and colour-feedback format.
8. **Hexagon independent recreation:** [Hexagon by Heeyeon Lee](https://www.heeyeonlee.com/playground/hexagon). An implementation reference, not an official source.
9. **Season 1 Equation High-Low transcript:** [Episode 10 script](https://www.springfieldspringfield.co.uk/view_episode_scripts.php?episode=s01e10&tv-show=the-devils-plan-2023).

## Final note

This is a research-based design document, not a claim that every line is the original show's complete official rulebook. For games with partial documentation, the unknowns are called out on purpose. Before building a ranked or tournament implementation, turn each selected game into a versioned specification with exact components, starting state, legal actions, timing, scoring, tie-breaks, and disconnect behaviour.
