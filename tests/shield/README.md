# Scam Shield tests

- `npm test` runs every message test in a few seconds. A scam called "No obvious warning signs" always fails the test.
- `npm run test:pictures` draws the messages as phone screenshots, uploads each one to the real page in Chrome, and marks what it read and decided (about 2 minutes). Run it after changing `ocr.ts` or `screenshot.ts`. It needs `npm run build` first.
- `cases.ts` holds the messages. They are reproductions with invented names, numbers and links, not messages from real people.

## Results on 31 December 2026

| `CHECK`: 46 messages the checker had never seen | Before | After |
|---|---|---|
| Scams caught, as text (24) | 8 | 22 |
| Scams caught, as screenshots (24) | 6 | 22 |
| Scams called "no obvious warning signs", as screenshots | 12 | 0 |
| Ordinary messages wrongly flagged (16) | 1 as text, 1 as screenshots | 2 as text, 2 as screenshots |

The team wrote both the examples and the exam, so real-life results will differ. The exam is small: treat these as a guide, not a promise.
