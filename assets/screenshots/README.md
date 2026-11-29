# Real app captures

Captured on 2026-11-29 (Asia/Seoul) from the already-installed, isolated Android capture app `com.winterbirds.humandrive.promo` on a Galaxy S22 Ultra. Package metadata reports versionName `1.0.1`, versionCode `7`. The production app was not opened or changed. No build, install, app-data injection, reset or existing-record deletion was performed. This is a record of the installed capture app, not proof of equivalence to a later store binary.

Each of the eight language prefixes has three distinct screens:

- `compose`: the translated spare-key note entered into the real composer, with the keyboard dismissed.
- `detail`: that note saved through the normal tag/date/save UI and opened as the app's real detail sheet.
- `search`: keyword search in the same language, showing the saved note in the actual results. The English capture also shows an older fictional key note already present in the capture app; it was preserved.

Example: Korean **여분 열쇠는 책상 두 번째 서랍에.**, searched with **열쇠**. The other seven languages naturally describe the same spare key in the second desk drawer. Eight new fictional notes were added without modifying existing ones. Existing tags are user data and were not translated. App language was originally English and is restored to English after capture.

Original PNGs are 1440 × 3088, retained locally in the ignored `.verification/` directory. The website images crop only the system status bar (top 100 px) and system navigation area (below y=2908), then downsample to 720 × 1404 WebP at quality 86. Every image uses the same crop and proportions. App UI, dates, text and results were not composited, redrawn, translated in an image editor or generated with AI. There are no keyboard, toast, notification contents or debug overlays in the published images. The native detail sheet and its dimmed background are genuine app UI.

`manifest.json` records each original PNG hash, delivered WebP hash, size, note and search term. The homepage serves only the selected language, sets intrinsic dimensions, prioritizes its hero image and lazy-loads lower images. Images are also keyboard-accessible links to their full-size WebP files.
