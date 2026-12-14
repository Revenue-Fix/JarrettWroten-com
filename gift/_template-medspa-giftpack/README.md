# Med Spa Speed To Lead Gift Pack: master template

This folder is the one master copy of the med spa gift page. Every med spa gift page is built from it, so a fix made here reaches every page on its next build.

The underscore folder name keeps GitHub Pages from publishing this folder.

## What is in here

- template.html: the full page with {{TOKENS}} where shop facts go. Section order: hero, Quick Win, the 8 texts and emails with the location switcher, DIY vs. Done-For-You, the three accordions, quote, You're Not Alone, Get Booked, Always Solve In This Order, final audit ask.
- assets/: site.js (scroll engine and timelines), site.css, gift.js, comet.js, tailor.js, fonts, vendor. Shared, never shop specific.
- shops/<slug>.json: one shop's facts: name, short name, domain, services line in Text 2, hours line in Email 2, hero line, and 1 to 3 locations with name, phone and street address.
- shops/<slug>.quickwin.html: that shop's Quick Win section, the one real gap found on its own site.
- build.py: renders a shop file into gift/<slug>/.

## Making a page for a new med spa

1. Copy shops/bellagio-med-spa.json to shops/<new-slug>.json and fill in the new shop's verified facts.
2. Copy shops/bellagio-med-spa.quickwin.html to shops/<new-slug>.quickwin.html and rewrite it around a real gap on that shop's site. Keep the eyebrow "QUICK WIN WE SPOTTED ON YOUR SITE".
3. Run: python3 gift/_template-medspa-giftpack/build.py gift/_template-medspa-giftpack/shops/<new-slug>.json
4. Run motion_check.py, the copy button test and factory-runner check --dashes before anyone sees it.

One location drops the switcher and the "They asked about" lines. Two locations drop the third line.

## Rules that live in the template

- The words inside the 8 texts and emails never change. Only the shop name, phone, address, domain, services and hours fill in.
- No dashes in visible copy. No Get Picked sample or spec site on this page.
- The quote is attributed to Jarrett Wroten with no course name.
- The compliance notes stay at full strength.
