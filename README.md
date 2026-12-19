# Microburbs Smart Buyer Sidebar

**The Microburbs Hackathon — Task 3: Chrome Extension · Team SUMI**

A Google Chrome extension that shows Microburbs data in a side panel next to the property listing you are already viewing on **realestate.com.au** or **domain.com.au**. It reads only the property **address** from the page (or from an address you type), matches it through the Microburbs geocoding API, and then displays what the API actually returns for that property. It never copies listing descriptions or photos.

---

## Who it is for

Property seekers in Sydney, Australia who are weighing up a listing and want extra, clearly sourced facts about the home and its surroundings without opening several other sites.

## What you see

The panel has five tabs. Each tab loads only when you open it, so paid endpoints are not called unless you ask for them.

| Tab | What it shows | Microburbs endpoint(s) |
|---|---|---|
| **Overview** | Estimated value (labelled as an estimate, not an asking price), price range, model confidence, bedrooms, bathrooms, car spaces, dwelling type, land area, and a map with a radius control | `valuation/avm`, `basics/all` (+ nearby data for the map) |
| **Details** | Nearest train, tram, bus and ferry; supermarkets, restaurants, cafés and green space; schools with sector, level, NAPLAN and attendance when available | `schools/all`, `amenities/nearby`, `transport/nearby` |
| **Investment** | Negative-gearing status, gross yield, cash flow at two loan-to-value ratios, latest recorded rent and the yield on the estimate | `valuation/negative-gearing`, `rent-history-latest` |
| **Comparables** | Recent comparable sales as a list and as price tags on a map, with median price and how the estimate compares | `comparables/cma-comp-set` |
| **Risks** | Natural hazard and neighbourhood layers (bushfire, flood, landslide, heritage, power lines and others) shown as "on property" or distance to the nearest mapped area | `risks/all` |

On the map you can tap an amenity or transport icon to see a walking route and an estimated walking time.

## The clever step: refuse to guess the address

The geocoder returns up to ten ranked candidates, and the first one can be a different home. The extension compares the unit, street number, street name, suburb and state of each candidate with the address on the listing page, and shows data only when exactly one candidate is the same address. Otherwise it says so and asks the user to check or type the address, instead of showing another property's facts as if they were this one's.

## How it works

```
Listing page ──► content.js ──► background.js ──► Microburbs API
  (address only)   sidebar UI     all API calls     geocode → gnaf_id → data
                       │
                       └──► map.html / map.js (Leaflet, in an iframe)
```

1. `content.js` checks that the page is a property detail page, reads the address from the listing heading, and cleans it with a regular expression.
2. The address is sent to `background.js`, which calls the geocoding endpoint and gets a `gnaf_id`.
3. The valuation and basics endpoints are called with that `gnaf_id`. Other tabs call their endpoints on demand.
4. `content.js` renders the results. Fields the API does not return are shown as "Not available" and are never filled in.

If the address cannot be read from the page, or you want to look up something else, click the extension icon and enter an address or a GNAF ID (for example `GANSW…`).

## Install and run

You need Google Chrome and a Microburbs API key supplied for the Hackathon.

1. Download or clone this repository and open the `01_Source_Code/` folder. It must contain `config.example.js`, `manifest.json`, `background.js`, `content.js`, `popup.html`, `popup.js`, `styles.css`, `map.html`, `map.js` and a `lib/` folder with `leaflet.js` and `leaflet.css`.
2. In the `01_Source_Code/` folder, copy `config.example.js` and name the copy `config.js`. Open `config.js` and replace `YOUR_API_KEY_HERE` with your Hackathon API key. `config.js` is listed in `.gitignore`, so it stays on your computer. **Never commit a real key.** Without `config.js` the extension still loads, but API calls will fail.
3. Check that the host in `API_BASE` (top of `background.js`) is also listed under `host_permissions` in `manifest.json`. If they differ, Chrome blocks the request.
4. In Chrome, open `chrome://extensions`, switch on **Developer mode**, choose **Load unpacked**, and select the `01_Source_Code/` folder.
5. Open a listing detail page on realestate.com.au or domain.com.au. The Microburbs panel appears at the top right. Use the **−** button to collapse it and **×** to close it.
6. To look up an address by hand, click the extension icon, type an address or GNAF ID, and press **Look up**.

After editing any file, press the reload icon on the extension card in `chrome://extensions` and refresh the listing page.

## Data sources

| Source | Used for |
|---|---|
| **Microburbs Property Data API** | All property and area data: geocoding, valuation (AVM), basics, schools, amenities, transport, negative gearing, rent, comparable sales and risk layers |
| **OpenStreetMap** and **Esri World Street Map** | Base map tiles (the extension tries OpenStreetMap first and falls back to Esri, then OpenStreetMap France) |
| **routing.openstreetmap.de** (OSRM, foot profile) | Walking routes from the property to a selected amenity |
| **Leaflet** | Map library |

The estimated value is a model output. It is not an asking price, a sale price or a formal valuation. Public housing figures are estimates and are not proof of ownership.

## Privacy and responsible use

- The extension reads **only the property address** shown on the page, or an address you type.
- It does not collect, copy or store listing descriptions, photos or any other listing content.
- It does not scrape websites or call the portals' own services.
- The address is sent to the Microburbs API. Map tiles and walking routes are requested from the map providers above, using coordinates from the Microburbs response.
- The current version of this repository contains no API key, API output or Hackathon-restricted data files (`addresses-city-of-sydney.csv`, `public-housing-homes-city-of-sydney.csv`).

## Known limitations

- Only Sydney, realestate.com.au and domain.com.au are in scope. Other sites, states and browsers are untested.
- Address detection depends on the page heading. If a portal changes its layout, detection can fail; manual entry is the fallback.
- A geocoding candidate is accepted only if its unit, street number, street name, suburb and state equal the address read from the page. If no candidate matches, or more than one does, the panel shows a message instead of guessing. The matched address is still shown in the Overview footer.
- Not every property has data for every endpoint. Missing data is shown as unavailable.
- The Risks tab shows distance to the nearest mapped area, not direction, so it is displayed as distance bars rather than map shapes.
- The API key is loaded from a local `config.js` into the extension's background script, so anyone who installs the extension could read it. This is acceptable for a local Hackathon build but not for a public release; a production version would call a server-side proxy.

See `report.html` for the full discussion, including what works, what does not yet, and how the panel compares with the portals.

## Repository contents

```
01_Source_Code/
├── manifest.json     Extension configuration (Manifest V3)
├── background.js     Service worker: all Microburbs API calls
├── content.js        Address detection, sidebar, tabs and rendering
├── popup.html / .js  Manual address or GNAF ID search
├── styles.css        Sidebar styling
├── map.html / .js    Leaflet map shown in an iframe
└── lib/              leaflet.js, leaflet.css
```

Project documents (charter, scope, requirements, user stories, architecture, UI/UX, API integration, code structure, technology stack) are in the documentation folders of this repository. The deliverables are `README.md`, `report.html`, `pitch.mp4` and `demo.mp4`.

## Third-party notices

Leaflet is © Vladimir Agafonkin and contributors (BSD-2-Clause). Map tiles are © OpenStreetMap contributors and © Esri and its data providers, and are used under each provider's terms.
