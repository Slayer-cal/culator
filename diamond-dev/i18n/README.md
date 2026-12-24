# SLGG V1.6 DEV internationalization — EN beta
2026-12-25. Scope: diamond-dev only. This is an incremental localization, not a finished English release.

## Design
- Runtime messages are separated from calculations; Korean remains canonical for data, API routes, persistence, and IDs. Language preference is stored as slgg-language; no other storage values are modified by the module.
- English-facing labels and matching dynamic result text are translated in scoped presentation areas. Unknown strings remain Korean. Form values, select options, user-created content, FAQ bodies and separate guide pages are deliberately not globally rewritten.
- Search keeps Korean category identifiers in data-category and converts recognized English terms/aliases to canonical query terms. Search works in both languages. English deck titles entered by users and untranslated text are not guaranteed to match.
- Language switch uses KO / EN buttons, browser-language initial default, local storage, and document lang. No external translation service.
- The CSS uses the existing champagne-gold palette.

## Evidence and term status
- Patch notes (archived community mirror of English notes): https://sites.google.com/view/slayerlegends/patch-notes — Promotion, Skill Stones, Skill Mastery, Growing Knowledge, Death Strike, Training Cave.
- Publisher App Store version history: https://apps.apple.com/us/app/slayer-legend/id1635712706 — Karma, Bond of Friendship, Companion Advancement.
- Master Optimizer 1.7.3, user-supplied workbook (copy 5), home worksheet — Skill Mastery, Memory Tree, Constellations, Proficiency, Familiars, Skill Refinement, Black Orb, Enhance Cube Optimizer, Stage Farming Optimizer, Spirit Calculator.
- https://viltho.dev/guides/how-to-use-the-analyzer and https://viltho.dev/guides/skills — terminology corroboration and separation of skill systems.
- https://slayerlegend.wiki/database/skills and https://slayerlegend.wiki/spirits/information — skill and spirit names; cached search excerpts were accessible, direct spirit page retrieval failed.
- https://www.reddit.com/r/SlayerLegend/comments/1enm7ng — Forest of Circulation (dungeon) is distinct from Fountain of Circulation (spirit synchronization). FoC is an intentionally supported shorthand; Fountain is not routed to the forest.
- https://www.reddit.com/r/SlayerLegend/comments/1oenl9e — community usage of immo/c19, cubes, spirit names, farming and Master Optimizer.
- Discord: https://discord.gg/slayerlegend, public community link verified via https://www.reddit.com/r/SlayerLegend/comments/15a9bj4; channel messages not verified.
- Existing SLGG deckKo and rankNames mappings provide skill and promotion translations. They are not independent official verification.

## Unverified / provisional
Ancient, Legacy, spirit names not explicitly cross-checked in the English client (including Veil/Leo), Dimensional Rift, Attribute Stones, Light Shards, newly added skill names and community abbreviations are provisional. FS/HFS/PS/GS/SM/DS/RL/LS are search conveniences, not claims of universal community convention. Do not use translation labels to infer game formulas.
SLGG feature names (Growth Tools, My Income, Recommended Builds etc.) are product copy, not in-game terminology.

## Tests
Run: node diamond-dev/i18n/runtime.test.cjs
- Syntax checked all 31 inline scripts in modified index and the runtime.
- Unit assertions cover FoC vs Fountain, skill search, alias normalization, Korean fallback, numeric dynamic result and whitespace.
- PC/mobile and dark/light browser test attempted but Chromium executable was unavailable in this executor. No claim of actual rendering, access gate behavior, storage persistence in browser or calculator regression testing.
- Long guides, FAQ answers, individual calculator forms/results, user content, external/iframe pages and full search deck regression still require translation and verification before production. No live deploy.
