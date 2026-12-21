## [1.0.1](https://github.com/ActiveEngagement/capsule-capsulate/compare/v1.0.0...v1.0.1) (2025-07-16)

## 1.2.6

### Patch Changes

- [#45](https://github.com/ActiveEngagement/capsule-capsulate/pull/45) [`e4ce68a`](https://github.com/ActiveEngagement/capsule-capsulate/commit/e4ce68a90bcf1b7273c36ee4c16677c66d5167b1) Thanks [@actengage](https://github.com/actengage)! - Fix `ReplaceQueryStrings` skipping MSO conditional comment links whose `href` contains HTML entities such as `&amp;`.

## 1.2.5

### Patch Changes

- [#37](https://github.com/ActiveEngagement/capsule-capsulate/pull/37) [`62924dc`](https://github.com/ActiveEngagement/capsule-capsulate/commit/62924dcfcce1a153fd1b51f15c042583ab9125f4) Thanks [@actengage](https://github.com/actengage)! - Update dependencies, including juice 12.2 and vite 8.4.

## 1.2.4

### Patch Changes

- [#34](https://github.com/ActiveEngagement/capsule-capsulate/pull/34) [`5f4154a`](https://github.com/ActiveEngagement/capsule-capsulate/commit/5f4154a3b1a851cc5b7525a281898f8f941a98ec) Thanks [@actengage](https://github.com/actengage)! - Update dependencies, including cheerio 1.2, TypeScript 6 and Changesets 3.

## 1.2.3

### Patch Changes

- [#19](https://github.com/ActiveEngagement/capsule-capsulate/pull/19) [`6e7b633`](https://github.com/ActiveEngagement/capsule-capsulate/commit/6e7b633b82a7222875182d7a35cc1f8cbfab87f3) Thanks [@actengage](https://github.com/actengage)! - Re-release the inline-CSS error-detail fix. 1.2.2 was versioned but never
  published: the `release.yml` workflow added in the pnpm 11 migration omitted
  `id-token: write`, so the OIDC/trusted publish failed. The redundant `.yml`
  workflows are removed and `release.yaml` (which already has OIDC) is moved to
  pnpm 11, matching capsule-lint. This publishes 1.2.3 with that fix.

## 1.2.2

### Patch Changes

- [#17](https://github.com/ActiveEngagement/capsule-capsulate/pull/17) [`6d39408`](https://github.com/ActiveEngagement/capsule-capsulate/commit/6d394086c5d78053d5aef6012b5ff91f93d2407a) Thanks [@actengage](https://github.com/actengage)! - Surface the real cause when style inlining fails. `InlineCss` used to catch any
  juice/PostCSS error and rethrow an opaque "There is invalid CSS or <link> tags
  in this document." message. It now appends the underlying PostCSS reason and
  source location (e.g. "Missed semicolon (line 1, column 86).") and preserves the
  original error on `.cause`, so a malformed style attribute is actionable instead
  of a dead end.

## 1.2.1

### Patch Changes

- [#15](https://github.com/ActiveEngagement/capsule-capsulate/pull/15) [`85bbebe`](https://github.com/ActiveEngagement/capsule-capsulate/commit/85bbebe054db168fbbadc7ffd3ba5c34bb391b9b) Thanks [@actengage](https://github.com/actengage)! - Fixed query string replacements inside MSO conditional comments duplicating params. MSO buttons repeat the same URL on the hidden `<a>` and the `<v:roundrect>`; upserted params were appended twice to the first href and never applied to the second. Replacements are now applied once per unique URL, anchored to the attribute boundary, so duplicated and prefix-overlapping URLs are each rewritten exactly once.

## 1.2.0

### Minor Changes

- [`09cc75a`](https://github.com/ActiveEngagement/capsule-capsulate/commit/09cc75a606f55619fb1f18387d39f0c95d51b574) - Updated capsule-lint to ^0.8.0

## 1.1.5

### Patch Changes

- [#11](https://github.com/ActiveEngagement/capsule-capsulate/pull/11) [`6ce3b48`](https://github.com/ActiveEngagement/capsule-capsulate/commit/6ce3b48e09b0bb4c990c8ef26167e02c8ebaaacf) Thanks [@actengage](https://github.com/actengage)! - Bump `capsule-lint` peer dependency to `^0.7.0`.

## 1.1.4

### Patch Changes

- [#9](https://github.com/ActiveEngagement/capsule-capsulate/pull/9) [`8f5bda4`](https://github.com/ActiveEngagement/capsule-capsulate/commit/8f5bda40af27f185e722b437c16b1ae3d412fbe7) Thanks [@actengage](https://github.com/actengage)! - Bump `capsule-lint` peer dependency to `^0.6.3`.

## 1.1.3

### Patch Changes

- [#7](https://github.com/ActiveEngagement/capsule-capsulate/pull/7) [`577c6b5`](https://github.com/ActiveEngagement/capsule-capsulate/commit/577c6b58ded8371261a31adda3d39ef33bd8e6a8) Thanks [@actengage](https://github.com/actengage)! - Add `DeleteSourceCodeReplacement` type (`{ key, delete: true }`) to remove query parameters entirely from every URL. Updates `useReplaceQueryStrings` with `deleteSourceCode()`, `reset()`, and reactive `deletedKeys`.

## 1.1.2

### Patch Changes

- [#5](https://github.com/ActiveEngagement/capsule-capsulate/pull/5) [`ca55ff1`](https://github.com/ActiveEngagement/capsule-capsulate/commit/ca55ff1cc28c953ba02e4efbb6c699f2086696b5) Thanks [@actengage](https://github.com/actengage)! - Migrate from Jest to Vitest, upgrade dependencies, and fix security vulnerabilities. Upgrades vite 6→8, juice 11→12, lodash-es 4.17→4.18. Reduces audit vulnerabilities from 60 to 35.

## 1.1.1

### Patch Changes

- [#3](https://github.com/ActiveEngagement/capsule-capsulate/pull/3) [`441e5d4`](https://github.com/ActiveEngagement/capsule-capsulate/commit/441e5d4c9a98e091aa9d2c4289e1b19ca6ba2294) Thanks [@actengage](https://github.com/actengage)! - Update the capsule-lint peer dependency to latest

## 1.1.0

### Minor Changes

- [#1](https://github.com/ActiveEngagement/capsule-capsulate/pull/1) [`13bf7b5`](https://github.com/ActiveEngagement/capsule-capsulate/commit/13bf7b5d1ef69287fc50effab736974ba797a07c) Thanks [@actengage](https://github.com/actengage)! - Add upsert support to query-string replacements. A `SourceCodeReplacement` with no `from` (`{ key, to }`) now sets its key on every eligible link, creating it when absent instead of skipping. `useReplaceQueryStrings` exposes a `newSourceCodes` ref for adding params, and the `SourceCodeReplacement` union is split into named members (`KeyedSourceCodeReplacement`, `ValueSourceCodeReplacement`, `UpsertSourceCodeReplacement`). Keyed/value edits keep skipping absent keys, so existing behavior is unchanged.

### Bug Fixes

- fix issues with preview text when passing a string that needs to be converted to html ([e45ddf6](https://github.com/ActiveEngagement/capsule-capsulate/commit/e45ddf620a45ca748d1049d162446db8a7f6e03b))

# [1.0.0](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.9.3...v1.0.0) (2025-07-16)

### Features

- added ability to only run defined plugins and refactoed replace query strings ([07618bc](https://github.com/ActiveEngagement/capsule-capsulate/commit/07618bc917da783503810bcf40fa7b95ce06d8ef))
- removed replace source code plugin ([b39cd92](https://github.com/ActiveEngagement/capsule-capsulate/commit/b39cd925890fe219fe1a6ef48e5bdb8c7e65f6f4))

### BREAKING CHANGES

- removed this in favor of using the dom plugin `ReplaceQueryStrings`

## [0.9.3](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.9.2...v0.9.3) (2025-07-15)

### Bug Fixes

- improved preview text plugin ([7028968](https://github.com/ActiveEngagement/capsule-capsulate/commit/70289685163dc8072f4b8ae43b7ddcbff2955923))

## [0.9.2](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.9.1...v0.9.2) (2025-05-19)

### Bug Fixes

- renamed replace source code option ([833ff9d](https://github.com/ActiveEngagement/capsule-capsulate/commit/833ff9d1a0850faf54cf4195e22e3ccc98eb1ef8))

## [0.9.1](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.9.0...v0.9.1) (2025-05-19)

### Bug Fixes

- added replace source code to capsulate helper ([a3152c2](https://github.com/ActiveEngagement/capsule-capsulate/commit/a3152c26a0dd72fc09f6ff992e1d15135344133b))

# [0.9.0](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.8.2...v0.9.0) (2025-05-19)

### Features

- added ReplaceSourceCode plugin ([a987d8b](https://github.com/ActiveEngagement/capsule-capsulate/commit/a987d8bb5b1a34db8a677c85138894908946f467))

## [0.8.2](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.8.1...v0.8.2) (2025-05-14)

### Bug Fixes

- updated courier request id so it works with forwards ([295040d](https://github.com/ActiveEngagement/capsule-capsulate/commit/295040df33a450b6193913caecfb1215947ef760))

## [0.8.1](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.8.0...v0.8.1) (2025-05-11)

### Bug Fixes

- added the data-courier-request-id to body ([1c459aa](https://github.com/ActiveEngagement/capsule-capsulate/commit/1c459aa268c378d908d9af5fcc2e376932142e0d))

# [0.8.0](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.7.1...v0.8.0) (2025-05-09)

### Features

- added courier support ([e452e6e](https://github.com/ActiveEngagement/capsule-capsulate/commit/e452e6e10f9101168a737b2d08cf22b3da673f6e))

## [0.7.1](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.7.0...v0.7.1) (2024-10-22)

### Bug Fixes

- fixed issue with spaces in source codes ([fa652ac](https://github.com/ActiveEngagement/capsule-capsulate/commit/fa652ac7419a5af51c464a6ea3486d0439fb7b37))
- updated pnpm ([f050ee4](https://github.com/ActiveEngagement/capsule-capsulate/commit/f050ee4b01111e0536973b0e33ec6bcb27531623))

# [0.7.0](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.6.8...v0.7.0) (2024-09-18)

### Features

- updated juice to v11 and updated capsule-lint to v0.5 ([d62a53f](https://github.com/ActiveEngagement/capsule-capsulate/commit/d62a53f590019445d70d63ac8f88418a3bc79677))

## [0.6.8](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.6.7...v0.6.8) (2024-06-11)

### Bug Fixes

- updated capsule-lint to peer dep ([376424e](https://github.com/ActiveEngagement/capsule-capsulate/commit/376424e7cdaab24f00e7e634c2327b754d171f6b))

## [0.6.7](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.6.6...v0.6.7) (2024-06-11)

### Bug Fixes

- update capsule-lint to latest ([9e80ac8](https://github.com/ActiveEngagement/capsule-capsulate/commit/9e80ac8b4c844d91085f7be40af70867316097cf))

## [0.6.6](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.6.5...v0.6.6) (2024-05-31)

### Bug Fixes

- fixed issue with capsule-lint and freemarker tags ([c503192](https://github.com/ActiveEngagement/capsule-capsulate/commit/c503192f35398ab540e1a7d4d312dc99836cd28a))

## [0.6.5](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.6.4...v0.6.5) (2024-05-29)

### Bug Fixes

- fix peer deps ([10d1fe9](https://github.com/ActiveEngagement/capsule-capsulate/commit/10d1fe96d660689974e35cfa3b8c2d6e23d7ae8c))

## [0.6.4](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.6.3...v0.6.4) (2024-05-21)

### Bug Fixes

- add ReplaceNonAsciiCharsWithEntities to exports ([71a684a](https://github.com/ActiveEngagement/capsule-capsulate/commit/71a684a03561998163cd9991ede24f72d3fd8f00))

## [0.6.3](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.6.2...v0.6.3) (2024-05-10)

### Bug Fixes

- fix issue with preview text breaking freemarker tags ([5364daf](https://github.com/ActiveEngagement/capsule-capsulate/commit/5364daf4d60f1cf414235963f8459d602bd1cb12))

## [0.6.2](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.6.1...v0.6.2) (2024-05-10)

### Bug Fixes

- fix issue with inline css dropping media queries ([906da3d](https://github.com/ActiveEngagement/capsule-capsulate/commit/906da3df2bed34f5a54cab3b352985ff859daa2e))

## [0.6.1](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.6.0...v0.6.1) (2024-05-10)

### Bug Fixes

- fix issue with replacing multi-line mso codes ([2db1a52](https://github.com/ActiveEngagement/capsule-capsulate/commit/2db1a526411c3f4c1dbb77812b2fc05f21589a6b))

# [0.6.0](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.5.0...v0.6.0) (2024-04-12)

### Features

- add plugin to decode html entities inside of style attributes ([74552bf](https://github.com/ActiveEngagement/capsule-capsulate/commit/74552bf6cca1d52a8fc772b421795c649c9c89ef))

# [0.5.0](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.4.24...v0.5.0) (2024-04-12)

### Features

- add plugin to replace non-ascii characters with html entities ([3b70a4e](https://github.com/ActiveEngagement/capsule-capsulate/commit/3b70a4eec0a6013d3042f31a734ebbcf18a3c3c3))

## [0.4.24](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.4.23...v0.4.24) (2024-02-01)

### Bug Fixes

- fixed an issue with mso wrappers being applied when they shouldn’t ([80c03d5](https://github.com/ActiveEngagement/capsule-capsulate/commit/80c03d55e3bf955cd46baf4e4991b05e1798429f))

## [0.4.23](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.4.22...v0.4.23) (2024-01-31)

### Bug Fixes

- regressed back to vue 3.3 ([da91e8d](https://github.com/ActiveEngagement/capsule-capsulate/commit/da91e8dd1b3b17570e881873da728328544adc57))
- removed the FixFloatAlignment rule because no tests exists to prove one way or the other ([fa1d64e](https://github.com/ActiveEngagement/capsule-capsulate/commit/fa1d64e5812e2914598b766a47d4f4431f3e7405))

## [0.4.22](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.4.21...v0.4.22) (2024-01-29)

### Bug Fixes

- update peer dependency ([1d4faf4](https://github.com/ActiveEngagement/capsule-capsulate/commit/1d4faf47077e76ba084867fea1bdae6386a4ceb8))

## [0.4.21](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.4.20...v0.4.21) (2024-01-29)

### Bug Fixes

- issues with source code replacement ([c73a64e](https://github.com/ActiveEngagement/capsule-capsulate/commit/c73a64e7949ee8cce29f17e183e844177365d23b))

## [0.4.20](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.4.19...v0.4.20) (2024-01-03)

### Bug Fixes

- added missing ts definition files ([f86f25c](https://github.com/ActiveEngagement/capsule-capsulate/commit/f86f25c8ba4d7131be152c61bd7b37cc0d717a79))

## [0.4.19](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.4.18...v0.4.19) (2024-01-03)

### Bug Fixes

- implemented a more string TS policy, and fixed issues with preview text ([271f93d](https://github.com/ActiveEngagement/capsule-capsulate/commit/271f93df9db367779333ef389581848fa0e4b21e))

## [0.4.18](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.4.17...v0.4.18) (2023-12-22)

### Bug Fixes

- updated capsule-lint as an external dep ([7df82fd](https://github.com/ActiveEngagement/capsule-capsulate/commit/7df82fd056e725b1b5144a41df692b502a8e7e3b))

## [0.4.17](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.4.16...v0.4.17) (2023-12-21)

### Bug Fixes

- updated capsule-lint ([d240dad](https://github.com/ActiveEngagement/capsule-capsulate/commit/d240dad23260b55fcdab15209d1ceffe8870ed25))

## [0.4.16](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.4.15...v0.4.16) (2023-12-19)

### Bug Fixes

- issue with converting incompatible units ([6b754ef](https://github.com/ActiveEngagement/capsule-capsulate/commit/6b754ef77d307d09d9fbe510a705665ef6cd26eb))

## [0.4.15](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.4.14...v0.4.15) (2023-12-19)

### Bug Fixes

- updated capsule-lint ([e346275](https://github.com/ActiveEngagement/capsule-capsulate/commit/e346275414578bd1d1c9d02a097d2a442ecba231))

## [0.4.14](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.4.13...v0.4.14) (2023-12-19)

### Bug Fixes

- issue with template plugin stripping preview text without a template src ([6511ec5](https://github.com/ActiveEngagement/capsule-capsulate/commit/6511ec534dfb8cb5e0f37bd9092a0e7352b31522))

## [0.4.13](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.4.12...v0.4.13) (2023-12-01)

### Bug Fixes

- another bug with fix responsive images ([8704feb](https://github.com/ActiveEngagement/capsule-capsulate/commit/8704febf77316ba9a37b89496fde341a40b84e88))

## [0.4.12](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.4.11...v0.4.12) (2023-11-13)

### Bug Fixes

- alignment issue on self closing tags ([0548554](https://github.com/ActiveEngagement/capsule-capsulate/commit/05485540bcc34a65ac4a9795ca576e1bf7db2d5f))

## [0.4.11](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.4.10...v0.4.11) (2023-10-27)

### Bug Fixes

- issue with adding ? before urls without query strings ([5d4c154](https://github.com/ActiveEngagement/capsule-capsulate/commit/5d4c154239b48ca60025b4762c2620fc16a34d4b))
- missing type prop on SourceCode ([ecd76ab](https://github.com/ActiveEngagement/capsule-capsulate/commit/ecd76ab58c56509e44e16b94853847116560109b))

## [0.4.10](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.4.9...v0.4.10) (2023-10-18)

### Bug Fixes

- added counts to extractSourceCodes ([3938e06](https://github.com/ActiveEngagement/capsule-capsulate/commit/3938e06bbf5f1bdf67e205fb289979c6d76143fb))
- updated pnpm ([0a45749](https://github.com/ActiveEngagement/capsule-capsulate/commit/0a4574993ef7af735f1851337c27d24c09cb9dfc))

## [0.4.9](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.4.8...v0.4.9) (2023-10-06)

### Bug Fixes

- html minify issues ([5982e8d](https://github.com/ActiveEngagement/capsule-capsulate/commit/5982e8df4294b4d3ece22dab77a42c9d9e14713d))

## [0.4.8](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.4.7...v0.4.8) (2023-10-06)

### Bug Fixes

- issues with !important css breaking ([c4d4abb](https://github.com/ActiveEngagement/capsule-capsulate/commit/c4d4abbb4b64b4a42fe3108adeffa26bebfe943d))

## [0.4.7](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.4.6...v0.4.7) (2023-10-05)

### Bug Fixes

- lint and misc issues ([f510c20](https://github.com/ActiveEngagement/capsule-capsulate/commit/f510c207ff7e36f6b18837ec2327d1d18ab8b01d))

## [0.4.6](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.4.5...v0.4.6) (2023-10-05)

### Bug Fixes

- more encoding issues ([eeda225](https://github.com/ActiveEngagement/capsule-capsulate/commit/eeda2253afe27db636b6a773f332839f692271e8))

## [0.4.5](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.4.4...v0.4.5) (2023-10-05)

### Bug Fixes

- issues with encoding/decoding entities inside of freemarker tags ([9673f47](https://github.com/ActiveEngagement/capsule-capsulate/commit/9673f47f6a62ece92cda7ed9f913031f5d3524a5))

## [0.4.4](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.4.3...v0.4.4) (2023-10-04)

### Bug Fixes

- broken test ([c3f869f](https://github.com/ActiveEngagement/capsule-capsulate/commit/c3f869ff49cd2b89de5b84f01403435a8069540d))
- yet another encoding issue and added tests to cover it ([a0a5a6e](https://github.com/ActiveEngagement/capsule-capsulate/commit/a0a5a6ec36689267c5e82490c908823cf0e96ee0))

## [0.4.3](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.4.2...v0.4.3) (2023-10-04)

### Bug Fixes

- missing exports and missing options in InlineCss ([4ee23da](https://github.com/ActiveEngagement/capsule-capsulate/commit/4ee23dac72039b8a7d20dfa094cc156dc0828102))

## [0.4.2](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.4.1...v0.4.2) (2023-10-04)

### Bug Fixes

- refactored ReplaceQueryStrings and added tests ([5bd760d](https://github.com/ActiveEngagement/capsule-capsulate/commit/5bd760d5e8f3a3a2a2b2142d883f2c06ea3b75ae))

## [0.4.1](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.4.0...v0.4.1) (2023-10-04)

### Bug Fixes

- issues with helpers ([ebc704b](https://github.com/ActiveEngagement/capsule-capsulate/commit/ebc704b603241cbf80ee254109acbcd5c4a1a851))

# [0.4.0](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.3.0...v0.4.0) (2023-10-04)

### Bug Fixes

- broken exports ([3aadc8a](https://github.com/ActiveEngagement/capsule-capsulate/commit/3aadc8a311ed4c9e160ffa8638b03fe1ef353102))

### Features

- added new plugin to replace query strings ([03dc5c5](https://github.com/ActiveEngagement/capsule-capsulate/commit/03dc5c593eb336c42efd597241060d0487430ee1))

# [0.3.0](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.2.12...v0.3.0) (2023-10-03)

### Features

- added new rule to fix incorrectly formatted query strings in href's ([c4259b7](https://github.com/ActiveEngagement/capsule-capsulate/commit/c4259b731a90c63e38b9899c781c584d565e67d8))

## [0.2.12](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.2.11...v0.2.12) (2023-10-03)

### Bug Fixes

- added cheerio that deleted in commit ([0e7d166](https://github.com/ActiveEngagement/capsule-capsulate/commit/0e7d1669f72e1ba57cf306ed9786555e395cfa21))
- issues with html line wrapping and css inlining ([9131624](https://github.com/ActiveEngagement/capsule-capsulate/commit/9131624bf184ed6bd91ae7190600d8a762e47f42))
- npm audit deps ([fbd50fe](https://github.com/ActiveEngagement/capsule-capsulate/commit/fbd50fecf5bb090c5a6db4e065281fa6e93e8227))

## [0.2.11](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.2.10...v0.2.11) (2023-09-29)

### Bug Fixes

- issues with template wrapping and added previewText option ([d0f626f](https://github.com/ActiveEngagement/capsule-capsulate/commit/d0f626fdecd48687536d377c5f237eca41c3ec9e))

## [0.2.10](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.2.9...v0.2.10) (2023-09-29)

### Bug Fixes

- issue with unit-css not working with 0’s ([80eb2ab](https://github.com/ActiveEngagement/capsule-capsulate/commit/80eb2ab9579030574b134587f5f3402cdea2591b))

## [0.2.9](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.2.8...v0.2.9) (2023-08-06)

### Bug Fixes

- capsulate needs to not be exported as a default ([64f9451](https://github.com/ActiveEngagement/capsule-capsulate/commit/64f9451f65c2a7fe2d047f2047986dbd19b58058))

## [0.2.8](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.2.7...v0.2.8) (2023-08-06)

### Bug Fixes

- improved exports again ([1fb9936](https://github.com/ActiveEngagement/capsule-capsulate/commit/1fb993671fca6d7e6c2340a8b7eb8ca020ebb713))

## [0.2.7](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.2.6...v0.2.7) (2023-08-06)

### Bug Fixes

- ts config ([aef7637](https://github.com/ActiveEngagement/capsule-capsulate/commit/aef76378abbae81bbec62d7d24854f30d5411cec))
- updated package exports ([f2bcbe8](https://github.com/ActiveEngagement/capsule-capsulate/commit/f2bcbe8b5d948da2a677fb42b47414fbfc8ac3a6))

## [0.2.6](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.2.5...v0.2.6) (2023-08-06)

### Bug Fixes

- added source maps and ts definitions ([b4db28a](https://github.com/ActiveEngagement/capsule-capsulate/commit/b4db28ae06bfea8568a1be20b14449c18de5cbe9))

## [0.2.5](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.2.4...v0.2.5) (2023-08-06)

### Bug Fixes

- issue with responsive images breaking ([72007bd](https://github.com/ActiveEngagement/capsule-capsulate/commit/72007bd907070ff03101aa21a2a89de70b1aceb7))

## [0.2.4](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.2.3...v0.2.4) (2023-08-04)

### Bug Fixes

- issue with toString on undefined ([0143d1a](https://github.com/ActiveEngagement/capsule-capsulate/commit/0143d1ab6d9fc162226436fb291c1a5fb8e69c96))

## [0.2.3](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.2.2...v0.2.3) (2023-07-26)

### Bug Fixes

- fixed a couple bugs with the head hanging ([e492c5a](https://github.com/ActiveEngagement/capsule-capsulate/commit/e492c5ae4f995e157e399ad295177666a3142cb9))

## [0.2.2](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.2.1...v0.2.2) (2023-07-26)

### Bug Fixes

- testing release ([ede8437](https://github.com/ActiveEngagement/capsule-capsulate/commit/ede84374f48dacccfaa17dfca321c66c21f92a19))

## [0.2.1](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.2.0...v0.2.1) (2023-07-26)

### Bug Fixes

- updated module entry ([4ac350f](https://github.com/ActiveEngagement/capsule-capsulate/commit/4ac350fa2bb59c928ba2b9806bc0491b4a8d9d47))

# [0.2.0](https://github.com/ActiveEngagement/capsule-capsulate/compare/v0.1.1...v0.2.0) (2023-07-26)

### Features

- installed semantic-release ([b6d0d61](https://github.com/ActiveEngagement/capsule-capsulate/commit/b6d0d61cd2e8539a295f26a9fe9ae5bf8d075449))
- removed node as a runtime dependency ([fc9f67d](https://github.com/ActiveEngagement/capsule-capsulate/commit/fc9f67d4d449b06899f2c4cb04f7af419ca88b53))
