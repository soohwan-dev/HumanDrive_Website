# HumanDrive static website

Upload the contents of this folder to the GitHub Pages published directory.

- `/` → `index.html`
- `/privacy/` → `privacy/index.html`
- `/contact/` → `contact/index.html`

Privacy policy text is copied without edits from `../publication/privacy-translations/source-ko.txt` and the seven `privacy-*.txt` translations (updated 2026-10-24). Existing language selection is shared via localStorage. Default language is English.


## Structure and privacy policy

This is a static website with no package manager or build step. Each page contains its own styles and scripts. `privacy/index.html` embeds all eight policies in `POLICY_TEXT`; `renderPolicy()` assigns the selected text to `#policy-raw.textContent` and CSS preserves line breaks. Keep the source wording, effective date, URLs, and trailing newlines intact when synchronizing. The site brand remains HumanDrive, while the policy itself uses the source name HardDrive for Humans.

Language selection accepts `?lang=`, then the shared `humandrive_lang` localStorage value, and defaults to English. Supported policy keys are `ko`, `en`, `de`, `es`, `ja`, `zh-Hans`, `pt-BR`, and `fr`.

Verification on 2026-10-24: all eight embedded and rendered policies exactly matched their source files (logical LF newlines), including eight sections, three deletion list items and nine URLs. Node VM execution of the actual policy script checked language changes, URL and saved-language initialization, English fallback and unavailable localStorage. All three pages passed JavaScript syntax checks. Markup, styles, rendering logic, home/contact pages and CNAME were preserved. No browser layout check or deployment was performed.

## Official downloads — 2026-11-19

The home page now includes an official download section with direct [App Store](https://apps.apple.com/app/humandrive/id6826988562) and [Google Play](https://play.google.com/store/apps/details?id=com.winterbirds.humandrive) links. The hero button and desktop navigation point to #download. Download copy follows the existing eight-language selector; store links also work without JavaScript. Narrow screens stack the two store buttons, and navigation links are hidden below 1001px to keep the language selector accessible.

Verification: both store URLs returned HTTP 200. All three pages passed inline JavaScript syntax checks, and all 39 home-page translation bindings resolved in all eight languages. Browser checks covered the header and download section at 320, 768, 1024 and 1280px in each language (32 combinations, no horizontal overflow); Korean desktop and 375px mobile layouts and hero-to-download navigation were visually checked. No browser console errors were observed. Local files only; no commit, push or deployment.
