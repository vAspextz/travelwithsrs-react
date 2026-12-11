# travelwithsrs.com rebuild

A React + Vite rebuild of the SRS East customer-incentive trip site. It follows the last clean Internet Archive capture of [travelwithsrs.com](https://www.travelwithsrs.com/). There is no Joomla or YOOtheme runtime. Nothing was copied from the live site.

## Run

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

`npm run dev` serves the app with Vite. `npm run build` writes a static bundle to `dist/`.

## Wayback snapshots

Primary source, and the last clean homepage capture:

- **2025-03-20 19:36:18 UTC** (`20250320193618`)
- URL: `https://www.travelwithsrs.com/`
- Digest: `2W4F4NEXNKIJFWZOKIOX5FYCENFIU7PQ`
- Fetched with the identity flag, no Wayback toolbar: `https://web.archive.org/web/20250320193618id_/https://www.travelwithsrs.com/`

That HTML is byte-for-byte the same page as the **2025-02-06 18:18:53 UTC** capture (`20250206181853`, same digest).

Earlier clean captures of the same URL, used only to date the hack and to see when the menu and registration link changed:

| Timestamp | Digest | What it is |
| --- | --- | --- |
| 2024-09-18 14:20:49 UTC (`20240918142049`) | `WOGFKDPA3J23MVABNXGSQDCTVGVCGQGN` | Clean. Shorter menu (no Resort submenu, no Passport). “Register Here\*” had no `href`. |
| 2024-11-25 06:42:23 UTC (`20241125064223`) | `3GN5ZUDBKJM76P25A7MTVR6XQRTVMD3U` | Clean. Full menu. “Register Here\*” points at the Microsoft Form. |
| 2025-02-06 18:18:53 UTC (`20250206181853`) | `2W4F4NEXNKIJFWZOKIOX5FYCENFIU7PQ` | Clean. Same document as 2025-03-20. |
| 2025-03-20 19:36:18 UTC (`20250320193618`) | `2W4F4NEXNKIJFWZOKIOX5FYCENFIU7PQ` | Last clean HTML capture. This rebuild. |

CDX query used for the homepage:

`https://web.archive.org/cdx/search/cdx?url=www.travelwithsrs.com/&output=json&fl=timestamp,original,statuscode,mimetype,digest`

Host-wide listing:

`https://web.archive.org/cdx/search/cdx?url=www.travelwithsrs.com/&matchType=prefix&output=json&fl=timestamp,original,statuscode,mimetype,digest&collapse=urlkey`

## When the hack appears to have started

The Internet Archive does **not** contain a spam capture, so the hack cannot be pinned to a day inside the archive.

Evidence:

- Every homepage HTML capture from 2024-09-18 through 2025-03-20 is the English SRS East Guanacaste trip page. None of them contain Japanese text, casino or pharma keywords, `display:none` blocks, `eval(`, `atob(`, base64 payloads, or a meta refresh.
- The only 200-status HTML URL in the CDX index for this host is the homepage. `robots.txt` appears only as redirects. Subpages, CSS, images, and the trip-grid PDF were never archived.
- The newest CDX row for the homepage is **2025-07-14 13:40:17 UTC** (`20250714134017`). It is an HTTP 301 of `http://travelwithsrs.com/` with no HTML body.
- There is no 2026 capture in the CDX results.

The hack therefore began **after 2025-03-20 19:36:18 UTC**. Wayback never saved the defaced pages, so there is no earlier spam timestamp to quote. This rebuild does not request the live host.

## Pages

Routes match the menu in the 2025-03-20 homepage.

| Route | Menu label | Body recovered? |
| --- | --- | --- |
| `/` | Home | Yes, from the snapshot |
| `/resort` | Resort | No. URL was never archived |
| `/resort/restaurants` | Restaurants | No |
| `/resort/bar-lounges` | Bars and Lounges | No |
| `/resort/spa` | SPA | No |
| `/resort/golff` | GOLF | No. Original path keeps the doubled `f` |
| `/playa-del-carmen` | Around | No. Menu label is Around; path is the original slug |
| `/excursion-day-tours` | Excursion Day Options | No. Homepage told guests to read it before registering |
| `/optional-tours` | Optional Tours | No |
| `/faq` | FAQ | No |
| `/passport` | Passport Requirements | No. The footer passport note is on every page |
| `/passport/add-info` | Additional Information | No |
| `/trip-grid` | View Trip Grid | Stand-in. The PDF was not archived |
| any other path | 404 | Not a page on the original site |

Unrecovered routes still use the original header, menu, passport note, COVID notice, and footer. The article area says the body was not in the archive. It does not invent resort, tour, or FAQ copy.

## External links kept

These were ordinary links in the clean homepage, not injected markup.

- Have a question? Click Here! — https://forms.gle/EpeQ4nbPEisbVqeS8
- Register Here\* — https://forms.office.com/Pages/ResponsePage.aspx?id=1l-o1AGpUUS-aeumu6GqzP7tBY70XlFKnZDx2PnevK1UMzJQT1dRTlZWQ05MVjJRM0Q2SVFPTkhPUy4u
- U.S. Department of State passport information — http://www.travel.state.gov
- Copyright 2024, The GRA Group — https://www.thegragroup.com

The registration control on the clean snapshot is the green **Register Here\*** button. It links to that Microsoft Form. No archived capture contains the words “Late Registration”. The September 2024 capture showed the same button label with no destination.

## What was left out or could not be matched

- **No scripts.** The snapshot loaded UIKit, `theme.js`, and a small email-cloak snippet. Those were not copied. The menu, dropdowns, sticky header, and mobile off-canvas are React and CSS.
- **No iframes or embeds.** The homepage embedded two YouTube videos. They are not in this rebuild:
  - `https://www.youtube.com/embed/0LS-WIgKbrs?start=16&end=125&loop=1&playlist=0LS-WIgKbrs`
  - `https://www.youtube.com/embed/psZc1x1TQNI?loop=1&playlist=psZc1x1TQNI;start=8`
- **No analytics, meta refresh, or redirects** were present in the clean HTML, and none were added.
- **Stylesheet missing.** `/templates/yootheme/css/theme.9.css` was never archived. Layout and color are rebuilt in `src/styles/site.css` from the saved HTML. Button color `#4cb050`, padding, and 30px type come from the inline styles on the snapshot. Hero lines use the snapshot’s `hero-custom` treatment: Arial, uppercase, whitesmoke. A dark scrim sits on the hero photo so that light type stays readable; the original overlay, if any, was in the missing stylesheet.
- **Logo files missing.** Header, hero, and footer logos (`rsr-header-logo-*`, `srs-logo-white-*`, `gra-logo-white-*`) and the favicon were never archived. They are text marks in `public/images/`, not the original artwork. The passport illustration is a stand-in for `passport-0097d964.png`.
- **Three card photos missing** from `/templates/yootheme/cache/`: `include-air.jpeg`, `includes-maid.jpeg`, `includes-desk.jpeg`. Those cards keep the original sentences and show a placeholder.
- **Photos that were saved** are the four images hotlinked in the snapshot, downloaded into `public/images/` (not hotlinked):
  - Hero background, Booking.com image `426623749`
  - Waterfall card, kimkim / Llanos de Cortez
  - All-inclusive card, Marriott `LIRWI` golf photo
  - Welcome-reception card, Marriott Westin Conchal photo
- **Trip grid PDF missing:** `/images/SRSEast_CostaRica2025_TripGrid_Wk2-Draft11.pdf`. The button still says “View Trip Grid” and opens `/trip-grid`, which explains the gap.
- **Subpage articles missing.** See the table above. The September 2024 menu did not yet include the Resort children or Passport items; those links are taken from the later, complete clean snapshot.
- **No on-site form.** The captured homepage has no `<form>`. Questions and registration were external links, which are preserved. There was no Joomla form to stub. FAQ’s form, if it had one, was on a page the archive does not have.
- **Homepage copy kept as written**, including the accommodations line “Wild Orchid in Montego Bay” and the COVID sentence “you are ultimately responsibility…”.
- **Footer treated as sitewide.** On the only captured page the passport note, COVID notice, and copyright bar sit in the YOOtheme footer region, so every route shows them.
- **Desktop menu breakpoint** is 1040px so the long labels fit. The original UIKit breakpoint was 960px.
- A rendered pixel diff against the live Wayback replay was not done. Replaying the snapshot would request `/templates/...` from the live host through the page’s `<base href>`. Those assets were not archived, and the live host was not contacted.
