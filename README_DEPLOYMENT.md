# ALSKwela A&E 2027 — JHS LS6 Digital Citizenship

Bank 1.1.0 adds Set D (LS6-JHS-121 through LS6-JHS-160), bringing the pool to 160 distinct questions. Extra practice retains the offline AI simulation for item 121 and saves unscored progress separately. The existing random blueprint draws Easy and Moderate AI items. Use fixed Set D for the Challenging AI item. Sets A–C and saved trial snapshots are unchanged. Set D includes 9 illustrations and 31 text stimuli.

Bank 1.0.2 updates LS6-JHS-066, LS6-JHS-076. New attempts use the corrections. Saved attempts retain their original questions and scoring. Original authoring statistics describe the source draft. See bank/manifest.json for the current version and checksum.

## Illustrated reviewer v4.3.0

Existing users can reopen the installed reviewer online or refresh its home screen once. Look for **Digital Citizenship reviewer v4.3.0** and the offline confirmation. Keep the same browser and site data to preserve saved practice. If an older screen persists, open [the update checker](./verify-update-v3.html) online, select **Check and activate**, then open the reviewer.

This release checks for app updates on launch and reconnect. Use **Check for updates** on the home screen to check manually. If **Reload reviewer** appears, select it to open the installed update. During a quiz, finish or use **Save & exit** first. The separate question-bank button checks for additional sets.

For future app releases, use a fresh cache name in sw.js and keep VERSION, the index.html appVersion and display labels, the version header in bank/stimulus-figures.js, report-v3-check.json and verify-update-v3.html in sync. The worker checks both the page and illustration versions before replacing the offline copy. Test an upgrade with saved progress and reopen offline before rollout.

## Publish
After approval, publish to the existing `alskwela-ls6-digital-reviewer-jhs` main branch. Keep the Pages root and storage keys unchanged. Run `python tools/validate_bank.py` and verify saved progress offline before publishing. Check all three sets on the [public reviewer](https://rantimbol-hue.github.io/alskwela-ls6-digital-reviewer-jhs/) after deployment.

## App identity
- Full name: JHS ALS A&E Reviewer LS 6 - Digital Citizenship
- Home Screen label: JHS A&E LS6 Digital
- Storage and cache names are distinct from all other strands.

## Contents
- index.html — complete reviewer and embedded 120-item question bank
- question_bank_120.json — educator/app-development data copy
- manifest.webmanifest — installable PWA configuration
- sw.js — offline cache controller
- icon-192.png and icon-512.png — app icons

## Reviewer features
- Fixed sets A, B, C (40 items each) and 40-item randomized trials
- 12 Easy, 20 Moderate, 8 Challenging; five-domain representation
- Options shuffled within each trial; answer checking and professional Taglish feedback
- Progress saved locally on the device and resume capability
- Score summary and separate competency-domain performance
- Learner PDF (no external JavaScript libraries) and Print / Save as PDF

## Safeguards
- Source-aligned original mock items; not official A&E 2027 exam content.
- Question difficulties are judgmental estimates until pilot data is analyzed.
- Subject-matter expert review is required before broad learner distribution.
- Offline availability depends on browser storage retention. Export reports before clearing app data or reinstalling.
- No learner data is transmitted to a server by this static reviewer.

The offline illustrations in bank/stimulus-figures.js use inert sample screens and masked information.
