# Site split: jarrettwroten.com reverted, med spa moves to medspa.jarrettwroten.com

Orders: Jarrett, Dec 15 2026, 1:36 to 1:38 AM PT (via GLP5) and 1:45 AM PT direct: "Put all the med spa copy onto the medspa sub domain and then revert our old website back". Go-live yes for medspa.jarrettwroten.com plus the DNS record: Jarrett, Dec 15 2026 (question card t672s1955).

## 1. Base commit for the revert
**c2dd362** (Dec 10 2026, 3:21 AM PT, "Home: drop unverified 'paying'") is the last commit before the med spa turn. The next index.html commits (e5ea07f onward, Dec 10 11:17 PM PT, then 8238d11 "Home leads with med spas", Dec 11) start the med spa copy.

Restored from c2dd362, word for word: index.html, get-booked, get-picked, get-found, about, portfolio, book, demo (index, site.css, site.js, tailor.js), work/dylan-prorok, las-vegas-web-design, how-to-get-more-customers, privacy, 404.html, get-chosen, robots.txt, sitemap.xml, assets/jw/og.jpg, services/* (10 pages), audit/* (29 pages).

Kept on top (tonight's fixes only):
- a7215c0 intro timing: `__iDUR=5400` and its A/B/C/FF values; style.css and site.js at live main (cache tags intro1).
- Boska italic: the self-hosted Boska faces sit in the c2dd362 head unchanged; the hero treatment c2dd362 carries is the dcb993a treatment that 6f0b55f and 78bbf17 restored (rvs-pf.js draws "More Consistently.", RVQ default pinyon-gold-together).
- Purple CTA glow and comet: shared assets/home/site.css, site.js, chrome.js and demo/comet.js stay at live main (cache tag cta1).
- Chrome 83 fallbacks: top/right/bottom/left longhands before every single-value inset in inline styles (tools/techport.py), the bar-gap-fallback header block from 608d47f, the r11d-pcf 16:9 carousel fallback on home and /get-picked/, and nofg in shared site.js and preview-shared/page.js.
- Asset cache tags on restored pages are set to live main's tags so the fixed shared files load fresh.
Nothing else from Dec 10 to Dec 15 is carried over. No new copy was written.

Not restored on purpose: gift pages Jarrett removed on Dec 14 (Round 11) stay removed; picked/3rd-set-smiles and picked/luxe-laser stay deleted.
Removed from main: llms.txt (added Dec 11 as med spa copy; it now lives on the subdomain).

## 2. medspa.jarrettwroten.com (folder: medspa-site/)
Built by tools/build_medspa.py from live main a7215c0, so every med spa line is exactly as it is live tonight.
- / : the 3-pillar code hero (/workspace/hero-3pillar-20261215/hero.html), noindex removed, canonical set.
- /overview/ : the full med spa homepage from live main (5 Stages, Get Booked, Get Picked, Get Found, Dylan, Before Your Call, Two Ways To Start, FAQ), asset paths made root-relative.
- /get-booked/, /get-picked/, /get-found/, /med-spas/, /book/ (med spa framing), /demo/ (The Plan), /about/, /portfolio/, /work/dylan-prorok/, /privacy/, /aurelia-aesthetics/, 404.html.
- /gift/<17 slugs>/ plus gift/_template-medspa-giftpack (the gift builder).
- Own sitemap.xml, robots.txt, llms.txt, CNAME (medspa.jarrettwroten.com). Shared folders assets/, preview-shared/, _brand/, demos/dylan-prorok/, services/svc.css copied in.
- Links and assets are root-relative, so the folder works as its own origin. Canonical and share tags are absolute on medspa.jarrettwroten.com. Any link to a page that only exists on the brand site goes to https://jarrettwroten.com.

## 3. Wiring (decided and partly done)
Recommended and in motion: a second GitHub repo under Revenue-Fix (name medspa-jarrettwroten) with GitHub Pages and the CNAME file. Cloudflare: medspa is a DNS-only CNAME to revenue-fix.github.io (done by the router on Jarrett's yes). It skips the proxied gift-subdomains Worker, so nothing else in Cloudflare changes.
Rejected: subfolder plus a Cloudflare proxy rule. It needs a Worker rewrite on every request and keeps both sites in one repo.
Tradeoff: two repos share copies of assets/home. A shared-asset fix now has to land in both; tools/build_medspa.py rebuilds the subdomain folder from any main commit.
SEO: Google treats the subdomain as its own site. The moved pages lose the main domain's history. jarrettwroten.com is young and low-authority, so the loss is small. The stubs carry canonical tags to the new URLs, and Google treats an instant meta refresh as a permanent redirect.

## 4. Redirect map (stubs on the reverted main; meta refresh 0 + canonical + JS that keeps ?query and #hash; noindex, follow)
| Old path on jarrettwroten.com | New URL |
|---|---|
| /med-spas/ | https://medspa.jarrettwroten.com/med-spas/ |
| /aurelia-aesthetics/ | https://medspa.jarrettwroten.com/aurelia-aesthetics/ |
| /gift/3rd-set-smiles/ | https://medspa.jarrettwroten.com/gift/3rd-set-smiles/ |
| /gift/aesthetics-az/ | https://medspa.jarrettwroten.com/gift/aesthetics-az/ |
| /gift/austin-eye/ | https://medspa.jarrettwroten.com/gift/austin-eye/ |
| /gift/beauty-revival-barn/ | https://medspa.jarrettwroten.com/gift/beauty-revival-barn/ |
| /gift/bellagio-med-spa/ | https://medspa.jarrettwroten.com/gift/bellagio-med-spa/ |
| /gift/beso-wellness-and-beauty/ | https://medspa.jarrettwroten.com/gift/beso-wellness-and-beauty/ |
| /gift/brimhall-eye/ | https://medspa.jarrettwroten.com/gift/brimhall-eye/ |
| /gift/empower-aesthetics-and-wellness/ | https://medspa.jarrettwroten.com/gift/empower-aesthetics-and-wellness/ |
| /gift/enhanced-aesthetics-and-wellness/ | https://medspa.jarrettwroten.com/gift/enhanced-aesthetics-and-wellness/ |
| /gift/eye-clinic-of-austin/ | https://medspa.jarrettwroten.com/gift/eye-clinic-of-austin/ |
| /gift/glamwright-medical-boutique/ | https://medspa.jarrettwroten.com/gift/glamwright-medical-boutique/ |
| /gift/hobgood-facial-plastic-surgery/ | https://medspa.jarrettwroten.com/gift/hobgood-facial-plastic-surgery/ |
| /gift/luxe-laser/ | https://medspa.jarrettwroten.com/gift/luxe-laser/ |
| /gift/my-eye-consultants/ | https://medspa.jarrettwroten.com/gift/my-eye-consultants/ |
| /gift/summerlin-center-for-aesthetic-dentistry/ | https://medspa.jarrettwroten.com/gift/summerlin-center-for-aesthetic-dentistry/ |
| /gift/vip-plastic-surgery/ | https://medspa.jarrettwroten.com/gift/vip-plastic-surgery/ |
| /gift/westlake-eye-specialists/ | https://medspa.jarrettwroten.com/gift/westlake-eye-specialists/ |

Handled by GitHub Pages alone: all of the above (stub pages).
Needs Cloudflare only for true 301 status codes, which would mean proxying the apex. Not needed for links to keep working.

Paths that exist on both sites, with no redirect: /get-booked/, /get-picked/, /get-found/, /book/, /demo/, /about/, /portfolio/, /work/dylan-prorok/, /privacy/. On jarrettwroten.com they show the pre-med-spa pages again. A med spa outreach link that pointed at one of these on the main domain lands on the brand version, not a 404.
Gift pages that stay on main (12): air-supply, az-auto-aesthetics, blindside-tattoo, modena-hair-institute, precision-window-tint, pure-plumbing-and-air, richner-air-conditioning, team-acme, tier-1-tint-wraps-ppf, top-tech-air-conditioning-and-heating-services, travek, true-north-air-conditioning. Their only med spa line is the footer "Med Spas" link, which now goes through the /med-spas/ stub to the subdomain.
audit/index.html and services/index.html (stubs added Dec 11) now point to the brand home instead of /med-spas/.

## 5. Deploy order
1. Push medspa-site/ as the root of Revenue-Fix/medspa-jarrettwroten and turn on Pages (standalone copy: /workspace/medspa-jarrettwroten-20261215).
2. Confirm https://medspa.jarrettwroten.com/ and every redirect target return 200 with HTTPS.
3. Push commit 1 of branch site-split-20261215 (the revert plus stubs, without medspa-site/) to main, fast-forward.
