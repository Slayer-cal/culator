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

## 2026-12-25 — source-backed dictionary expansion

Source groups in runtime.js (gameGlossary):
- skills: 46 base names matched against the existing SLGG skillKo table and Slayer Legend Wiki (https://slayerlegend.wiki/database/skills). Lightning Body corrects the former SLGG Thunder God display; Fire Slash and Flame Slash are different skills. Newer skills in existing SLGG data beyond these 46 are not promoted to verified names.
- passives: 36 companion passives matched by companion and order against Master Optimizer 1.7.3 (user-supplied copy 5, companion table, rows shown around 410–474 in the extracted workbook), and SLGG guide-search-data.js.
- spirits: 12 base names cross-checked in Master Optimizer and Wiki; Herh and Zappy (제피) use the source spellings. Leo and Veil are corroborated by community posts, not independently verified in the English client.
- familiars: 12 names matched against the same workbook (extracted rows 665–696) and existing SLGG catalog. Single-syllable Korean names are translated only in the familiar preview and the explicit numeric-value familiar picker; they must not enter the generic dictionary. HI-KU-NA and PE-PO-RU are search conveniences; PE-PO-RU is not independently verified as an official name.
- soulWeapons: 91 current SLGG records (Stage 80–1880) matched by exact stage and color to the workbook Equipment Data table (extracted rows 8682–8791). Workbook spellings, including FightingWill and Silence 1840, are retained; these are workbook-backed, not verified in the client. Soul display uses stage IDs, so companion Fortitude and soul Grit (both 투지) do not collide. Existing weaponData and saved goal Korean strings are unchanged. The source table also contains newer stages outside current SLGG coverage; no game data added for them.
- content: dungeon names cross-referenced against the Wiki/public guides/English community. Mana Altar, Soul Marble, Familiar Proficiency and Element Stones are workbook terms. Attribute Stones appears in the Wiki and remains a search alias; preferred client wording not yet verified. Forest of Circulation (FoC) and Fountain of Circulation remain separate. AFS/AHFS map to the base skill for search, not an awakening-only filter.

Additional reference: https://docs.google.com/spreadsheets/d/1iqvDolfcbcMV6tbfOQRqAoFu0PggE1NwX0W6SggXOu8/view (public Master Game Document landing page only; full worksheets were not accessible). Direct Discord channel messages remain unverified. No official English-client extraction was performed. Source-backed names should not be described as official until checked against the client or publisher notes.

Implementation: contextual familiar labels and soul-weapon selector/cards/result title and engraving dialog names now use the dictionary. The soul page listens to same-origin language preference changes and updates visible names without changing form values or recalculating. Other soul page prose and independent pages are not fully localized. Generic search recognizes the added skills, passive/content terms and community aliases; no guarantee of exhaustive search across contextual familiar/soul names. Source comments and this document distinguish the older provisional labels from this expansion.

Automated checks: node diamond-dev/i18n/runtime.test.cjs passed; all 91 stage/color identities and 12 familiar mappings checked, 118 general glossary labels checked, FoC/Fountain separation and skill aliases checked. Three soul-page inline scripts and runtime syntax checked. Original embedded weaponData and persisted goal construction compared unchanged. No browser rendering, actual-theme, interaction or numeric calculation regression test run for this expansion. No main merge or live release.


## Expanded EN beta — presentation coverage and feedback readiness (2026-12-25)
- 2,001 exact translation keys in runtime.js, up from 479; 53 prior search aliases retained. Presentation dictionary is separate from persistent Korean data. Added 1,522 net keys for main navigation/settings, release notes, calculation assumptions, calculator inputs/results, FAQ entries and independent pages.
- Opt-in pages: main, Soul Weapon, Black Orb, Combat Lab, Feather Growth, Academy, Promotion Navigator, Feedback. Embedded pages follow the parent's persisted locale. Direct pages with a header can mount their own toggle. Feedback posts, editable content, user-defined goal names/routes/notes are intentionally not translated. English FAQ search matches Korean canonical and translated question/answer text.
- Audit: run `python diamond-dev/i18n/audit.py`. Static distinct Korean HTML text and label attributes per page: 1,007/1,015 resolve without Korean (99.2%). Remaining eight are weekday/time/conjunction fragments, handled contextually rather than globally. This is NOT an overall runtime translation percentage. Academy contains substantial JavaScript-rendered guide material; dynamic strings, generated cards, variable messages, user-generated text, and external/community integrations are not measured by this audit. Unmatched text remains in Korean; no fake translation or changes to calculations.
- UI copy and package labels are descriptive SLGG English translations, not a claim of official game-client strings. Provisional terminology is still subject to English-player feedback. The 4/18 farming labels refer to monster count, not hourly duration.
- Tests: runtime.test.cjs passed (including 91 stage/color matches, contextual names, FoC/Fountain distinction, FAQ English search and numeric templates); syntax checked 57 inline scripts across eight HTML pages including feedback ES module (31+3+4+2+6+7+2+2), plus runtime and FAQ script. Soul weapon embedded data SHA-256 unchanged. Existing formula source was not intentionally altered; manual goal display and canonical-text checks are presentation-only changes. Real browser test attempted; installed Chromium wrapper failed because executable /usr/lib/chromium/chromium is absent. PC/mobile, dark/light, interaction, cross-frame persistence and calculator numeric regression are not verified.
- Development branch only. No production deployment, no main merge. The next release gate is actual browser and calculator regression testing, plus long generated content and feedback-driven terminology verification.

