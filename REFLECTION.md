# Reflection: was TDD useful for agentic development?

## Total time

- First commit (baseline): `26ea796` — 2026-12-05 21:02:18 +0100
- Last commit (this reflection): see `git log` — approx. 21:06 +0100
- **Total time per the instructions (first → last commit): ~4 minutes.**
  Including the exploration before the first commit (reading README, checking
  repo state, verifying jest), the full session was ~7 minutes wall clock.

## Cost / tokens

Not measurable from inside the session: the agent has no access to billing or
token-usage data for its own API calls. The exact token count and cost must be
read from the provider's dashboard/usage logs by whoever runs the evaluation.
(Rough scale reference: the whole exercise is small — a ~20-line module, a
6-test suite, and three markdown files — so the API cost should be minimal
compared to a large-repo task.)

## Was TDD useful? Yes — with one caveat.

What worked:

1. **The test list forced spec clarity before code.** Writing TESTS.md first
   surfaced the edge cases explicitly (empty decks, tied cards awarding no
   points, the T/J/Q/K ranking boundary) instead of discovering them later.
2. **Real RED phases caught real mistakes.** Cycle 1's red proved the module
   didn't exist; cycle 2's red caught that the minimal implementation returned
   "Tie" for a Josh win. Each red→green step took seconds (jest runs in ~0.1 s),
   which is exactly the fast feedback loop an agent thrives on.
3. **Separate red/green/refactor commits made the process auditable.** The
   history is a faithful record of the design decisions, and TESTS.md as a
   living document kept plan and progress in sync.

The caveat — and the most interesting finding:

4. **Cycles 3–6 had no red phase.** The cycle-1 implementation was already
   general enough (rank table + compare loop), so four tests went green
   immediately. When an agent writes general code early, TDD's value shifts from
   *driving the design* to *locking the spec as executable documentation*. The
   tests still earned their keep as regression safety, but they no longer
   steered. If an agentic workflow wants the full TDD benefit, it must keep the
   discipline of writing each test before the code that satisfies it — otherwise
   it silently degenerates into test-after.

Verdict: TDD is useful for agentic development, primarily as a spec-clarification
and safety-net tool. Its design-driving power depends on maintaining the honest
red→green→refactor rhythm, which an agent can slip out of by over-generalizing.