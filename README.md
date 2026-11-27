# HumanDrive static website

Upload the contents of this folder to the GitHub Pages published directory.

- `/` → `index.html`
- `/privacy/` → `privacy/index.html`
- `/contact/` → `contact/index.html`
- `/faq/` → `faq/index.html`

Privacy policy text is copied without edits from `../HardDrive For Humans/개인정보 처리방침.txt` (Korean) and the seven `../HardDrive For Humans/docs/privacy/translations/privacy-*.txt` translations (updated 2026-11-27). Existing language selection is shared via localStorage. Default language is English.


## Structure and privacy policy

This is a static website with no package manager or build step. Each page contains its own styles and scripts. `privacy/index.html` embeds all eight policies in `POLICY_TEXT`; `renderPolicy()` assigns the selected text to `#policy-raw.textContent` and CSS preserves line breaks. Keep the source wording, effective date, URLs, and trailing newlines intact when synchronizing. The site brand remains HumanDrive, while the policy itself uses the source name HardDrive for Humans.

Language selection accepts `?lang=`, then the shared `humandrive_lang` localStorage value, and defaults to English. Supported policy keys are `ko`, `en`, `de`, `es`, `ja`, `zh-Hans`, `pt-BR`, and `fr`.

Verification on 2026-10-24: all eight embedded and rendered policies exactly matched their source files (logical LF newlines), including eight sections, three deletion list items and nine URLs. Node VM execution of the actual policy script checked language changes, URL and saved-language initialization, English fallback and unavailable localStorage. All three pages passed JavaScript syntax checks. Markup, styles, rendering logic, home/contact pages and CNAME were preserved. No browser layout check or deployment was performed.

## Official downloads — 2026-11-19

The home page now includes an official download section with direct [App Store](https://apps.apple.com/app/humandrive/id6826988562) and [Google Play](https://play.google.com/store/apps/details?id=com.winterbirds.humandrive) links. The hero button and desktop navigation point to #download. Download copy follows the existing eight-language selector; store links also work without JavaScript. Narrow screens stack the two store buttons, and navigation links are hidden below 1001px to keep the language selector accessible.

Verification: both store URLs returned HTTP 200. All three pages passed inline JavaScript syntax checks, and all 39 home-page translation bindings resolved in all eight languages. Browser checks covered the header and download section at 320, 768, 1024 and 1280px in each language (32 combinations, no horizontal overflow); Korean desktop and 375px mobile layouts and hero-to-download navigation were visually checked. No browser console errors were observed. Local files only; no commit, push or deployment.

## FAQ — 2026-11-23

The FAQ lives at /faq/ (faq/index.html). Its eight questions follow the same order and wording as the app, across all eight supported languages. The first answer starts open; each native details/summary row opens independently, supports keyboard activation, and keeps its open state when changing languages. The page contains all eight English pairs in its initial HTML, so the default content and accordion also work without JavaScript. There is no getting-started guide.

Content source: ../HardDrive For Humans/docs/localization/FAQ_CONTENT_DRAFT.md. The embedded FAQ_DATA and page title/description were checked against the corresponding faq* keys in ../HardDrive For Humans/harddrive_for_humans/lib/l10n/app_*.arb. Keep the same eight-question order, all answers, and the static English fallback in sync when updating content. Questions and answers are assigned with textContent.

Home has a FAQ introduction and link. All existing page headers and footers also link to FAQ. Entry links carry the selected language in ?lang=; FAQ accepts it before the shared humandrive_lang localStorage value, falling back to English. It supports the site's existing zh/zh-CN and pt aliases and keeps working when localStorage is unavailable. Language changes preserve the accordion state and update the title and description.

Verification: all four pages passed inline JavaScript syntax checks. All 64 pairs exactly matched both the FAQ document and app ARB; actual rendering logic was executed for all languages, including blocked storage, URL priority, saved language, aliases and unknown-language fallback. Local FAQ direct access and 40 internal link requests returned HTTP 200. Browser checks covered FAQ at 320/768/1024/1280px × eight languages (32 combinations, all answers open) and the new home entry/header at 320/1280px × eight languages (16 combinations), with no overflow. Enter/Space activation, independent toggling, state preservation during language changes, home/FAQ navigation and privacy/contact-to-FAQ language continuity passed. Korean desktop and 375px mobile screenshots were inspected; no browser console errors were observed. Existing policy and contact text remained byte-identical. Local files only; no commit, push or deployment.

## Sitemap — 2026-11-27

sitemap.xml lists the four public canonical page URLs without language queries or duplicate index.html URLs. robots.txt allows crawling and declares https://humandrive.app/sitemap.xml. XML parsing, four unique URL entries, and live HTTP 200 responses for all four target pages were verified. No inferred lastmod, priority or changefreq fields are included.

Commit 9971b55 contains only sitemap.xml and robots.txt. Push failed because the GitHub connector has no push permission and local Git has no usable noninteractive credentials. Production sitemap.xml and robots.txt still returned HTTP 404. After authenticating Git, push main to the existing origin, wait for GitHub Pages, verify both URLs, and submit the full sitemap URL in Search Console. Search Console submission has not been performed; its browser session requires Google login.

## Google tag — 2026-11-27

User-provided Google tag GTM-T9LZBT5W is installed once immediately after <head> in all four HTML pages. The snippet follows the current Google installation example: async gtm.js plus dataLayer/gtag initialization. No config command, second tag or noscript block was added. Source: https://developers.google.com/tag-platform/gtagjs (checked 2026-11-27). All inline scripts passed syntax checks; initialization and unchanged surrounding content were verified. No external container execution or GA4 collection verification was performed. After user commit/push and deployment, verify the tag and Analytics destination with Google Tag Assistant and GA4 Realtime. This change does not add a consent banner or change privacy text. No commit/push/deployment was performed by the agent.

## Brand slogan — 2026-11-27

The approved brand slogan is “A Home for Everyday Memories.” Home uses the approved localized slogan as its single headline and browser title. The static English headline/title match the default language; line wrapping follows viewport width, without forced two-part copy. Translations and decision source: ../HardDrive For Humans/docs/design/DESIGN.md, brand slogan entry dated 2026-11-27. No commit, push or deployment by the agent.

Slogan verification: all eight localized titles and browser titles were checked at 320px and 1280px (16 combinations). A long German word initially expanded the mobile grid; min-width and wrapping/hyphenation were corrected and all 16 combinations passed the final heading overflow checks. English desktop layout inspected. Inline JavaScript syntax and translation binding checks passed.

## Privacy source update — 2026-11-27

Replaced only POLICY_TEXT in privacy/index.html from the eight user-designated source files, including their effective dates and original line breaks. Language mapping: ko → root 개인정보 처리방침.txt; en/ja/es/fr/de → privacy-<language>.txt; zh-Hans → privacy-zh-hans.txt; pt-BR → privacy-pt-br.txt under docs/privacy/translations. Source text and website presentation/Google tag/language behavior were preserved. Inline JavaScript syntax passed; one-time import integrity checked all eight source strings. No policy-text regression tests, legal edits, commit, push or deployment.
