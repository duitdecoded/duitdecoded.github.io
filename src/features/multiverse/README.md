# Money Multiverse

A branching month in the life of a fictional student. The page is `src/pages/Multiverse.tsx`.

- `story.ts`: the story. Edit text, prices, choices and endings here.
- `engine.ts`: rules (pure functions). Balances never go below zero: a choice the player can't afford is shown but disabled.
- `types.ts`: what each field means.

## Editing the story
1. Each moment is a node with a `day`, `text` and `choices`. Every choice needs `feedback` and a `next` node.
2. Always include at least one choice that costs nothing, so nobody gets stuck.
3. Explain consequences. Never judge the player or label them.
4. If you change choices a lot, change `DEVICE_KEYS.multiverse` in `src/lib/storage.ts` to a new version. Old saves are also trimmed automatically.
5. Run `npm test`. It walks every possible path and checks that all endings can be reached.
