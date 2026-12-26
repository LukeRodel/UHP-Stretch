# ROM Training — mobility journal

A static, independent personal testing PWA inspired by Ultimate Human Performance (UHP). Not an official UHP product.

## Run locally
Serve this directory over HTTP on localhost, or enable GitHub Pages from the main branch. No build step or account backend is required. On an iPhone, open the HTTPS web app in Safari and use Share → Add to Home Screen. Network-first service worker caching allows the app to open when offline after a successful online visit.

## Session behavior
- Existing 24 exercise IDs, unilateral flags, hold/rest/set settings and saved ratings are retained.
- Each hold is derived from the exercise, set and side. The next hold preview is shared with actual timer transitions.
- The countdown uses wall-clock time while running, supports pausing and zero-second rest, and requests a screen wake lock where supported. iOS may suspend speech and JavaScript while the app is backgrounded; sessions are intended for a visible screen.
- Sessions count toward calendar history only when all holds were completed (rest may be skipped). Multiple sessions on one date count once.
- The original streak value had no dates; the new calendar starts on first use and retains the legacy count separately rather than inventing prior completion dates.
- Backup codes now include dated history, mode, and tracking start. Old codes are accepted. Backups and local storage are not encrypted accounts or cloud synchronization.

## Progress and sources
The six-foundation gate, targeted seven low-rated routine, and 24/24 maintenance unlock are app-specific organization retained from the original app. Advanced routines are now gated by recorded progress. Full maintenance follows the publicly listed ROM order. The timing configuration remains unchanged and applies to all routines.

UHP's [training overview](https://www.ultimatehumanperformance.com/joe-hippensteels-paradigms) describes building with repeated static stretches and, once all ROM standards are met, a shorter maintenance flow (roughly 15–30 minutes). The handout describes two-minute building holds with at least one minute of recovery, and shorter-than-one-minute maintenance holds. The app does not override your configured timings when switching phases. Its [public ROM handout](https://s3.amazonaws.com/kajabi-storefronts-production/sites/2147583731/downloads/g2GPGynxQfa2M5NbV46X_UHP_HANDOUT.pdf) lists the positions and body regions in order. [Advanced instruction](https://www.ultimatehumanperformance.com/uhp-advanced-ranges-of-motion) contains further details. No publicly verified exact benchmark chart or split protocol was identified; this app therefore uses original schematic poses, approximate muscle-region highlights, and self-rated personal ROM goals rather than presenting unverified extreme targets as official standards. The six foundation milestones and ratings are retained, but goal descriptions are not exact UHP benchmarks. These visuals are illustrative, not anatomical diagrams or a substitute for qualified instruction. Warm up, move slowly and stop for pain.

## Regression tests
Run `node tests/timer.test.cjs` (no dependencies). Browser UI and iPhone behavior should also be checked manually.
