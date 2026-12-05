# Test list (living document)

Behavior list for the card game kata (see README.md). Each item was added to the
test suite in TDD order: write the test (RED), make it pass (GREEN), then
refactor. Items are checked off when the corresponding test is green.

## Planned tests

- [x] 1. README example: Steve `['A','7','8']` vs Josh `['K','5','9']` -> `"Steve wins 2 to 1"`
- [x] 2. Josh wins every round -> `"Josh wins x to y"`
- [x] 3. All rounds tie -> `"Tie"`
- [x] 4. Empty decks -> `"Tie"` (0 to 0, equal scores)
- [x] 5. Tied cards award no points to either player (mixed ties in a losing/winning deck)
- [x] 6. Full ranking works: `'2'` lowest ... `'A'` highest, including `'T'`, `'J'`, `'Q'`, `'K'`

## Log

| Cycle | Phase | Commit | Notes |
|-------|-------|--------|-------|
| 0 | docs | 26ea796 | Living test list committed as timing baseline |
| 1 | red | 4cef62b | README example test fails: module does not exist |
| 1 | green | c29257b | Minimal implementation (ranks + score loop) passes |
| 2 | red | bc8f1b3 | Josh-wins test fails: returned "Tie" |
| 2 | green | 16223b0 | Added Josh-wins outcome branch |
| 3 | green (no red) | a7ec899 | All-tie test passed immediately; impl already generalized |
| 4 | green (no red) | 2d2c38f | Empty-deck test passed immediately; loop handles 0 rounds |
| 5 | green (no red) | a4ba4cb | Mixed-tie test passed immediately |
| 6 | green (no red) | 5b8bc82 | Full-ranking test passed immediately |
| - | refactor | ccd9377 | Extracted outcome() from scoring loop; suite still green |

## Observations

- Cycles 1-2 had real RED phases. Cycles 3-6 went straight to green: the cycle-1
  implementation was already general enough (rank table + compare loop), so those
  tests act as specification/regression tests rather than drivers.
- No further refactor was needed after ccd9377; the module is 20 lines and each
  function has one job.