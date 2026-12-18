# Money Multiverse (future feature: not live yet)

A branching story: follow a fictional Malaysian university student through one month.
Choices about social spending, instalments, allowance, surprises, saving and scams change
their remaining money, savings and monthly commitments.

**Status:** groundwork only. Story format, engine and tests are ready. No page or route uses it,
so visitors can't see it. To launch it later:

1. Write the full story in `story.ts` (or add more stories with the same `Story` type).
2. Build `src/pages/Multiverse.tsx` that renders `currentNode()` and calls `choose()`.
3. Add the route in `src/App.tsx`, `'multiverse'` to `STATIC_ROUTES` in `src/data/nav.ts`, and a nav link.
4. Run `npm test`. `tests/multiverse.test.ts` checks that every story path reaches an ending.

## Files

- `types.ts`: `Story`, `StoryNode`, `Choice`, `Effects` and `PlayerState`
- `engine.ts`: pure functions `startStory`, `currentNode`, `choose`, `validateStory` (no React, no storage)
- `story.ts`: a short sample story, *Aina’s Month*, for testing the engine

## Rules for writing stories

- All amounts are fictional and illustrative. Don’t present official rates or rules unless they’re
  verified and cited.
- Consequences explain trade-offs. Never label the player as irresponsible.
- Every choice needs a `feedback` line that teaches something.
