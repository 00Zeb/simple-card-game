# Test list (living document)

Behavior list for the card game kata (see README.md). Each item is added to the
test suite in TDD order: write the test (RED), make it pass (GREEN), then
refactor. Items are checked off when the corresponding test is green.

## Planned tests

- [ ] 1. README example: Steve `['A','7','8']` vs Josh `['K','5','9']` -> `"Steve wins 2 to 1"`
- [ ] 2. Josh wins every round -> `"Josh wins x to y"`
- [ ] 3. All rounds tie -> `"Tie"`
- [ ] 4. Empty decks -> `"Tie"` (0 to 0, equal scores)
- [ ] 5. Tied cards award no points to either player (mixed ties in a losing/winning deck)
- [ ] 6. Full ranking works: `'2'` lowest ... `'A'` highest, including `'T'`, `'J'`, `'Q'`, `'K'`

## Log

| Cycle | Phase | Commit | Notes |
|-------|-------|--------|-------|
| 0 | docs | (this file) | Living test list committed as timing baseline |