# Search engine setup (19 December 2026)

| Service | Status | How it was done |
|---|---|---|
| Google Search Console | Domain property `uscontainersolutions.com` verified | DNS TXT record `google-site-verification=kA2ePwgAMBdKoIGbP07102uVHWo4mFKajPJ0F9M-PM8` on `@` in Cloudflare |
| Google sitemap | `https://uscontainersolutions.com/sitemap.xml` submitted, status Success, 91 pages discovered | Search Console, Sitemaps |
| Google indexing requests | Home page and two blog posts (3 bedroom homes, sheds) requested; the daily quota for the new property was then used up | URL inspection, Request indexing |
| Bing Webmaster Tools | Site `https://uscontainersolutions.com/` added and verified, sitemap submitted (Processing) | DNS CNAME `d8c9e0d28a7c3af044d95dae6ac17c64` to `verify.bing.com` (DNS only) in Cloudflare |
| IndexNow | All 91 sitemap URLs submitted to `api.indexnow.org` (202) and `www.bing.com/indexnow` (200) | Key file `public/97ad54d7c9c05e950e5bb105d310d8e0.txt` |

## Keep these DNS records

Removing the Google TXT record or the Bing CNAME can cancel verification. Do not delete them.

## Still to do

- Google index requests tomorrow (the quota resets daily): the insulated containers post, `/blog`, `/inventory`, the homes, 20ft and 40ft landing pages.
- Re-submit changed URLs to IndexNow whenever pages change:
  `POST https://api.indexnow.org/IndexNow` with `host`, `key`, `keyLocation` and `urlList`.
- Check Search Console "Pages" and "Performance" and Bing "Site Explorer" in a week; fill the Performance tab of the blog report from them.
- An old 2021 sitemap entry (`http://uscontainersolutions.com/sitemap.xml`, "Couldn't fetch") still shows in Search Console. It can be removed from the Sitemaps page; it does no harm.

## 22 December 2026 update

- Sitemap resubmitted in Search Console (93 pages discovered); IndexNow sent for the 2 new posts and 6 related URLs (200 from both endpoints).
- Google "Request indexing" hit the daily quota again, so these still need requesting: `/blog/used-20ft-shipping-container-for-sale`, `/blog/refrigerated-shipping-containers-new-vs-used`.

## 27 December 2026 update

- Sitemap (95 URLs) resubmitted to Google Search Console and Bing Webmaster Tools; IndexNow sent for the new and changed URLs (200 from both endpoints).
- Google "Request indexing" hit the daily quota, so request these later: `/blog/shipping-container-homes-prices`, `/blog/high-cube-shipping-container-for-sale`, `/blog/used-20ft-shipping-container-for-sale`, `/blog/refrigerated-shipping-containers-new-vs-used`.

## 31 December 2026 update

- Four posts went live. Sitemap (99 URLs) resubmitted to Google Search Console and Bing Webmaster Tools; IndexNow sent for the new and changed URLs (200 from both endpoints).
- Google "Request indexing" hit the daily quota, so request these later: `/blog/used-40ft-shipping-container-for-sale`, `/blog/40-foot-shipping-container-price`, `/blog/one-trip-shipping-container`, `/blog/20-foot-container-price`.

## 2 January 2027 update

Two posts published. Sitemap resubmitted to Google (101 discovered pages) and Bing, IndexNow accepted (200). Google "Request indexing" refused for daily quota.
