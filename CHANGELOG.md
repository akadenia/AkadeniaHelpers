## [1.11.4](https://github.com/akadenia/AkadeniaHelpers/compare/1.11.3...1.11.4) (2026-12-03)


### Bug Fixes

* correct ordinal suffixes, '=' in cookie values and abbreviation unit rollover ([ef4ee15](https://github.com/akadenia/AkadeniaHelpers/commit/ef4ee15f6c37e23c4574558376674da25097f36e))
* correct ordinal suffixes, '=' in cookie values and abbreviation unit rollover ([#102](https://github.com/akadenia/AkadeniaHelpers/issues/102)) ([fdf8660](https://github.com/akadenia/AkadeniaHelpers/commit/fdf86609ba9e79b66d36ea204a6f3dcaaba8836c)), closes [#101](https://github.com/akadenia/AkadeniaHelpers/issues/101) [#101](https://github.com/akadenia/AkadeniaHelpers/issues/101)

## [1.11.3](https://github.com/akadenia/AkadeniaHelpers/compare/1.11.2...1.11.3) (2026-07-20)


### Bug Fixes

* resolve js-yaml security vulnerability ([#94](https://github.com/akadenia/AkadeniaHelpers/issues/94)) ([33f7443](https://github.com/akadenia/AkadeniaHelpers/commit/33f7443e9aa79533c1359cded0d8517a5366f108))

## [1.11.2](https://github.com/akadenia/AkadeniaHelpers/compare/1.11.1...1.11.2) (2026-06-29)


### Bug Fixes

* correct curl header syntax in CircleCI config ([#92](https://github.com/akadenia/AkadeniaHelpers/issues/92)) ([26af98f](https://github.com/akadenia/AkadeniaHelpers/commit/26af98f63074fe07275a8d37f194aa0841b4bb5f))

## [1.11.1](https://github.com/akadenia/AkadeniaHelpers/compare/1.11.0...1.11.1) (2026-06-29)


### Bug Fixes

* unify CI scripts ([#90](https://github.com/akadenia/AkadeniaHelpers/issues/90)) ([ba7049f](https://github.com/akadenia/AkadeniaHelpers/commit/ba7049f1c3f8e48b8aa1414fbc61dfa8e5ddd7c3))

# [1.10.0](https://github.com/akadenia/AkadeniaHelpers/compare/1.9.2...1.10.0) (2026-04-01)


### Features

* **test:** add text sanitization text helper ([#80](https://github.com/akadenia/AkadeniaHelpers/issues/80)) ([2cc2b45](https://github.com/akadenia/AkadeniaHelpers/commit/2cc2b45627b491230d110271266e228b71483c8d))

## [1.9.2](https://github.com/akadenia/AkadeniaHelpers/compare/1.9.1...1.9.2) (2026-03-25)


### Bug Fixes

* **deps:** align package.json version with latest release tag and upgrade dependencies ([#70](https://github.com/akadenia/AkadeniaHelpers/issues/70)) ([3988852](https://github.com/akadenia/AkadeniaHelpers/commit/398885269c0abfc90cf877ab646b028ad1ba43d9))
* **release:** move verifyConditionsCmd to script to fix syntax error ([#75](https://github.com/akadenia/AkadeniaHelpers/issues/75)) ([4ee8b1e](https://github.com/akadenia/AkadeniaHelpers/commit/4ee8b1e1ecc3f4731f485ba03ecd9df7a03d3de7))
* **release:** replace @semantic-release/git with PR-based release asset workflow ([#72](https://github.com/akadenia/AkadeniaHelpers/issues/72)) ([747d5cf](https://github.com/akadenia/AkadeniaHelpers/commit/747d5cfc683e6bb3b9b05598259a900d5e70b7f4))

# [1.9.0](https://github.com/akadenia/AkadeniaHelpers/compare/1.8.0...1.9.0) (2025-10-24)


### Features

* **file-helpers:** add formatFileSize function to format bytes into human-readable format ([#46](https://github.com/akadenia/AkadeniaHelpers/issues/46)) ([f094419](https://github.com/akadenia/AkadeniaHelpers/commit/f094419ff39d79a23a6f8ed4a979caee8d6de756))

# [1.8.0](https://github.com/akadenia/AkadeniaHelpers/compare/1.7.3...1.8.0) (2025-09-22)


### Bug Fixes

* **text helpers:** address issue where convertCamelCaseToReadableText splits acronyms ([#42](https://github.com/akadenia/AkadeniaHelpers/issues/42)) ([ba55714](https://github.com/akadenia/AkadeniaHelpers/commit/ba55714a614985af1b5feb09d8d7d5b6f8e110e6))


### Features

* **object:** add convertObjectKeysToKebabCase function to convert camelCase keys to kebab-case ([#40](https://github.com/akadenia/AkadeniaHelpers/issues/40)) ([a640fe9](https://github.com/akadenia/AkadeniaHelpers/commit/a640fe90cd2e3c9cd299be737ffadbbb989f8e81))
* **text helpers:** add camelCasee to readable text, update pluralize text helper ([#37](https://github.com/akadenia/AkadeniaHelpers/issues/37)) ([063ddc3](https://github.com/akadenia/AkadeniaHelpers/commit/063ddc3a4f13e9c58c041f10d01080e24d64a7e5))

## [1.7.3](https://github.com/akadenia/AkadeniaHelpers/compare/1.7.2...1.7.3) (2025-06-25)


### Bug Fixes

* **abbreviateNumber:** abbreviate 0 instead of returning null ([#35](https://github.com/akadenia/AkadeniaHelpers/issues/35)) ([f113856](https://github.com/akadenia/AkadeniaHelpers/commit/f1138561e5e2c973c87bfc3463ed308897d65197))

## [1.7.2](https://github.com/akadenia/AkadeniaHelpers/compare/1.7.1...1.7.2) (2025-03-07)


### Bug Fixes

* **text:** add support for more email variations  ([#31](https://github.com/akadenia/AkadeniaHelpers/issues/31)) ([4c81e98](https://github.com/akadenia/AkadeniaHelpers/commit/4c81e982a02ccc1b958224f61c470fb2a15a6c47))

## [1.7.1](https://github.com/akadenia/AkadeniaHelpers/compare/1.7.0...1.7.1) (2024-11-07)


### Bug Fixes

* **date,npm:** change homepage and fix get short ordinal date to exclude timezone ([#28](https://github.com/akadenia/AkadeniaHelpers/issues/28)) ([193ad8f](https://github.com/akadenia/AkadeniaHelpers/commit/193ad8f09786deb95fb20e42b6e01250edd4ebc2))

# [1.7.0](https://github.com/akadenia/AkadeniaHelpers/compare/1.6.0...1.7.0) (2024-10-02)


### Features

* **abbreviate-number:** update abbreviate number output to two decimal places instead of one ([#26](https://github.com/akadenia/AkadeniaHelpers/issues/26)) ([f05d2f6](https://github.com/akadenia/AkadeniaHelpers/commit/f05d2f6a9838003cd0021e897fb2fc2dc500fbc8))

# [1.6.0](https://github.com/akadenia/AkadeniaHelpers/compare/1.5.0...1.6.0) (2024-09-17)


### Features

* **text:** abbreviate number ([#24](https://github.com/akadenia/AkadeniaHelpers/issues/24)) ([b58780f](https://github.com/akadenia/AkadeniaHelpers/commit/b58780f4182d87a2c132d7d4bc45ca1ff891939b))

# [1.5.0](https://github.com/akadenia/AkadeniaHelpers/compare/1.4.1...1.5.0) (2024-08-23)


### Features

* **text:** add generating slug from words and extracting ids from slug ([#21](https://github.com/akadenia/AkadeniaHelpers/issues/21)) ([a1ea290](https://github.com/akadenia/AkadeniaHelpers/commit/a1ea290bab87c73c8e4aa4e2c165724978425f82))

## [1.4.1](https://github.com/akadenia/AkadeniaHelpers/compare/1.4.0...1.4.1) (2024-08-02)


### Bug Fixes

* **generate-acronym:** export the method so it can be imported ([3f0eef1](https://github.com/akadenia/AkadeniaHelpers/commit/3f0eef126a630a01a11f8a97e3382f6d80d33ed5))

# [1.4.0](https://github.com/akadenia/AkadeniaHelpers/compare/1.3.0...1.4.0) (2024-08-02)


### Features

* **generate-acronym:** add a text helper method to generate an acronym from a term ([#17](https://github.com/akadenia/AkadeniaHelpers/issues/17)) ([f5ca5df](https://github.com/akadenia/AkadeniaHelpers/commit/f5ca5dffdbc0cbccd9c2bddd2f1c7c5fddf3c1b4))

## [1.2.2](https://github.com/akadenia/AkadeniaHelpers/compare/1.2.1...1.2.2) (2024-07-30)


### Bug Fixes

* **text-helpers:** refactor the way the ids are generated from text and vice versa ([#15](https://github.com/akadenia/AkadeniaHelpers/issues/15)) ([2334b5c](https://github.com/akadenia/AkadeniaHelpers/commit/2334b5c13fe7dc04b05825c679de8cd70ac3e6af))

## [1.2.1](https://github.com/akadenia/AkadeniaHelpers/compare/1.2.0...1.2.1) (2024-07-15)


### Bug Fixes

* **text-helpers:** exported missing functions ([#13](https://github.com/akadenia/AkadeniaHelpers/issues/13)) ([7036e38](https://github.com/akadenia/AkadeniaHelpers/commit/7036e38b87780e9ac30eca651db2f0c4292dc8f9))

# [1.1.0](https://github.com/akadenia/AkadeniaHelpers/compare/1.0.0...1.1.0) (2024-06-24)


### Features

* **date-helpers:** added support for formatting date in short ordinal form ([#5](https://github.com/akadenia/AkadeniaHelpers/issues/5)) ([886b1f3](https://github.com/akadenia/AkadeniaHelpers/commit/886b1f3c6a97292b2e58f25d2591fac2b48339f4))
