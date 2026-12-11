# travelwithsrs.com rebuild

React + Vite recreation of the current SRS East trip site. There is no Joomla or YOOtheme runtime, and no UIKit JavaScript.

## Run

```bash
npm install
npm run dev
npm run build
```

`npm run dev` starts the Vite dev server. `npm run build` writes `dist/`. Serve that folder from the site root `/` with SPA fallback so routes such as `/faq` load `index.html`.

## Source

Live site `https://www.travelwithsrs.com/`, fetched on **11 December 2026** with a normal desktop Chrome user agent. No admin area was used.

Each HTML response was treated as untrusted. Scripts, iframes, embeds, tracking, meta refresh, and cloaking snippets were not copied. Joomla email-cloak scripts were not included; the addresses they reveal to visitors (`SRS@thegragroup.com`, `groupair.gra@altour.com`, `info@MayakobaGolf.com`) are plain mailto links.

The 2025 Wayback Costa Rica trip (Guanacaste, February 10–15, 2025, trip-grid PDF, green “Register Here” button) is not this site and is not in the app.

## Compromised page

| Page | What was on the live response | Handling |
| --- | --- | --- |
| `/resort` | Injected spam page titled “TUKULTOTO…”, hidden blocks, and links to unrelated domains (gambling and Samsung-clone hosts). No Japanese text; the injection is Indonesian gambling spam plus a cloaked storefront. | The live URL was not copied. The page is rebuilt from a saved clean srseast.com Resort HTML file (11 December 2026). Scripts were dropped. Ten photos are in `public/images/resort/`. |

These Resort children were checked and did not contain spam, hidden blocks, or unrelated links. Their visible copy and photos are included:

- `/resort/restaurants`
- `/resort/bar-lounges`
- `/resort/spa`
- `/resort/golff`

## Pages

| Route | Menu label |
| --- | --- |
| `/` | Home |
| `/resort` | Resort |
| `/resort/restaurants` | Restaurants |
| `/resort/bar-lounges` | Bars and Lounges |
| `/resort/spa` | SPA |
| `/resort/golff` | GOLF (original path keeps the doubled f) |
| `/playa-del-carmen` | Around |
| `/optional-tours` | Excursion |
| `/faq` | FAQ |
| `/passport` | Passport Requirements |
| `/passport/add-info` | Additional Information |
| any other path | 404 |

## Late Registration

The homepage button **Late Registration** opens:

https://forms.cloud.microsoft.com/Pages/ResponsePage.aspx?id=1l-o1AGpUUS-aeumu6GqzEe3amSUlO1Euqwn_IZ_i8lURDVCTUlHRFE4NTVSVFZOQjBRQ1FDOTRXWS4u

## External links kept

- Late Registration — Microsoft Form above
- Have a Question? Click Here! — https://forms.office.com/r/J8gGqJ4wHR
- Still Have Questions? Click Here! (FAQ) — https://forms.office.com/pages/responsepage.aspx?id=1l-o1AGpUUS-aeumu6GqzEe3amSUlO1Euqwn_IZ_i8lUQUk1NjQyUTNOOTBaTU5EN0RBVlIwWTA0WC4u&route=shorturle85XCVQ/viewform
- U.S. Department of State — http://www.travel.state.gov
- The GRA Group — https://www.thegragroup.com
- American Airlines — https://www.aa.com
- United — https://www.united.com
- Delta — https://www.delta.com
- SRS@thegragroup.com
- groupair.gra@altour.com
- info@MayakobaGolf.com
- Gran Coyote tee times — https://grancoyotegolf.com/

Phone numbers printed on Additional Information (pharmacies, hospitals, emergency +52 984 122 4750, GRA 216-801-1112) are kept as text.

## Gaps

- **Homepage videos** are the two YouTube embeds from the live homepage, in order, via `youtube-nocookie.com`: `zGPUuVcJFjw` then `yc5mWhifsIc`. They sit under the amenities card, before the getaway cards. No other third-party embeds are included.
- **Resort overview** has no clean archive, so it is a placeholder.
- **One Around photo is still missing.** The live Around page points at `https://vivalatravelista.com/wp-content/uploads/2020/04/Tulum_Beach_01-scaled-e1703793080848.jpg`. That URL returns 403/401 and Wayback has no capture of it. The slot still says the photo was not recovered. The other Around images are local.
- **Theme CSS was used only as a reference** (`theme.9.css`: header `#d8c8c8`, nav `#762124`, footer `#762123`, Roboto). Styles live in `src/styles/site.css`. UIKit and `theme.js` are not shipped.
- **Fonts** Rubik and Roboto are vendored with `@fontsource` (not hotlinked).
- **Images, logos, and the favicon** are in `public/`. The welcome-reception photo is the Squarespace file the page referenced through a Gmail image proxy; the proxy URL was not kept.
- Homepage layout follows the inline styles on the live page (burgundy hero panel, leaf background, red Late Registration button, blush amenity card). It is not a pixel-perfect capture of every YOOtheme spacing quirk.
