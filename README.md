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
The six-foundation gate, targeted seven low-rated routine, and 24/24 maintenance unlock retain the existing app organization. Advanced routines are gated by recorded progress. Full maintenance follows the publicly listed ROM order. Your timing settings apply to all routines unchanged.

### Benchmark audit
- [Joe Hippensteel interview](https://zencastr.com/z/ps8QxCk9) explicitly describes the cross-legged forward fold with the head reaching the floor.
- [Joe and Mimi's public stretching challenge](https://www.tomrowlandpodcast.com/episodes/tom-rowland-stretching-challenge-joe-hippensteel-physical-friday-ep-484) describes the cross-body bent-knee floor contact with opposite shoulder down and a behind/up arm target of about 120 degrees. The drawing of the latter is not an angle measurement.
- [Lie-back quad progression](https://www.tomrowlandpodcast.com/episodes/tom-rowland-progressing-towards-the-lie-back-quad-stretch-tom-rowland-podcast-ep) demonstrates progressively lower supports until shoulders and knees can rest on the floor.
- [Arm-across demonstration](https://www.tomrowlandpodcast.com/episodes/tom-rowland-10k-push-up-challenge-wrist-and-shoulder-care-tom-rowland-podcast-ep-730) supports the positioning technique, but does not establish an exact milestone.
- [UHP's public ROM handout](https://s3.amazonaws.com/kajabi-storefronts-production/sites/2147583731/downloads/g2GPGynxQfa2M5NbV46X_UHP_HANDOUT.pdf) lists all ROM names and regions; [UHP's training overview](https://www.ultimatehumanperformance.com/joe-hippensteels-paradigms) describes the standard-based progression, building holds and shorter maintenance sessions. [Advanced UHP instruction](https://www.ultimatehumanperformance.com/uhp-advanced-ranges-of-motion) contains additional detail. The full exact standards chart and a published three-level grading scheme could not be verified from public material.

The four documented endpoint references are labeled on the respective cards. All other level thresholds and all intermediate scoring are the app's own observable progress landmarks, not official UHP requirements. The new UI uses levels 1, 2, and 3, mapped to the existing internally stored scores 1, 3 and 5; legacy scores 2 and 4 display as levels 1 and 2. Existing achievements (5) remain intact. Do not force a position or stretch through pain solely to unlock an exercise.

### Original illustrations
`art.js` builds 24 distinct static three-position illustrations with two selectable characters. Shared inverse-kinematics limb lengths and pose-specific viewpoints give consistent proportions across all 144 image variants. Images are original vector fitness guides, not copied official UHP diagrams or clinically validated measurements. Neck poses are shown in close-up. The app displays the current recorded level during sessions, and full-size comparisons can be opened in ROM standards. Model choice is saved locally and included in new backup codes.

## Regression tests
Run `node tests/timer.test.cjs` (no dependencies). Browser UI and iPhone behavior should also be checked manually.
