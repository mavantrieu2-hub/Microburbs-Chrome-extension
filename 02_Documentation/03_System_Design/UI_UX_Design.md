# UI/UX Design
## User Interface and User Experience Design — Microburbs Chrome Extension

**Event:** The Microburbs Hackathon — Saturday, 7 November 2026  
**Task:** Chrome Extension (Task 3 of 5)  
**Team:** SUMI

---

## 1. Purpose

This document describes the interface and user experience direction of the Microburbs Chrome Extension. The focus is on how users access Microburbs data while viewing a property listing, how information is organised, and how the extension responds in different lookup situations.

The design is based on the requirements of the Microburbs Hackathon and the objectives/scope in the Project Overview. The source code provided by the team is used as a reference to shape an interface close to the current product direction, but this document remains a product-level design; it is not intended to describe each line of HTML/CSS or to confirm that every part of the interface has been completed.

## 2. Design Goals

- **Show data in context:** Bring Microburbs data next to the listing the user is viewing.
- **Make the address easy to recognise:** Users always know which address the displayed data belongs to.
- **Prioritise useful information:** Highlight the important data and information groups that can help buyers evaluate a property.
- **Easy to read and compare:** Use consistent headings, labels, units and content groupings.
- **Clear data interpretation:** Distinguish estimated values from asking/transaction prices; do not present missing data as zero.
- **Do not interrupt listing viewing:** The information panel can be collapsed or closed; the layout should minimise covering the main content.
- **Provide a fallback:** Allow manual address entry when the extension cannot detect the address from the page.

## 3. Overall Interface

The interface is expected to have two main components:

### 3.1. Sidebar / Microburbs Information Panel

This is the main information display area, placed alongside the listing page. The panel lets users view Microburbs data without leaving the property page that is open.

Basic areas:
- **Header:** The Microburbs name, a short description of address-based information, and the actions to collapse/close the panel.
- **Navigation Tabs:** Information groups that let users switch between the overview, area information and extended data groups.
- **Content Area:** The area that displays the data of the selected tab.
- **Status/Feedback Area:** Shows the lookup status, the matched address, or error/missing-data messages when needed.

### 3.2. Manual Search Popup

The popup is opened from the Chrome extension icon and is used to enter an address or property identifier when the user wants to look up manually.

Expected components:
- The Microburbs Search name/title.
- An input field for an address or property identifier.
- A button to perform the lookup.
- A short feedback area for cases of empty input, a request that could not be sent, or a current tab that the extension does not support.

The popup is a supplementary input point; the main lookup results are presented in the sidebar on the page.

## 4. Sidebar Content Layout (Information Architecture)

The current interface direction uses five tab groups. This is an information organisation that fits the product direction shown in the source code provided by the team. Extended data groups should only be kept in the final version once the API and actual data have been confirmed.

### 4.1. Overview

**Goal:** Help users quickly grasp the most important information about the property being viewed.

**Priority content:**
- The matched address.
- The estimated valuation (AVM), if the API returns it.
- The valuation range and information about the confidence level, if available.
- Basic information such as bedrooms, bathrooms, parking spaces, dwelling type and land area, depending on the actual data.
- A location map and area context if suitable coordinates/data are available.

**Presentation principles:**
- The valuation is prominent information but must be clearly labelled as an estimate, not an asking price.
- The confirmed address must appear clearly so users can verify it.
- Fields without data must show an appropriate status and must not be filled with a value.
- The map plays a supporting role and must not overshadow the valuation and basic characteristics.

### 4.2. Details — Area Information

**Goal:** Add context about the services and places around the property.

**Expected information groups:**
- Schools.
- Nearby amenities, for example supermarkets, restaurants, cafés and green spaces/parks.
- Nearest transport and access points.

**Presentation principles:**
- Group information by type so users can scan and compare easily.
- Show distances and place names when the data is available.
- A map/markers can be used to connect the list of places with their real locations.
- Do not give the impression that the list is all the amenities in the area if the API only returns a limited set of results.

### 4.3. Investment — Investment Information (extended group)

**Goal:** Provide some reference indicators related to rent and investment potential if the API is permitted for use and returns suitable data.

**Content that may be considered:**
- Negative gearing indicators or cash flow based on the data source's assumptions.
- The most recently recorded rent information, if available.
- Assumptions or time reference points related to the calculations.

**Presentation principles:**
- State clearly that this is reference information and depends on assumptions/input data.
- Do not present the indicators as financial advice or buy/sell recommendations.
- Add a note when rent data or calculated indicators are not available.

### 4.4. Comparables — Comparable Properties (extended group)

**Goal:** Help users consult comparable properties if Microburbs provides a suitable dataset.

**Content that may be considered:**
- Comparable properties.
- Sale price and sale date if the data source provides them.
- Some basic characteristics of the comparable properties.
- Relative distance to the property being viewed.
- A map showing the locations of the comparable properties.

**Presentation principles:**
- Allow users to select a property from the list or on the map to see details.
- Make clear that comparison information is for reference only and is not an official valuation.
- Do not conclude that the selected properties are fully equivalent without confirmed comparison criteria.

### 4.5. Risks — Risks and Area Factors (extended group)

**Goal:** Present layers of information on natural risks or area factors if a permitted data source exists.

**Information groups that may be considered:**
- Natural risk layers.
- Some area factors or additional data layers provided by the API.

**Presentation principles:**
- Group information by type and describe the scope/meaning of the data.
- Distinguish data that applies directly to the property from data that is only nearby.
- Do not interpret estimated data as legal confirmation or a definitive conclusion.
- For public housing flags/indicators from the Hackathon data, state clearly that these are estimated flags, not ownership verification.

## 5. Map Experience

The map is used as a supporting visual aid for property and area information.

Expected uses:
- Mark the location of the property being viewed.
- Show nearby amenities or transport points when coordinate data is available.
- Allow users to select a point to see its name and distance.
- Optionally show a walking route to a selected point if the routing service returns a result.
- In the Comparables group, show the locations of comparable properties.

The map needs appropriate legends/labels so users can distinguish the main property, amenities and other data points. When coordinates are unavailable or a route cannot be retrieved, the interface must say so clearly and must not display a fake route as if it were actual routing data.

## 6. UI States

The interface needs to prepare the following basic states:

| State | Content to display |
|---|---|
| Initial / Ready | The extension is ready or waiting for an address to look up. |
| Loading | Matching the address or loading Microburbs data. |
| Address Matched | The address has been matched; show the address being looked up. |
| No Match | No suitable address was found, or there is insufficient basis to confirm one. |
| Partial Data | Some data groups are available, while others are unavailable or could not be loaded. |
| No Data | The API has no data for the corresponding field/information group. |
| API / Network Error | The request could not be completed due to a service or connection error. |
| Map Unavailable | Coordinates are unavailable, or the map/route could not be loaded. |

These states must use easy-to-understand language and avoid revealing unnecessary technical details.

## 7. Primary User Flows

### 7.1. Lookup while the user is viewing a listing

1. The user opens a property detail page on a target website.
2. The extension detects the address if it can be done in a permitted way.
3. The sidebar shows a processing status and the address being sent for matching.
4. Once the address is confirmed as a suitable match, the Microburbs data is loaded.
5. The user views the overall information in Overview and switches tabs when more information is needed.

### 7.2. Lookup by manually entered address

1. The user opens the extension popup.
2. They enter an address or property identifier.
3. They select the lookup action.
4. The extension passes the input into the matching process.
5. The results are displayed in the sidebar if the lookup succeeds.

### 7.3. Handling unavailable addresses or data

- If the address is not found, notify the user and allow them to re-enter it.
- If the address result is not sufficiently clear, do not display data as if the property had been exactly identified.
- If a data group is unavailable, show the status of that group separately; do not lead users to think the whole property has no information.
- If the API errors, show the status and allow a retry where appropriate.

## 8. Content and Data Presentation Principles

- Data must be tied to the matched address.
- AVM values must be clearly labelled as estimates, not asking prices.
- Missing data must be shown as unavailable; do not replace it with 0 unless 0 is an actual value from the source.
- Distances must have clear units (m or km).
- Dates must be presented consistently and in an easy-to-understand way.
- Investment information must show the assumptions and limitations of the indicators.
- Comparison information must carry a note that it is reference data.
- Public housing flags/indicators must carry a note that they are estimates and not ownership verification.
- Do not use listing descriptions or photos as content of the extension.

## 9. Visual and Usability Guidelines

- Use consistent Microburbs branding with the brand's blue tones.
- Separate the header, tab navigation and content area.
- Use information cards and content groups to support quick scanning.
- Important values can be emphasised with size/bold text, but must not overshadow labels and annotations.
- Status colours must be consistent: normal, loading, warning and error.
- The sidebar needs collapse/close actions so users can return to the listing viewing experience.
- The layout must adapt to the window width; on narrow screens, two-column areas should switch to a single column.
- Buttons and actions need clear labels; do not rely only on colour or icons to convey meaning.

## 10. Design Items to Confirm

- Whether the five tabs Overview, Details, Investment, Comparables and Risks are kept in the Hackathon submission version, or whether some tabs are only extensions.
- Which data fields will be prioritised in Overview after the team checks the actual API responses.
- How to present, or ask the user to confirm, when geocoding returns multiple candidate addresses.
- Which groups of points the map will show in the demo, and which data sources are permitted.
- How much space the sidebar takes up on the listing page, and the default behaviour when opening, collapsing or closing it.
- The final interface language (English or Vietnamese) must be agreed before handover.
