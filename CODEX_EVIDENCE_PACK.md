# BhavSetu · Project Evidence Pack

## Project Overview & Live Links

[Public repository](https://github.com/Chyaitanya12/Bhavsetu) · [Live demo](https://bhavsetu-olive.vercel.app) · [Release v1.0.0](https://github.com/Chyaitanya12/Bhavsetu/releases/tag/v1.0.0)

BhavSetu is a local-first vegetable price dashboard for Nanded, Maharashtra. It supports English (EN), Hindi (HI) and Marathi (MR). The selector covers 23 markets across two main mandis, six city markets and 15 nearby taluka markets. The seed data covers seven commodities. The static app uses bundled JSON and versioned browser storage and requires no paid APIs or backend secrets.

**Sample data only.** Prices are dated snapshots. Trends are simulated, and the three seller profiles are fictional. Confirm prices and availability independently. The app does not process payments or confirm orders.

- **Price comparison.** The 14 quotes marked `Reference data` cover Itwara retail prices from 28 December 2026 and Hadgaon (Tamsa) wholesale prices from 22 December. The markets and dates differ, so the board shows `Comparable pairs: 0` and `Average markup: N/A`. Converting ₹2,000/quintal to ₹20/kg standardizes the unit without removing those differences.
- **Basket and trends.** The basket preserves quantities across reloads when storage is available. Savings use comparable items only. The separate 7/30-day trend series carry the `synthetic_demo` flag, displayed as “Demo data” in English.
- **Seller enquiries.** Buyers can copy a localized slip or open `https://wa.me/?text=` with the draft encoded once, including Devanagari. The buyer chooses the recipient in WhatsApp. Never message demo contacts.
- **Local management.** Admin, Vendor, Community and Import operate in the current browser. Community reports at or beyond ±60% of a positive baseline are flagged for review. Import previews require explicit confirmation.

## Development Workflow & PR History

GitHub published v1.0.0 on 2026-12-31 at 04:52:17 UTC. The tag and the checked branch `docs/evidence-pack` both resolve to [`7ce8963`](https://github.com/Chyaitanya12/Bhavsetu/commit/7ce89636fef4723874d8908e845098efae39eeab). File links refer to the release tag.

| Stage | PR and merge | Files | Outcome |
| --- | --- | --- | --- |
| Understand | [#1](https://github.com/Chyaitanya12/Bhavsetu/pull/1) → [`8201209`](https://github.com/Chyaitanya12/Bhavsetu/commit/8201209c55584a0d0aff948000742a33508bd41d) | [`docs/evidence-log.md`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md) · [`docs/spec.md`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/spec.md) | Day 1 examined two layout references and eight risks without changing files. The later written record describes why different market dates and units matter. |
| Plan | [#1](https://github.com/Chyaitanya12/Bhavsetu/pull/1) → [`8201209`](https://github.com/Chyaitanya12/Bhavsetu/commit/8201209c55584a0d0aff948000742a33508bd41d) | [`docs/spec.md`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/spec.md) · [`data/markets.json`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/data/markets.json) · [`data/rates-seed.json`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/data/rates-seed.json) | Defined four feature groups, three market tiers, source fields and expected behavior before scaffolding. |
| Build | [#2](https://github.com/Chyaitanya12/Bhavsetu/pull/2) → [`61aece4`](https://github.com/Chyaitanya12/Bhavsetu/commit/61aece476b994b3afde47d3d0f39ce83e88c4d4a) · [#3](https://github.com/Chyaitanya12/Bhavsetu/pull/3) → [`f7ebadf`](https://github.com/Chyaitanya12/Bhavsetu/commit/f7ebadfaecf2adba86e668673b155a49e0fd7cc1) · [#4](https://github.com/Chyaitanya12/Bhavsetu/pull/4) → [`bf77ee7`](https://github.com/Chyaitanya12/Bhavsetu/commit/bf77ee7475dd3171bc2554ef6dca610adaa0a60c) · [#5](https://github.com/Chyaitanya12/Bhavsetu/pull/5) → [`619bcd8`](https://github.com/Chyaitanya12/Bhavsetu/commit/619bcd8eb8a6819e3bb9d53497100aef391c40e0) · [#6](https://github.com/Chyaitanya12/Bhavsetu/pull/6) → [`41dfc0f`](https://github.com/Chyaitanya12/Bhavsetu/commit/41dfc0fdc2fc0668dc971f5866c51555473747cf) · [#7](https://github.com/Chyaitanya12/Bhavsetu/pull/7) → [`4a728b4`](https://github.com/Chyaitanya12/Bhavsetu/commit/4a728b4154eb2cac415ee5c50aed75624fe73df8) · [#8](https://github.com/Chyaitanya12/Bhavsetu/pull/8) → [`618640e`](https://github.com/Chyaitanya12/Bhavsetu/commit/618640eb1c69461720bde8e0057ccdd917063f61) | [`src/lib/schemas.ts`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/src/lib/schemas.ts) · [`src/i18n/index.ts`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/src/i18n/index.ts) · [`src/components/RateBoard.tsx`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/src/components/RateBoard.tsx) · [`src/components/ManagePage.tsx`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/src/components/ManagePage.tsx) | Connected validated data and translation helpers to the rate board, basket, trend chart, seller enquiries and four management tabs. |
| Test | [#3](https://github.com/Chyaitanya12/Bhavsetu/pull/3) → [`f7ebadf`](https://github.com/Chyaitanya12/Bhavsetu/commit/f7ebadfaecf2adba86e668673b155a49e0fd7cc1) · [#7](https://github.com/Chyaitanya12/Bhavsetu/pull/7) → [`4a728b4`](https://github.com/Chyaitanya12/Bhavsetu/commit/4a728b4154eb2cac415ee5c50aed75624fe73df8) · [#8](https://github.com/Chyaitanya12/Bhavsetu/pull/8) → [`618640e`](https://github.com/Chyaitanya12/Bhavsetu/commit/618640eb1c69461720bde8e0057ccdd917063f61) · [#11](https://github.com/Chyaitanya12/Bhavsetu/pull/11) → [`68561ef`](https://github.com/Chyaitanya12/Bhavsetu/commit/68561ef310c4de5982efa53651cae640e98413d5) | [`tests/i18n-parity.test.ts`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/tests/i18n-parity.test.ts) · [`tests/manage-ui.test.tsx`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/tests/manage-ui.test.tsx) · [`tests/csv-import-ui.test.tsx`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/tests/csv-import-ui.test.tsx) | Checked translations, storage recovery and preview-before-apply behavior. The release suite includes regression tests for the final audit fixes. |
| Review | [#4](https://github.com/Chyaitanya12/Bhavsetu/pull/4) → [`bf77ee7`](https://github.com/Chyaitanya12/Bhavsetu/commit/bf77ee7475dd3171bc2554ef6dca610adaa0a60c) · [#7](https://github.com/Chyaitanya12/Bhavsetu/pull/7) → [`4a728b4`](https://github.com/Chyaitanya12/Bhavsetu/commit/4a728b4154eb2cac415ee5c50aed75624fe73df8) · [#10](https://github.com/Chyaitanya12/Bhavsetu/pull/10) → [`2cb3e45`](https://github.com/Chyaitanya12/Bhavsetu/commit/2cb3e457a62d815a3c26b7045b2c60bf11b90caf) · [#11](https://github.com/Chyaitanya12/Bhavsetu/pull/11) → [`68561ef`](https://github.com/Chyaitanya12/Bhavsetu/commit/68561ef310c4de5982efa53651cae640e98413d5) | [`AGENTS.md`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/AGENTS.md) · [`docs/evidence-log.md`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md) · [`tests/rate-board.test.tsx`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/tests/rate-board.test.tsx) | Traced stale badges, keyboard focus and baseline errors from audit entries to corrective commits. |
| Document | [#10](https://github.com/Chyaitanya12/Bhavsetu/pull/10) → [`2cb3e45`](https://github.com/Chyaitanya12/Bhavsetu/commit/2cb3e457a62d815a3c26b7045b2c60bf11b90caf) · [#13](https://github.com/Chyaitanya12/Bhavsetu/pull/13) → [`7ce8963`](https://github.com/Chyaitanya12/Bhavsetu/commit/7ce89636fef4723874d8908e845098efae39eeab) | [`README.md`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/README.md) · [`docs/screenshots/home-mr-mobile.png`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/screenshots/home-mr-mobile.png) | Added setup and demo guidance, five screenshots and public links. |
| Ship | [#12](https://github.com/Chyaitanya12/Bhavsetu/pull/12) → [`336478e`](https://github.com/Chyaitanya12/Bhavsetu/commit/336478e7faf7155c05a6e74c921a562850e70efb) · [#13](https://github.com/Chyaitanya12/Bhavsetu/pull/13) → [`7ce8963`](https://github.com/Chyaitanya12/Bhavsetu/commit/7ce89636fef4723874d8908e845098efae39eeab) | [`vercel.json`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/vercel.json) · [`README.md`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/README.md) | Added the SPA fallback for direct loads of `/manage`. Tagged and published the screenshot and README merge. |
| Automate | [#9](https://github.com/Chyaitanya12/Bhavsetu/pull/9) → [`c48d94b`](https://github.com/Chyaitanya12/Bhavsetu/commit/c48d94b5a4e00c71964a24b6b758b8cbccecd61a) | [`.github/workflows/ci.yml`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/.github/workflows/ci.yml) · [`.agents/skills/bhavsetu-data-i18n-guard/SKILL.md`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/.agents/skills/bhavsetu-data-i18n-guard/SKILL.md) | Put the full check in GitHub Actions and captured repeatable data and translation checks in a project skill. |

### PR and commit ledger

The initial commit [`9831459`](https://github.com/Chyaitanya12/Bhavsetu/commit/983145962dc29f2b9e17a01a37e8461d8836134a), 27 branch commits and 13 merges account for all 41 reachable commits. GitHub reported all 13 PRs merged. Git recorded the initial commit at 2026-12-29T10:57:07Z. Branch commit times below are committer timestamps in UTC. GitHub supplied the merge times.

| PR | Change | Branch commits and UTC times | Merge | Merged UTC |
| --- | --- | --- | --- | --- |
| [#1](https://github.com/Chyaitanya12/Bhavsetu/pull/1) | Week 1 Understand & Plan — Spec, AGENTS.md, and Seed Schemas | [`7debf7c`](https://github.com/Chyaitanya12/Bhavsetu/commit/7debf7c055154c8cdf171db8a3ed14a7f80b2bc0) 2026-12-29T11:10:07Z<br>[`dc175ab`](https://github.com/Chyaitanya12/Bhavsetu/commit/dc175ab5e66b13d635909f1f2ffd5615039c888c) 2026-12-29T11:13:07Z<br>[`f2c7ae1`](https://github.com/Chyaitanya12/Bhavsetu/commit/f2c7ae1c3acffb6e685a3e4871cf8577cbd22944) 2026-12-29T11:21:20Z<br>[`381ca66`](https://github.com/Chyaitanya12/Bhavsetu/commit/381ca667e0dc3fa46ba7a5d88187e87efd059f62) 2026-12-29T11:39:48Z<br>[`f943abf`](https://github.com/Chyaitanya12/Bhavsetu/commit/f943abfcf556a9c6f0de293dc5d1091a5894ff79) 2026-12-29T11:54:13Z | [`8201209`](https://github.com/Chyaitanya12/Bhavsetu/commit/8201209c55584a0d0aff948000742a33508bd41d) | 2026-12-29T11:56:56Z |
| [#2](https://github.com/Chyaitanya12/Bhavsetu/pull/2) | Scaffold Vite + React + TS + Tailwind + Zod & Seed Tests | [`a1b9d20`](https://github.com/Chyaitanya12/Bhavsetu/commit/a1b9d20c221593d26a2fda774f409f2767e43afb) 2026-12-29T12:12:09Z | [`61aece4`](https://github.com/Chyaitanya12/Bhavsetu/commit/61aece476b994b3afde47d3d0f39ce83e88c4d4a) | 2026-12-29T12:16:36Z |
| [#3](https://github.com/Chyaitanya12/Bhavsetu/pull/3) | Trilingual i18n (en/hi/mr), Language Toggle & Parity Tests | [`713028f`](https://github.com/Chyaitanya12/Bhavsetu/commit/713028ff7c75867045669ac97dcebbf664274f89) 2026-12-29T12:25:25Z<br>[`d2ab5b2`](https://github.com/Chyaitanya12/Bhavsetu/commit/d2ab5b256c055d6f0dffad4d7de9d2516c4078f7) 2026-12-29T12:32:40Z | [`f7ebadf`](https://github.com/Chyaitanya12/Bhavsetu/commit/f7ebadfaecf2adba86e668673b155a49e0fd7cc1) | 2026-12-29T12:34:49Z |
| [#4](https://github.com/Chyaitanya12/Bhavsetu/pull/4) | Pricing Logic, 3-Tier Market Selector, KPI Summary & Rate Cards (F1) | [`a8fe672`](https://github.com/Chyaitanya12/Bhavsetu/commit/a8fe6729addc6791a5759d5d1fdc571c44378f60) 2026-12-29T14:26:03Z<br>[`bc9af17`](https://github.com/Chyaitanya12/Bhavsetu/commit/bc9af176a6e5ee4f040cd0dd47e99afbbcd8d98d) 2026-12-29T14:44:04Z<br>[`bbf2152`](https://github.com/Chyaitanya12/Bhavsetu/commit/bbf2152df4698add07e529fef35bd1617d3a14c6) 2026-12-29T14:47:14Z | [`bf77ee7`](https://github.com/Chyaitanya12/Bhavsetu/commit/bf77ee7475dd3171bc2554ef6dca610adaa0a60c) | 2026-12-29T14:49:57Z |
| [#5](https://github.com/Chyaitanya12/Bhavsetu/pull/5) | Household Basket Calculator & 7/30-Day Trend Chart (F2) | [`e9b0cfe`](https://github.com/Chyaitanya12/Bhavsetu/commit/e9b0cfe40ce14ece1284d5b22794db7cc931418c) 2026-12-29T14:58:00Z<br>[`25bd4e1`](https://github.com/Chyaitanya12/Bhavsetu/commit/25bd4e15e8763aca7d138cbafd88dfe63cdd1519) 2026-12-29T15:11:01Z | [`619bcd8`](https://github.com/Chyaitanya12/Bhavsetu/commit/619bcd8eb8a6819e3bb9d53497100aef391c40e0) | 2026-12-29T15:13:25Z |
| [#6](https://github.com/Chyaitanya12/Bhavsetu/pull/6) | Demo Vendor Directory & Trilingual WhatsApp Order Slip (F3) | [`fcde5ee`](https://github.com/Chyaitanya12/Bhavsetu/commit/fcde5eeb7c7caf66d55a67acc484e9f38a2322ad) 2026-12-29T15:20:27Z<br>[`9aa1e95`](https://github.com/Chyaitanya12/Bhavsetu/commit/9aa1e959349a08bfe709845a4b2f2abe88bed7fb) 2026-12-30T05:38:59Z | [`41dfc0f`](https://github.com/Chyaitanya12/Bhavsetu/commit/41dfc0fdc2fc0668dc971f5866c51555473747cf) | 2026-12-30T05:40:46Z |
| [#7](https://github.com/Chyaitanya12/Bhavsetu/pull/7) | Storage Envelope, Outlier Rules, Safe CSV Export & /manage Tabs 1–3 (F4 Part 1) | [`192f0a3`](https://github.com/Chyaitanya12/Bhavsetu/commit/192f0a3e9a65e876fafcfa1b727ce16339259703) 2026-12-30T05:45:30Z<br>[`3ff28d4`](https://github.com/Chyaitanya12/Bhavsetu/commit/3ff28d48ba7b6b82ccc9a708c7d29d868c4ceb4d) 2026-12-30T05:54:10Z<br>[`a20536b`](https://github.com/Chyaitanya12/Bhavsetu/commit/a20536b08fd1837893051317c349491566c64f1f) 2026-12-30T06:02:34Z<br>[`baa87b0`](https://github.com/Chyaitanya12/Bhavsetu/commit/baa87b0409b2a9e6cafeb608ba53f82f74f8e413) 2026-12-30T06:05:21Z | [`4a728b4`](https://github.com/Chyaitanya12/Bhavsetu/commit/4a728b4154eb2cac415ee5c50aed75624fe73df8) | 2026-12-30T06:05:52Z |
| [#8](https://github.com/Chyaitanya12/Bhavsetu/pull/8) | CSV & Published Google Sheet Preview-Before-Apply Import (F4 Part 2) | [`2b0f3ac`](https://github.com/Chyaitanya12/Bhavsetu/commit/2b0f3ac62feeb428d18af00e1df444de12f3fabc) 2026-12-30T13:55:23Z<br>[`63921d0`](https://github.com/Chyaitanya12/Bhavsetu/commit/63921d056953a71cb90357efd28c7f382b03eacd) 2026-12-30T14:03:05Z | [`618640e`](https://github.com/Chyaitanya12/Bhavsetu/commit/618640eb1c69461720bde8e0057ccdd917063f61) | 2026-12-30T14:04:47Z |
| [#9](https://github.com/Chyaitanya12/Bhavsetu/pull/9) | GitHub Actions CI Workflow & BhavSetu Codex Skill (Automate) | [`30993a4`](https://github.com/Chyaitanya12/Bhavsetu/commit/30993a44405b4fbd1462887f647f6a6aa74f1c59) 2026-12-30T14:07:04Z | [`c48d94b`](https://github.com/Chyaitanya12/Bhavsetu/commit/c48d94b5a4e00c71964a24b6b758b8cbccecd61a) | 2026-12-30T14:08:53Z |
| [#10](https://github.com/Chyaitanya12/Bhavsetu/pull/10) | Release-Ready README, Secret/PII Audit & Accessibility Check | [`3e71394`](https://github.com/Chyaitanya12/Bhavsetu/commit/3e71394d670c6bb356fede5c4510cf65d70d3d90) 2026-12-30T14:14:24Z<br>[`5a336d6`](https://github.com/Chyaitanya12/Bhavsetu/commit/5a336d68ff387de4abeab9599423d34ae4a01b2d) 2026-12-30T14:16:40Z | [`2cb3e45`](https://github.com/Chyaitanya12/Bhavsetu/commit/2cb3e457a62d815a3c26b7045b2c60bf11b90caf) | 2026-12-30T14:18:16Z |
| [#11](https://github.com/Chyaitanya12/Bhavsetu/pull/11) | Two P1 and four P2 audit fixes | [`eb46114`](https://github.com/Chyaitanya12/Bhavsetu/commit/eb461144df108a60a49158bf2ae7041d96cbde43) 2026-12-30T14:39:32Z | [`68561ef`](https://github.com/Chyaitanya12/Bhavsetu/commit/68561ef310c4de5982efa53651cae640e98413d5) | 2026-12-30T14:41:06Z |
| [#12](https://github.com/Chyaitanya12/Bhavsetu/pull/12) | SPA rewrite in `vercel.json` for `/manage` | [`ac51576`](https://github.com/Chyaitanya12/Bhavsetu/commit/ac51576913035918a744c9f1f6791314b2eb3455) 2026-12-30T14:42:16Z | [`336478e`](https://github.com/Chyaitanya12/Bhavsetu/commit/336478e7faf7155c05a6e74c921a562850e70efb) | 2026-12-30T14:43:12Z |
| [#13](https://github.com/Chyaitanya12/Bhavsetu/pull/13) | `README.md` links and five PNG screenshots | [`47fdd08`](https://github.com/Chyaitanya12/Bhavsetu/commit/47fdd0834f2248ed49e8d31262a86eca894a39e9) 2026-12-31T04:50:15Z | [`7ce8963`](https://github.com/Chyaitanya12/Bhavsetu/commit/7ce89636fef4723874d8908e845098efae39eeab) | 2026-12-31T04:51:36Z |

## Tooling, Configuration & Code Review

| Capability | Purpose | Repository record |
| --- | --- | --- |
| [`AGENTS.md`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/AGENTS.md) | Keep pricing, privacy, translation and verification rules available across feature PRs. | **4,876 of 32,768 bytes** for the root file. `## Code Review Rules` defines P0–P2 and limits comments to changed files and direct effects. |
| [`.agents/skills/bhavsetu-data-i18n-guard/SKILL.md`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/.agents/skills/bhavsetu-data-i18n-guard/SKILL.md) | Reuse a concrete checklist when changes cross JSON, translations, pricing, storage or CSV. | Added in [`30993a4`](https://github.com/Chyaitanya12/Bhavsetu/commit/30993a44405b4fbd1462887f647f6a6aa74f1c59). This compilation used the skill's full checks. The reviewed logs contain no invocation counts. |
| `@codex review` | Request a second pass on a specific PR using its discussion. | GitHub records the requests below. No Codex response was recorded. |
| [`.github/workflows/ci.yml`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/.github/workflows/ci.yml) | Repeat the same checks on a clean runner with locked dependencies. | Node 22, `npm ci`, `npm run check`, read-only contents, 10-minute timeout and cancellation of superseded runs. |
| Optional `openai/codex-action@v1` | The static build and tests run without a model service or additional secrets. | Omitted from the repository workflow. No model service secret is needed by CI. |
| Scheduled Tasks | The bundled snapshots have no unattended refresh process. Checks on changes and manual dispatch cover this scope. | The workflow runs on pushes to main, PRs targeting main and manual dispatch. It has no schedule. |

### Review requests and actual responses

A live GitHub GraphQL query via `gh api` inspected all 13 PR bodies, conversation comments, submitted reviews and review threads. The request count uses exact `@codex review` comments. No PR body contained the command.

| PR | Requests | Request timestamps (UTC) | Codex replies | Codex reviews | Codex inline comments |
| --- | ---: | --- | ---: | ---: | ---: |
| [#1](https://github.com/Chyaitanya12/Bhavsetu/pull/1) | 2 | 2026-12-29T11:50:07Z<br>2026-12-29T11:50:28Z | 0 | 0 | 0 |
| [#2](https://github.com/Chyaitanya12/Bhavsetu/pull/2) · no request | 0 | No request | 0 | 0 | 0 |
| [#3](https://github.com/Chyaitanya12/Bhavsetu/pull/3) | 1 | 2026-12-29T12:34:19Z | 0 | 0 | 0 |
| [#4](https://github.com/Chyaitanya12/Bhavsetu/pull/4) | 1 | 2026-12-29T14:49:08Z | 0 | 0 | 0 |
| [#5](https://github.com/Chyaitanya12/Bhavsetu/pull/5) | 1 | 2026-12-29T15:12:52Z | 0 | 0 | 0 |
| [#6](https://github.com/Chyaitanya12/Bhavsetu/pull/6) | 1 | 2026-12-30T05:40:14Z | 0 | 0 | 0 |
| [#7](https://github.com/Chyaitanya12/Bhavsetu/pull/7) | 1 | 2026-12-30T06:03:47Z | 0 | 0 | 0 |
| [#8](https://github.com/Chyaitanya12/Bhavsetu/pull/8) | 1 | 2026-12-30T14:03:48Z | 0 | 0 | 0 |
| [#9](https://github.com/Chyaitanya12/Bhavsetu/pull/9) | 1 | 2026-12-30T14:08:37Z | 0 | 0 | 0 |
| [#10](https://github.com/Chyaitanya12/Bhavsetu/pull/10) | 1 | 2026-12-30T14:17:55Z | 0 | 0 | 0 |
| [#11](https://github.com/Chyaitanya12/Bhavsetu/pull/11) | 0 | No request | 0 | 0 | 0 |
| [#12](https://github.com/Chyaitanya12/Bhavsetu/pull/12) | 0 | No request | 0 | 0 | 0 |
| [#13](https://github.com/Chyaitanya12/Bhavsetu/pull/13) | 0 | No request | 0 | 0 | 0 |
| **Total** | **10** | **9 PRs with requests** | **0** | **0** | **0** |

The only other conversation comment was from Vercel on #13. GitHub returned zero submitted reviews and zero inline threads from any author. A request does not establish automated approval. The following findings come from the [project audit log](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md) and corrective changes.

### Audit reconciliation at v1.0.0

| Priority and finding | Disposition and related changes |
| --- | --- |
| P0 · Public Git author metadata | **Accepted risk.** The owner retained the existing identity in public history. The Day 5 entry records that decision. Identifying values are omitted. |
| P2 · Four specification ambiguities | [`381ca66`](https://github.com/Chyaitanya12/Bhavsetu/commit/381ca667e0dc3fa46ba7a5d88187e87efd059f62) clarified schedules, npm scripts, seed schemas and missing comparisons. |
| P1 · Reference data distorted community baselines | #7 [`baa87b0`](https://github.com/Chyaitanya12/Bhavsetu/commit/baa87b0409b2a9e6cafeb608ba53f82f74f8e413) kept seed rates out of accepted medians. Two ₹20 observations plus an ₹85 seed had caused a false +325% flag on an ₹85 report. With two local observations the seed remains a fallback. Three qualify for the median. |
| P2 · Keyboard focus after market reset | #10 [`5a336d6`](https://github.com/Chyaitanya12/Bhavsetu/commit/5a336d68ff387de4abeab9599423d34ae4a01b2d) restored focus and also fixed the date-field outlines. The log records retesting in all three languages. |
| P1 · Future CSV rows and prefilled WhatsApp recipient | #11 [`eb46114`](https://github.com/Chyaitanya12/Bhavsetu/commit/eb461144df108a60a49158bf2ae7041d96cbde43) excluded future observations before apply and removed recipient numbers from the handoff. See [`tests/csv-import-ui.test.tsx`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/tests/csv-import-ui.test.tsx) and [`tests/vendors-whatsapp-ui.test.tsx`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/tests/vendors-whatsapp-ui.test.tsx). |
| P2 · Four release findings | #11 [`eb46114`](https://github.com/Chyaitanya12/Bhavsetu/commit/eb461144df108a60a49158bf2ae7041d96cbde43) persisted basket quantities, replaced the old key on date edits, preserved fractional quintal quotes and refreshed badges at IST midnight. See [`tests/basket-trends-ui.test.tsx`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/tests/basket-trends-ui.test.tsx), [`tests/manage-ui.test.tsx`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/tests/manage-ui.test.tsx) and [`tests/rate-board.test.tsx`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/tests/rate-board.test.tsx). |
| Deployment · Direct SPA route | #12 [`ac51576`](https://github.com/Chyaitanya12/Bhavsetu/commit/ac51576913035918a744c9f1f6791314b2eb3455) added [`vercel.json`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/vercel.json). Direct Incognito access to the management form passed in this run. |

**Remaining limits.** No documented P1 or P2 above remains open. The P0 metadata decision stands. Older records cannot recover fractional endpoints that were never saved. Unverified weekly schedules and synthetic history remain explicit data limitations.

## Model & Effort Usage Log

The [development log](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md) records tasks, tools and outcomes. GitHub merge times and local test start times identify those events only. They do not establish session times or model settings.

| Task type | Context and verification | Model | Reasoning effort | Session timestamp | Token count |
| --- | --- | --- | --- | --- | --- |
| Documentation and renames | PR #13 limited the change to the README and five screenshots. File types, sizes and release links were checked during compilation. | Not recorded in repo logs | Not recorded in repo logs | Not recorded in repo logs | Not recorded in repo logs |
| Feature PRs | PRs #3–8 separated helpers and UI changes into small commits. The project guide calls for `npm run check` before merging non-documentation changes. Hosted checks began with #9. | Not recorded in repo logs | Not recorded in repo logs | Not recorded in repo logs | Not recorded in repo logs |
| Specifications and audits | The compact `AGENTS.md` defines review scope and priorities. Audits compared the specification, changed files and tests, including storage and CSV boundaries. | Not recorded in repo logs | Not recorded in repo logs | Not recorded in repo logs | Not recorded in repo logs |
| Evidence compilation | Cross-checked Git history, PR discussions, CI, the release and public routes. Repeated the full check and reconciled the per-file counts. | Not recorded in repo logs | Not recorded in repo logs | Not recorded in repo logs | Not recorded in repo logs |

### Recorded tasks, capabilities and outcomes

The repository contains 31 activity entries. Each row links to the source entry and summarizes the task and result at that stage. A single entry can cover several exchanges. No verbatim chat transcript or per-message usage export appears in the tracked history. The missing session fields in the table above apply to all 31 repository entries. A separate Codex app chronology follows. Dates retain the source’s event labels. Historical test counts describe the suite at that stage.

| Log entry | Recorded date | Surface and capability | Task summary | Recorded outcome |
| --- | --- | --- | --- | --- |
| [L7](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L7) · Day 1 — Understand | Not recorded in repo logs | Codex chat · Screenshot analysis and requirements review | Review two layout references, eight data risks and v1 assumptions | Analysis delivered without file edits. |
| [L8](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L8) · Day 2 — Plan + Spec | Not recorded in repo logs | Codex chat and terminal · Repository inspection, planning and documentation | Verify the branch and create only the approved ignore rules, specification and evidence log | `7debf7c` added the three requested files. |
| [L9](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L9) · Day 3 — Create and verify AGENTS.md | Not recorded in repo logs | Codex chat and terminal · Specification review, file creation and terminal verification | Create root contributor instructions and review rules from the v1 spec and PR-02 plan | `dc175ab` added the 4,876-byte guide. |
| [L10](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L10) · Day 4 — Create and validate seed data | Not recorded in repo logs | Codex chat and terminal · JSON generation and read-only Node.js validation | Create four `data/*.json` files with 23 markets, 7 commodities, 14 reference rates, 3 demo profiles and 90 synthetic trend points | `f2c7ae1` passed seven recorded checks. |
| [L11](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L11) · Review (Week 1 pre-PR audit) | Not recorded in repo logs | Codex chat and terminal · Read-only Git diff and history audit, JSON validation, privacy scan and documentation edits | Day 5 — Review eight changed files and three commits against the code review rules | `381ca66` clarified four P2 items. The owner accepted the metadata risk. |
| [L12](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L12) · Day 6 — Post-PR review | 2026-12-29 (PR opened) | GitHub and Codex terminal · GitHub CLI review and comment inspection | Check the outcome of both `@codex review` requests | `f943abf` recorded no review response. PR #1 merged at `8201209`. |
| [L13](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L13) · Day 7 — PR-02 preparation | Not recorded in repo logs | Codex chat and terminal · Git history inspection and seed schema review | Verify the PR-01 merge and review the bundled JSON fields for Zod validation | Verified the eight Week 1 files and the merge at `8201209`. |
| [L14](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L14) · Stage 3 — Build foundation | Not recorded in repo logs | Codex chat and terminal · Vite scaffolding, dependency installation, Zod schema development and Vitest validation | Set up React, strict TypeScript, Tailwind and ESLint. Validate all four seed files and infer domain types. | `a1b9d20` established the scaffold with 28 passing tests. |
| [L15](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L15) · Week 2 Day 3 — Build and test | Not recorded in repo logs | Codex chat and terminal · Translation, typed helpers and Vitest parity tests | Add English, Hindi and Marathi dictionaries and test key and placeholder parity, interpolation and fallback. | `713028f` had 116 keys per language at this stage. All 50 tests passed. |
| [L16](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L16) · Week 2 Day 4 — Build and test | Not recorded in repo logs | Codex chat, terminal and headless Chrome · React context, component tests and mobile browser checks | Connect the language toggle and localized shell. Validate saved preferences and handle storage failures. | `d2ab5b2` added the provider and switcher. All 57 tests passed. |
| [L17](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L17) · Week 2 Day 5 — Build and test | 2026-12-29 (commit) | Codex chat and terminal · TypeScript pricing helpers and Vitest unit tests | Add pure pricing, date, alias search, rate selection and KPI logic in `src/lib/pricing.ts`. | `a8fe672` added 33 pricing tests. All 90 tests passed. |
| [L18](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L18) · Week 2 Day 6 — Build and test | 2026-12-29 (commit) | Codex chat, terminal and headless Chrome · React components, localization, Vitest and responsive browser checks | Build the F1 Rate Board with 23 markets in three tiers, KPIs, multilingual search and dated comparison cards. | `bc9af17` added the board. All 107 tests passed. |
| [L19](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L19) · Week 2 Day 7 — Pre-PR review | 2026-12-29 | Codex chat, terminal and headless Chrome · Git diff review, privacy scan, build verification and 360px browser checks | Review all 12 files in `main..HEAD` against the code review rules at `bc9af17`. | Identified stale badges at midnight and lost keyboard focus on reset. |
| [L20](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L20) · Week 2 Day 7 — Closeout | 2026-12-29 (merge) | Codex chat and terminal · Git history verification | Verify the audit and merge commits in the history of PR-05. | Confirmed audit `bbf2152` and merge `bf77ee7`. |
| [L21](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L21) · Week 3 Day 1 — Build and test | 2026-12-29 (commit) | Codex chat and terminal · TypeScript helpers and Vitest unit tests | Calculate basket totals and comparable savings. Select and summarize 7-day and 30-day trend windows. | `e9b0cfe` added 19 tests. All 126 tests passed. |
| [L22](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L22) · Week 3 Day 2 — Build and test | 2026-12-29 | Codex chat, terminal and headless Chrome · React, Recharts, Vitest component tests and responsive browser checks | Add an in-memory basket that reprices on market changes and a localized synthetic price chart with summaries and an accessible daily table. | The basket and chart UI passed the 136-test suite. |
| [L23](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L23) · Week 3 Day 2 — Closeout | 2026-12-29 (merge) | Codex chat and terminal · Git history verification | Confirm the F2 UI commit and PR #5 merge. | Confirmed `25bd4e1` and merge `619bcd8`. |
| [L24](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L24) · Week 3 Day 3 — Build and test | 2026-12-29 (commit) | Codex chat and terminal · TypeScript helpers and Vitest | Validate demo contacts and stock, format localized order slips and test URL encoding. | `fcde5ee` added 30 WhatsApp tests. All 166 tests passed. |
| [L25](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L25) · Week 3 Day 4 — Build and test | 2026-12-30 | Codex chat, terminal and headless Chrome · React, Vitest and offline browser checks | Add filtered demo sellers, stock and fulfillment controls, localized previews, clipboard feedback and guarded WhatsApp links. | The seller UI passed the 180-test suite. |
| [L26](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L26) · Week 3 Day 4 — Closeout | 2026-12-30 (merge) | Codex chat and terminal · Git history verification | Confirm vendor UI and PR #6 merge. | Confirmed `9aa1e95` and merge `41dfc0f`. |
| [L27](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L27) · Week 3 Day 5 — Build and test | 2026-12-30 (commit) | Codex chat and terminal · TypeScript and Vitest | Add versioned storage, community outlier detection and safe CSV and JSON export. | `192f0a3` added the helpers. The log records 44 passing helper tests at closeout. |
| [L28](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L28) · Week 3 Day 6 — Build and test | 2026-12-30 (commit) | Codex chat, terminal and headless Chrome · React, History API and browser checks | Wire Home and Manage, local overrides, manual rates, vendor stock and community reports. | `3ff28d4` connected the first three tabs. All 224 tests passed. |
| [L29](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L29) · Week 3 Day 7 — Test and review | Not recorded in repo logs | Codex chat, terminal and headless Chrome · Vitest, Testing Library, Git diff review and offline browser checks | Test navigation, local overlays, downloads, reset, vendor updates, community flags, recovery and translations. Review main..HEAD. | The original audit had 240 passing tests. The median fix brought the total to 241. Two edit issues remained at this stage. |
| [L30](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L30) · Week 3 Day 7 — Closeout | 2026-12-30 (merge) | Codex chat and terminal · Git history verification | Confirm the audit, median fix and PR #7 merge. | Confirmed `a20536b`, median correction `baa87b0` and merge `4a728b4`. |
| [L31](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L31) · Week 4 Day 1 — Build and test | 2026-12-30 (commit) | Codex chat and terminal · TypeScript, Vitest and mocked fetch | Parse CSV, validate rows, guard published URLs and preview duplicate decisions. | `2b0f3ac` added 33 CSV tests. All 274 tests passed. |
| [L32](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L32) · Week 4 Day 2 — Build and test | Not recorded in repo logs | Codex chat, terminal and offline Chrome · React, Testing Library, Vitest and browser checks | Add trilingual file and published CSV previews, conversion consent, duplicate controls, explicit apply and clear. | The preview UI and four-tab navigation passed the 294-test suite. |
| [L33](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L33) · Week 4 Day 2 — Closeout | 2026-12-30 (merge) | Codex chat and terminal · Git history and test review | Confirm CSV helpers, import UI and four-tab navigation coverage in `tests/manage-ui.test.tsx`. | Confirmed `2b0f3ac`, `63921d0` and merge `618640e`. |
| [L34](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L34) · Week 4 Day 3 — Automate | Not recorded in repo logs | Codex chat and terminal · GitHub Actions and Codex skill authoring | Add `.github/workflows/ci.yml` and `.agents/skills/bhavsetu-data-i18n-guard/SKILL.md` for repository checks. | Added CI and the project skill. All 294 tests passed locally. |
| [L35](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L35) · Week 4 Day 3 — Closeout | 2026-12-30 (merge) | Codex chat, terminal and GitHub Actions · Git history and hosted CI verification | Confirm the workflow and skill landed on main. | Confirmed `30993a4` and merge `c48d94b`. |
| [L36](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L36) · Week 4 Day 4 — Document and pre-release audit | Not recorded in repo logs | Codex chat, terminal and offline Chrome · README rewrite, redacted scans, keyboard and contrast checks | Document setup, F1–F4, demo limits and automation. Leave deployment and release pending. | Recorded the privacy scan and 15 mobile views. Retested focus in three languages. All 294 tests passed. |
| [L37](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/evidence-log.md#L37) · Pre-release fixes and regression tests | Not recorded in repo logs | Codex chat and terminal · Vitest, Testing Library, fake timers and production build | Correct future dates, WhatsApp routing, basket storage, rate edits, quote precision and midnight refresh. | PR #11 fixed the two P1 and four P2 items. All 303 tests passed. |

The activity log ends with the pre-release corrections. For subsequent events, the Git and GitHub records establish the implementation and publication history. They do not identify which model or effort setting produced a change.

| Later work | Verified result | Source |
| --- | --- | --- |
| Deployment configuration | Added the SPA rewrite for direct route access. | [PR #12](https://github.com/Chyaitanya12/Bhavsetu/pull/12) |
| Release documentation | Added five screenshots, the live URL and release link. | [PR #13](https://github.com/Chyaitanya12/Bhavsetu/pull/13) |
| Publication | GitHub lists v1.0.0 as the latest stable release. | [Release record](https://github.com/Chyaitanya12/Bhavsetu/releases/tag/v1.0.0) |
| Evidence compilation | Reconciled the 31 log entries with commit history, checked GitHub discussions and CI, tested public access and repeated the local checks. | Verification results below |

### Codex app history · separate source

The Codex app returned one matching project thread and no matching archived threads on the queried host. This record covers **128 prior turns** from 2026-12-29 10:58:13 through 2026-12-31 05:13:29 UTC. It excludes the active compilation turn. The 31 repository entries above describe overlapping work and should not be added to the turn count.

| Source or measure | Observed value |
| --- | --- |
| Thread settings when read | Model `gpt-6.3-astra` · reasoning effort `medium` |
| Per-turn model and effort | Not recorded in repo logs. The app returned thread settings only. |
| Per-message timestamps and token counts | Not recorded in repo logs. The app provided turn boundaries but no per-message timing or token totals. |
| Turn status | 126 completed and 2 failed (61 and 115) |
| Message items | 131 user messages, 211 progress updates and 129 final-answer items |
| Tool records | 589 command executions, 79 file-change items and 29 MCP calls |

This is a public-safe summary of the visible exchanges. Each row combines the request and response activity for one turn. Multiple messages can occur in one turn, including clarification exchanges. A failed turn can contain a progress update without a final answer. GitHub records in the review section establish the number of posted requests independently of chat attempts.

**U / P / F** counts user messages, progress updates and final-answer items. **CLI**, **Edit** and **MCP** count command, file-change and connected-tool records. They describe recorded activity, including retries. They do not measure unique files changed, successful commands or token consumption. Times come from the app’s turn start and completion fields, shown in UTC to the second. Raw messages, commands, outputs, account identifiers and machine paths are omitted.

#### 2026-12-29 UTC

| Turn | Start–end UTC | Request | Response summary | U / P / F | Tools |
| ---: | --- | --- | --- | ---: | --- |
| 1 | 10:58:13–10:58:35 | Clone repository | Cloned BhavSetu and inspected its initial files and Git status. | 1 / 1 / 1 | CLI × 3 |
| 2 | 11:01:22–11:01:31 | Start Week 1 branch | Created docs/week1-spec-agents from main and checked the working tree. | 1 / 1 / 1 | CLI × 1 |
| 3 | 11:03:05–11:05:14 | Analyze requirements | Reviewed the two layout references, data risks and local-first assumptions. | 1 / 0 / 1 | — |
| 4 | 11:07:30–11:07:43 | Plan initial documentation | Outlined a three-file change and waited for approval. | 1 / 1 / 1 | CLI × 1 |
| 5 | 11:07:52–11:09:06 | Write approved documents | Created ignore rules, the specification and the evidence log. | 1 / 1 / 1 | CLI × 2 |
| 6 | 11:09:19–11:09:38 | Inspect initial files | Checked market coverage, public-safe content and the file list. | 1 / 1 / 1 | CLI × 1 |
| 7 | 11:10:02–11:10:12 | Commit initial documentation | Recorded 7debf7c and kept it local. | 1 / 1 / 1 | CLI × 1 |
| 8 | 11:11:23–11:12:11 | Create contributor guidance | Added AGENTS.md with commands, conventions and review priorities. | 1 / 1 / 1 | CLI × 3 |
| 9 | 11:12:28–11:12:53 | Verify guidance | Compared the guide with the specification and updated the activity log. | 1 / 1 / 1 | CLI × 2 |
| 10 | 11:13:02–11:13:12 | Commit guide and log | Recorded dc175ab. | 1 / 1 / 1 | CLI × 1 |
| 11 | 11:14:09–11:15:24 | Create seed data | Prepared markets, price references, fictional sellers and separate synthetic trends. | 1 / 2 / 1 | CLI × 3 |
| 12 | 11:15:39–11:16:24 | Validate seeds | Checked JSON, references, dates and placeholder contacts and updated the log. | 1 / 1 / 1 | CLI × 3 |
| 13 | 11:21:14–11:21:25 | Commit seeds | Recorded f2c7ae1 with the four seed files and log. | 1 / 1 / 1 | CLI × 1 |
| 14 | 11:21:42–11:23:13 | Audit Week 1 changes | Reviewed the branch against project rules and identified a metadata concern and documentation gaps. | 1 / 1 / 1 | CLI × 3 |
| 15 | 11:23:43–11:25:23 | Clarify approved changes | Asked which fixes were authorized and recorded the audit without applying pending fixes. | 1 / 1 / 2 | CLI × 4, Edit × 1 |
| 16 | 11:26:38–11:29:00 | Clarify the specification | Applied the four P2 clarifications and inspected commit metadata without rewriting history. | 1 / 2 / 1 | CLI × 5, Edit × 1 |
| 17 | 11:31:04–11:34:10 | Recheck Week 1 | Reported outstanding changes, metadata handling and publication status. | 1 / 2 / 1 | CLI × 7 |
| 18 | 11:34:31–11:34:50 | Summarize remaining work | Listed the documentation commit, identity decision and branch push. | 1 / 0 / 1 | — |
| 19 | 11:39:26–11:40:54 | Keep Git identity and publish | Committed the two documents as 381ca66. The push required a follow-up. | 1 / 2 / 1 | CLI × 8, MCP × 2 |
| 20 | 11:46:44–11:47:07 | Retry after sign-in | Reported the branch push succeeded. | 1 / 1 / 1 | CLI × 2 |
| 21 | 11:47:35–11:47:49 | Verify repository status | Located the working copy and confirmed the branch tracked its remote. | 1 / 1 / 1 | CLI × 2 |
| 22 | 11:48:12–11:48:46 | Request review on #1 | The first attempt failed because the PR was not open yet. | 1 / 1 / 1 | CLI × 4 |
| 23 | 11:49:04–11:49:18 | Repeat branch push | Confirmed the remote was up to date. | 1 / 1 / 1 | CLI × 1 |
| 24 | 11:49:19–11:50:13 | Open #1 | Created the specification and seed data PR. | 1 / 2 / 1 | CLI × 4 |
| 25 | 11:50:19–11:50:31 | Request review on #1 | Posted a review request on the open PR. | 1 / 1 / 1 | CLI × 1 |
| 26 | 11:50:55–11:51:48 | Check #1 responses | Found two requests and no submitted reviews or inline comments. Updated the log. | 1 / 2 / 1 | CLI × 4 |
| 27 | 11:53:57–11:54:46 | Finalize Week 1 notes | Recorded the accepted metadata risk and pushed f943abf. | 1 / 1 / 1 | CLI × 4 |
| 28 | 11:59:07–12:00:57 | Check the first merge | Verified 8201209, the Week 1 files and the scaffold prerequisites. | 1 / 1 / 1 | CLI × 5 |
| 29 | 12:01:52–12:02:24 | Record the first merge | Added the closeout and preparation entry for #2. | 1 / 1 / 1 | CLI × 2, Edit × 1 |
| 30 | 12:02:26–12:02:34 | Create scaffold branch | Started chore/scaffold-vite-zod from 8201209. | 1 / 1 / 1 | CLI × 1 |
| 31 | 12:02:43–12:03:34 | Plan the scaffold | Inspected contracts and proposed a foundation-only change. | 1 / 1 / 1 | CLI × 2 |
| 32 | 12:05:03–12:10:28 | Build the scaffold | Configured React, Vite, TypeScript, Tailwind, Zod and the first 28 tests. | 1 / 5 / 1 | CLI × 15, Edit × 2 |
| 33 | 12:12:52–12:14:01 | Plan localization | Inspected the scaffold and flagged the branch base before editing. | 1 / 2 / 1 | CLI × 4 |
| 34 | 12:17:22–12:17:36 | Verify updated base | Confirmed the merged scaffold at 61aece4 and deferred implementation. | 1 / 1 / 1 | CLI × 1 |
| 35 | 12:18:44–12:22:43 | Build translation helpers | Added three dictionaries, typed interpolation and parity tests. | 1 / 3 / 1 | CLI × 6, Edit × 4 |
| 36 | 12:27:28–12:31:23 | Connect localization to React | Implemented the provider, language controls, storage recovery and component tests. | 1 / 3 / 1 | CLI × 7, Edit × 3 |
| 37 | 12:31:38–12:32:04 | Preview the localized shell | Started the local development server. | 1 / 1 / 1 | CLI × 3 |
| 38 | 12:32:24–12:33:12 | Publish localization | Committed the UI work as d2ab5b2 and opened #3. | 1 / 1 / 1 | CLI × 4 |
| 39 | 12:34:10–12:34:24 | Request review on #3 | Posted the request in the PR discussion. | 1 / 1 / 1 | CLI × 1 |
| 40 | 12:34:29–12:35:06 | Merge #3 | Confirmed f7ebadf and updated main. | 1 / 1 / 1 | CLI × 2 |
| 41 | 12:40:23–12:40:34 | Repeat localization request | Stopped on the branch check because the work had already merged. | 1 / 1 / 1 | CLI × 1 |
| 42 | 12:41:27–13:40:20 | Build price helpers | Implemented markup, freshness, search and KPI logic with tests. | 1 / 4 / 1 | CLI × 12, Edit × 3 |
| 43 | 14:26:21–14:38:08 | Build the rate board | Added market selection, summaries, rate cards and localized controls. | 1 / 6 / 1 | CLI × 22, Edit × 12 |
| 44 | 14:44:16–14:46:49 | Audit the rate board | Reported the midnight refresh and keyboard-focus issues and updated the log. | 1 / 3 / 1 | CLI × 11, Edit × 1 |
| 45 | 14:47:03–14:48:03 | Publish the rate board | Committed the audit entry and opened #4. | 1 / 1 / 1 | CLI × 6, MCP × 1 |
| 46 | 14:48:59–14:49:24 | Request review on #4 | Verified the request was posted. | 1 / 1 / 1 | CLI × 2, MCP × 1 |
| 47 | 14:49:26–14:50:32 | Merge #4 | Confirmed bf77ee7 and updated main. | 1 / 2 / 1 | CLI × 6, MCP × 1 |
| 48 | 14:50:49–14:50:58 | Start basket work | Created feat/basket-trends. | 1 / 1 / 1 | CLI × 1 |
| 49 | 14:51:18–14:55:30 | Build basket and trend helpers | Implemented comparable totals and 7/30-day series selection with unit tests. | 1 / 4 / 1 | CLI × 8, Edit × 4 |
| 50 | 14:57:33–14:57:48 | Check basket helpers | Ran the project checks and inspected the working tree. | 1 / 1 / 1 | CLI × 1 |
| 51 | 14:57:51–14:58:06 | Commit helper changes | Recorded e9b0cfe. | 1 / 1 / 1 | CLI × 1 |
| 52 | 14:58:07–15:09:32 | Build basket and chart UI | Connected quantities, mismatch warnings, synthetic trends and component tests. | 1 / 7 / 1 | CLI × 23, Edit × 11 |
| 53 | 15:09:37–15:10:08 | Preview basket and trends | Started the local development server. | 1 / 1 / 1 | CLI × 4 |
| 54 | 15:10:33–15:11:42 | Publish basket and trends | Committed the UI and opened #5. | 1 / 2 / 1 | CLI × 8, MCP × 1 |
| 55 | 15:12:43–15:13:04 | Request review on #5 | Verified the request was posted. | 1 / 1 / 1 | CLI × 2, MCP × 1 |
| 56 | 15:13:10–15:13:46 | Merge #5 | Confirmed 619bcd8 and updated main. | 1 / 1 / 1 | CLI × 4, MCP × 1 |
| 57 | 15:13:48–15:14:00 | Start vendor work | Created feat/vendors-whatsapp. | 1 / 1 / 1 | CLI × 2 |
| 58 | 15:14:19–15:19:41 | Build order helpers | Added demo contact and stock validation, localized slip formatting and URL tests. | 1 / 5 / 1 | CLI × 14, Edit × 4 |
| 59 | 15:19:55–15:20:11 | Check order helpers | Ran the project checks and inspected pending files. | 1 / 1 / 1 | CLI × 1 |
| 60 | 15:20:14–15:20:34 | Commit order helpers | Recorded fcde5ee. | 1 / 1 / 1 | CLI × 2 |
| 61 | 15:20:36–15:29:12 | Build vendor UI | Reported mobile order-form adjustments in progress. The turn failed before a final reply. | 1 / 5 / 0 | CLI × 15, Edit × 9 |

#### 2026-12-30 UTC

| Turn | Start–end UTC | Request | Response summary | U / P / F | Tools |
| ---: | --- | --- | --- | ---: | --- |
| 62 | 05:32:12–05:37:18 | Resume vendor work | Completed the directory, order preview, tests and evidence update. | 1 / 3 / 1 | CLI × 14, Edit × 5 |
| 63 | 05:38:37–05:39:29 | Publish vendor features | Committed the UI and opened #6. | 1 / 1 / 1 | CLI × 6, MCP × 1 |
| 64 | 05:40:05–05:40:25 | Request review on #6 | Verified the request was posted. | 1 / 1 / 1 | CLI × 2, MCP × 1 |
| 65 | 05:40:29–05:41:07 | Merge #6 | Confirmed 41dfc0f and updated main. | 1 / 1 / 1 | CLI × 4, MCP × 1 |
| 66 | 05:41:08–05:41:18 | Start management work | Created feat/storage-manage-manual. | 1 / 1 / 1 | CLI × 1 |
| 67 | 05:41:31–05:44:45 | Build management helpers | Added versioned storage, outlier handling and safe export tests. | 1 / 4 / 1 | CLI × 5, Edit × 5 |
| 68 | 05:45:21–05:45:38 | Commit management helpers | Recorded 192f0a3. | 1 / 1 / 1 | CLI × 2 |
| 69 | 05:45:53–05:46:09 | Verify management helpers | Ran checks and inspected branch status. | 1 / 1 / 1 | CLI × 1 |
| 70 | 05:46:11–05:46:28 | Repeat helper commit | Confirmed the existing commit and avoided duplication. | 1 / 1 / 1 | CLI × 2 |
| 71 | 05:46:36–05:53:23 | Build management controls | Added client-side routing, three tabs and local data overlays. | 1 / 5 / 1 | CLI × 15, Edit × 10 |
| 72 | 05:53:58–05:54:16 | Commit management UI | Recorded 3ff28d4. | 1 / 1 / 1 | CLI × 3 |
| 73 | 05:58:04–05:58:14 | Verify branch history | Confirmed the management UI commit and working tree. | 1 / 1 / 1 | CLI × 1 |
| 74 | 05:58:44–06:02:00 | Test and audit management | Added integration coverage and reported a baseline defect and two editing issues. | 1 / 4 / 1 | CLI × 14 |
| 75 | 06:02:24–06:03:02 | Publish management tests | Committed a20536b and opened #7. | 1 / 1 / 1 | CLI × 6, MCP × 1 |
| 76 | 06:03:36–06:03:55 | Check audit entry and request review | Inspected the log and posted the request on #7. | 1 / 1 / 1 | CLI × 2, MCP × 1 |
| 77 | 06:03:56–06:04:44 | Correct the median | Excluded reference snapshots from accepted observations and tested the fallback. | 1 / 1 / 1 | CLI × 4, MCP × 1 |
| 78 | 06:05:12–06:05:37 | Publish median correction | Committed and pushed baa87b0. | 1 / 1 / 1 | CLI × 4, MCP × 1 |
| 79 | 06:05:39–06:06:11 | Merge #7 | Confirmed 4a728b4 and updated main. | 1 / 1 / 1 | CLI × 2, MCP × 1 |
| 80 | 13:50:41–13:51:09 | Start import work | Created feat/csv-sheet-import. | 1 / 1 / 1 | CLI × 2 |
| 81 | 13:51:26–13:54:35 | Build the CSV parser | Added parsing, published URL checks, duplicate detection and preview tests. | 1 / 4 / 1 | CLI × 6 |
| 82 | 13:54:45–13:55:00 | Verify import helpers | Ran the full checks and reviewed pending files. | 1 / 1 / 1 | CLI × 1 |
| 83 | 13:55:16–13:55:29 | Commit import helpers | Recorded 2b0f3ac. | 1 / 1 / 1 | CLI × 2 |
| 84 | 13:56:05–14:01:02 | Add the fourth tab | Asked about the three-tab test. The user deferred that change. Reported the new import UI and one test conflict. | 2 / 4 / 2 | CLI × 15 |
| 85 | 14:01:51–14:02:44 | Update navigation coverage | Checked all four tabs and wrapping, then reported 294 passing tests. | 1 / 1 / 1 | CLI × 3, Edit × 2 |
| 86 | 14:02:51–14:03:33 | Publish imports | Committed 63921d0 and opened #8. | 1 / 1 / 1 | CLI × 5, MCP × 1 |
| 87 | 14:03:36–14:04:00 | Request review on #8 | Posted the request in the PR discussion. | 1 / 1 / 1 | CLI × 1, MCP × 1 |
| 88 | 14:04:10–14:05:06 | Merge #8 | Confirmed 618640e and updated main. | 1 / 1 / 1 | CLI × 2, MCP × 1 |
| 89 | 14:05:10–14:05:27 | Start CI work | Created ci/automation-skill. | 1 / 1 / 1 | CLI × 1 |
| 90 | 14:05:31–14:06:49 | Build CI and the skill | Added the read-only workflow, data and translation checklist and evidence entry. | 1 / 2 / 1 | CLI × 5 |
| 91 | 14:06:51–14:07:35 | Publish automation | Committed 30993a4 and opened #9. | 1 / 1 / 1 | CLI × 6, MCP × 1 |
| 92 | 14:07:38–14:08:41 | Check CI and request review | Reported a passing check and posted the request on #9. | 1 / 1 / 1 | CLI × 2, MCP × 1 |
| 93 | 14:08:43–14:09:11 | Merge #9 | Confirmed c48d94b and updated main. | 1 / 1 / 1 | CLI × 2, MCP × 1 |
| 94 | 14:09:35–14:09:48 | Start release documentation | Created docs/readme-release-prep. | 1 / 1 / 1 | CLI × 1 |
| 95 | 14:10:06–14:14:09 | Audit and document the release | Requested and received approval for both focus fixes. Updated the README and log and retested accessibility. | 2 / 4 / 2 | CLI × 15, Edit × 1 |
| 96 | 14:14:13–14:14:50 | Publish release documentation | Opened #10 with the documentation commit. | 1 / 1 / 1 | CLI × 6, MCP × 1 |
| 97 | 14:15:38–14:15:54 | Check accessibility changes | Reviewed the three source files and ran the project checks. | 1 / 1 / 1 | CLI × 1 |
| 98 | 14:16:31–14:16:54 | Publish accessibility fixes | Committed and pushed 5a336d6. | 1 / 1 / 1 | CLI × 4, MCP × 1 |
| 99 | 14:16:56–14:17:59 | Check CI and request review | Reported a passing check and posted the request on #10. | 1 / 1 / 1 | CLI × 2, MCP × 1 |
| 100 | 14:18:04–14:18:33 | Merge #10 | Confirmed 2cb3e45 and updated main. | 1 / 1 / 1 | CLI × 2, MCP × 1 |
| 101 | 14:18:34–14:18:42 | Start deployment configuration | Created chore/vercel-spa-rewrite. | 1 / 1 / 1 | CLI × 1 |
| 102 | 14:18:45–14:19:08 | Prepare SPA routing | Added the Vercel fallback and checked the build. | 1 / 1 / 1 | CLI × 2 |
| 103 | 14:19:17–14:19:37 | Inspect main | Reviewed status, history, tags and contributor-guide size. | 1 / 1 / 1 | CLI × 1 |
| 104 | 14:24:32–14:29:42 | Audit release readiness | Reported completed features and outstanding fixes, deployment and release tasks. | 1 / 3 / 1 | CLI × 15 |
| 105 | 14:34:07–14:34:15 | Start the audit branch | Created fix/pre-release-audit and left the pending rewrite untracked. | 1 / 1 / 1 | CLI × 1 |
| 106 | 14:34:17–14:39:17 | Fix release defects | Addressed both P1 and all four P2 items. Reported 303 passing tests. | 1 / 4 / 1 | CLI × 21 |
| 107 | 14:39:21–14:41:16 | Publish and merge #11 | Pushed eb46114, checked CI and confirmed merge 68561ef. | 1 / 2 / 1 | CLI × 7, MCP × 1 |
| 108 | 14:42:04–14:43:19 | Publish and merge #12 | Isolated vercel.json, verified CI and confirmed merge 336478e. | 1 / 2 / 1 | CLI × 5, MCP × 1 |
| 109 | 16:48:01–16:49:04 | Prepare README links | Inspected screenshots, documented feature safeguards and flagged naming differences. | 1 / 3 / 1 | CLI × 9 |
| 110 | 16:51:48–16:52:17 | Recheck screenshots | Verified five local links and noted that the mobile capture showed English. | 1 / 1 / 1 | CLI × 2 |
| 111 | 16:53:02–16:54:11 | Refresh screenshot descriptions | Reviewed the five available images, captions and privacy checks. | 1 / 2 / 1 | CLI × 4 |
| 112 | 16:54:37–16:55:26 | Add Marathi mobile capture | Distinguished the new Marathi image from the English view and linked both. | 1 / 2 / 1 | CLI × 3 |
| 113 | 16:56:27–16:57:14 | Repair renamed links | Removed stale encoded spaces and flagged image format mismatches. | 1 / 2 / 1 | CLI × 3 |
| 114 | 17:00:00–17:00:09 | Verify PNG formats | Confirmed five genuine PNGs and checked folder size and branch. | 1 / 1 / 1 | CLI × 1 |
| 115 | 17:00:19–17:00:19 | Share folder and branch output | The turn failed with no assistant reply. | 1 / 0 / 0 | — |

#### 2026-12-31 UTC

| Turn | Start–end UTC | Request | Response summary | U / P / F | Tools |
| ---: | --- | --- | --- | ---: | --- |
| 116 | 04:46:52–04:47:00 | Repeat folder and branch output | Confirmed the screenshot folder was below the size limit and the branch matched #13. | 1 / 0 / 1 | — |
| 117 | 04:49:40–04:49:56 | Remove the obsolete JPEG | Confirmed removal and flagged the remaining stale README link. | 1 / 1 / 1 | CLI × 1 |
| 118 | 04:49:57–04:51:43 | Publish and merge #13 | Removed the stale link, verified five PNG references and confirmed merge 7ce8963. | 1 / 2 / 1 | CLI × 6, MCP × 1 |
| 119 | 04:51:49–04:52:24 | Publish v1.0.0 | Created the annotated tag and confirmed the public GitHub release. | 1 / 1 / 1 | CLI × 4 |
| 120 | 04:52:59–04:53:06 | Start the evidence branch | Created docs/evidence-pack at the release commit. | 1 / 1 / 1 | CLI × 1 |
| 121 | 04:53:13–04:56:51 | Compile the first pack and recheck images | Summarized repository evidence and confirmed the obsolete JPEG was absent. | 2 / 4 / 1 | CLI × 12 |
| 122 | 04:56:52–04:57:05 | Set the repository homepage | Updated and verified the Vercel homepage link on GitHub. | 1 / 1 / 1 | CLI × 1 |
| 123 | 04:57:08–04:57:31 | Recheck #13 | Confirmed the PR had merged and preserved the untracked evidence file. | 1 / 1 / 1 | CLI × 2 |
| 124 | 04:57:35–04:58:00 | Revise release notes | Updated the existing release text and preserved the tag. | 1 / 1 / 1 | CLI × 2 |
| 125 | 04:58:03–04:58:10 | Return to the evidence branch | Switched to the existing branch without replacing the pack. | 1 / 1 / 1 | CLI × 1 |
| 126 | 04:58:42–05:02:18 | Expand the evidence pack | Linked the workflow, commits and verification records and checked public Incognito access. | 1 / 3 / 1 | CLI × 10 |
| 127 | 05:06:06–05:08:10 | Reorganize project documentation | Rewrote the pack under six technical headings and marked missing session fields. | 1 / 2 / 1 | CLI × 15 |
| 128 | 05:11:16–05:13:29 | Expand repository activity coverage | Linked all 31 log entries and distinguished repository summaries from chat records. | 1 / 3 / 1 | CLI × 17 |

## Verification, CI, Screenshots & Safety

### Public deployment

Anonymous HTTPS requests returned **HTTP 200** and identical HTML for [Home](https://bhavsetu-olive.vercel.app) and [Manage](https://bhavsetu-olive.vercel.app/manage). Separate headless Chrome Incognito loads rendered the following without a login.

| Direct load | Rendered evidence |
| --- | --- |
| `/` | BhavSetu, seven vegetables with rates, household basket, onion trends and farmer/vendor directory |
| `/manage` | “Manage rates and listings”, four tabs, manual entry and export/reset controls |

The rewrite maps `/(.*)` to `/index.html`. The checks covered the rendered pages as well as the HTTP responses. They did not submit an order or change public data.

### Local verification

`npm run check` passed. TypeScript and ESLint completed without diagnostics. Vitest passed **303 of 303 tests in 13 files**, and Vite built 2,976 modules in 306 ms. The command output below omits the local working directory.

```text
npm notice run bhavsetu@0.0.0 check
npm notice run npm run typecheck && npm run lint && npm run test && npm run build
npm notice run bhavsetu@0.0.0 typecheck
npm notice run tsc --noEmit
npm notice run bhavsetu@0.0.0 lint
npm notice run eslint .
npm notice run bhavsetu@0.0.0 test
npm notice run vitest run

 RUN  v5.1.2


 Test Files  13 passed (13)
      Tests  303 passed (303)
   Start at  10:41:49
   Duration  2.93s (tests 46%, environment 25%, import 21%, setup 6%, transform 2%)

Environment  jsdom was created 13 times · 4.54s total, 25% of tracked time
             create it once per worker with pool: 'vmThreads' (keeps per-file isolation) or isolate: false (shares it across files)
             learn more: https://vitest.dev/guide/improving-performance#test-environments

npm notice run bhavsetu@0.0.0 build
npm notice run tsc -b && vite build
vite v8.4.6 building client environment for production...
transforming...
✓ 2976 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                      0.39 kB │ gzip:   0.26 kB
dist/assets/index-Nmc_hvB4.css      36.58 kB │ gzip:   7.33 kB
dist/assets/TrendPlot-Bv-fLwb6.js  395.05 kB │ gzip: 110.93 kB
dist/assets/index-DlZW91c_.js      498.72 kB │ gzip: 146.92 kB

✓ built in 306ms
```

A second run with `npm run test -- --reporter=verbose` supplied the per-file counts.

| Test file | Passed |
| --- | ---: |
| [`tests/basket-trends-ui.test.tsx`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/tests/basket-trends-ui.test.tsx) | 12 |
| [`tests/basket-trends.test.ts`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/tests/basket-trends.test.ts) | 19 |
| [`tests/csv-import-ui.test.tsx`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/tests/csv-import-ui.test.tsx) | 21 |
| [`tests/csv-import.test.ts`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/tests/csv-import.test.ts) | 35 |
| [`tests/i18n-parity.test.ts`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/tests/i18n-parity.test.ts) | 22 |
| [`tests/language-toggle.test.tsx`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/tests/language-toggle.test.tsx) | 7 |
| [`tests/manage-ui.test.tsx`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/tests/manage-ui.test.tsx) | 20 |
| [`tests/pricing.test.ts`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/tests/pricing.test.ts) | 33 |
| [`tests/rate-board.test.tsx`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/tests/rate-board.test.tsx) | 18 |
| [`tests/seed-schemas.test.ts`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/tests/seed-schemas.test.ts) | 28 |
| [`tests/storage-outliers-csv.test.ts`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/tests/storage-outliers-csv.test.ts) | 44 |
| [`tests/vendors-whatsapp-ui.test.tsx`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/tests/vendors-whatsapp-ui.test.tsx) | 14 |
| [`tests/whatsapp.test.ts`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/tests/whatsapp.test.ts) | 30 |
| **Total** | **303** |

### GitHub Actions

GitHub returned 11 runs for a requested limit of 15. All completed successfully. The latest main push ran at [`7ce8963`](https://github.com/Chyaitanya12/Bhavsetu/commit/7ce89636fef4723874d8908e845098efae39eeab). Durations cover entire workflows.

| Run | Started UTC | Branch | Event | Duration | Conclusion |
| --- | --- | --- | --- | ---: | --- |
| [52904304195](https://github.com/Chyaitanya12/Bhavsetu/actions/runs/52904304195) | 2026-12-31T04:51:38Z | `main` | push | 51s | success |
| [52904176236](https://github.com/Chyaitanya12/Bhavsetu/actions/runs/52904176236) | 2026-12-31T04:50:34Z | `docs/release-screenshots-links` | pull_request | 45s | success |
| [52772745277](https://github.com/Chyaitanya12/Bhavsetu/actions/runs/52772745277) | 2026-12-30T14:43:15Z | `main` | push | 47s | success |
| [52772605940](https://github.com/Chyaitanya12/Bhavsetu/actions/runs/52772605940) | 2026-12-30T14:42:27Z | `chore/vercel-spa-rewrite` | pull_request | 35s | success |
| [52772377404](https://github.com/Chyaitanya12/Bhavsetu/actions/runs/52772377404) | 2026-12-30T14:41:08Z | `main` | push | 37s | success |
| [52772155944](https://github.com/Chyaitanya12/Bhavsetu/actions/runs/52772155944) | 2026-12-30T14:39:56Z | `fix/pre-release-audit` | pull_request | 52s | success |
| [52768332369](https://github.com/Chyaitanya12/Bhavsetu/actions/runs/52768332369) | 2026-12-30T14:18:18Z | `main` | push | 33s | success |
| [52768082720](https://github.com/Chyaitanya12/Bhavsetu/actions/runs/52768082720) | 2026-12-30T14:16:51Z | `docs/readme-release-prep` | pull_request | 51s | success |
| [52767700317](https://github.com/Chyaitanya12/Bhavsetu/actions/runs/52767700317) | 2026-12-30T14:14:44Z | `docs/readme-release-prep` | pull_request | 46s | success |
| [52766676753](https://github.com/Chyaitanya12/Bhavsetu/actions/runs/52766676753) | 2026-12-30T14:08:57Z | `main` | push | 43s | success |
| [52766425162](https://github.com/Chyaitanya12/Bhavsetu/actions/runs/52766425162) | 2026-12-30T14:07:27Z | `ci/automation-skill` | pull_request | 52s | success |

### Screenshot inventory

All five files under `docs/screenshots/` are non-interlaced, 8-bit PNGs. Combined file size is **2,207,847 bytes** (2.21 MB), below 10 MB. The links open the released files without embedding binary data in the Markdown file.

| Screenshot | Type | Pixels | Bytes | ls -lh |
| --- | --- | --- | ---: | ---: |
| [`docs/screenshots/basket-trends.png`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/screenshots/basket-trends.png) | PNG RGBA | 1946 × 1322 | 337,769 | 330K |
| [`docs/screenshots/home-en.png`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/screenshots/home-en.png) | PNG RGBA | 2074 × 1330 | 343,639 | 336K |
| [`docs/screenshots/home-mr-mobile.png`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/screenshots/home-mr-mobile.png) | PNG RGB | 720 × 1600 | 362,253 | 354K |
| [`docs/screenshots/manage-tabs.png`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/screenshots/manage-tabs.png) | PNG RGBA | 2262 × 1306 | 221,291 | 216K |
| [`docs/screenshots/vendors-whatsapp.png`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/screenshots/vendors-whatsapp.png) | PNG RGB | 1770 × 1298 | 942,895 | 921K |

### Safety and privacy

- **Redacted scan.** Pattern checks covered 72 tracked text files plus commit messages and text patches across 41 commits. The five PNGs were outside the text scan. No tracked environment files were found. The apparent email and credential matches came from an invalid URL test fixture. Path matches came from escaped HTTPS patterns. All matched Indian mobile numbers were approved demo placeholders. No apparent live secrets, personal contacts or local paths were identified in the scanned content. This is a limited pattern scan. The audit table covers author metadata separately.
- **CSV.** [`src/lib/csv-export.ts`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/src/lib/csv-export.ts) prefixes risky text cells with an apostrophe and escapes delimiters and quotes. [`src/lib/csv-import.ts`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/src/lib/csv-import.ts) rejects future observations by India’s business date, checks HTTPS and rejects HTML. The preview requires confirmation before valid rows apply.
- **Contacts and storage.** [`src/lib/whatsapp.ts`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/src/lib/whatsapp.ts) encodes the draft once using `https://wa.me/?text=`. The buyer chooses the recipient. [`src/lib/storage.ts`](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/src/lib/storage.ts) validates local data. Demo reset clears local app changes and basket quantities while retaining language.
- **Accessibility.** The #10 audit recorded 15 views at 360 px, touch targets of at least 44 px and sampled contrast of at least 4.79:1. These measurements come from the log. The current browser checks covered public access and rendering.

## Post-v1.0.0 Roadmap

The [v1 specification](https://github.com/Chyaitanya12/Bhavsetu/blob/v1.0.0/docs/spec.md) places real authentication and a shared multi-user backend outside v1.0.0. The proposed v2.0 full-stack direction would add authenticated updates and shared storage. The release records reviewed here contain no implementation schedule or committed v2.0 feature list.
