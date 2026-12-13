# Code Structure
## Source Code Structure — Microburbs Chrome Extension

**Project:** Microburbs Chrome Extension  
**Team:** SUMI  
**Status:** Draft

---

## 1. Purpose

This document describes how the source code of the Microburbs Chrome Extension is organised and the responsibility of each file in the system.

The goal is to help team members:
- Understand the overall structure of the source code.
- Identify where each function is handled.
- Maintain and extend features easily.
- Understand how the components exchange data with each other.

## 2. Project Source Structure

Based on the source files provided by the team, the expected structure in the repository is as follows:

```text
01_Source_Code/
│
├── manifest.json
│
├── background.js
│
├── content.js
│
├── popup.html
├── popup.js
│
├── styles.css
│
├── map.html
├── map.js
│
└── lib/
    ├── leaflet.js
    └── leaflet.css
```

*Note: `lib/leaflet.js` and `lib/leaflet.css` are referenced in the current source code but were not in the list of files sent for review. Make sure they are present in the actual repository.*

## 3. File Descriptions

### 3.1. manifest.json

**Role:** The main configuration file of the Chrome Extension.

**Responsibilities:**

- Declare Manifest Version 3.
- Define the extension's name and version.
- Declare permissions and host permissions.
- Register the background service worker.
- Declare content scripts.
- Define the default popup.
- Declare resources that are accessible from web pages.

This is the file that defines how Google Chrome loads and manages the extension.

### 3.2. background.js

**Role:** The component that handles requests and communicates with the Microburbs API.

**Responsibilities:**

- Receive requests from other components of the extension.
- Handle the address geocoding flow.
- Query AVM and Property Basics.
- Retrieve school, amenity and transport data.
- Retrieve Investment, Comparables and Risks data.
- Handle API responses and errors.
- Return results to the content script.

This is the main component responsible for integrating external data into the extension.

### 3.3. content.js

**Role:** The component that interacts directly with the property websites.

**Responsibilities:**

- Check whether the current page is a property detail page within the supported scope.
- Detect the address on the page.
- Handle cases where the website changes its content or navigates dynamically.
- Create and manage the Microburbs sidebar.
- Manage the tabs that display data.
- Send requests to the background service worker.
- Receive data and update the interface.
- Manage some state and data caching.

The content script is the bridge between the listing website and the extension interface.

### 3.4. popup.html

**Role:** The structure of the extension's popup interface.

**Responsibilities:**

- Display the Microburbs Search title.
- Provide an input field for an address or GNAF ID.
- Provide the Look up button.
- Create an area for displaying basic feedback.

### 3.5. popup.js

**Role:** Handles interactions in the popup.

**Responsibilities:**

- Get the value the user entered.
- Check whether the input field is empty.
- Identify the current tab.
- Send the lookup request to the content script.
- Close the popup after sending the message.

The popup acts as the manual input interface, while lookup results are displayed in the sidebar on the current page.

### 3.6. styles.css

**Role:** Manages the appearance and presentation of the Microburbs sidebar.

**Responsibilities:**

- Design the header and navigation tabs.
- Format the sidebar.
- Format the data cards and information tables.
- Present the Loading and Error states.
- Design the map and related components.
- Adjust the layout to the screen size.

This file separates the presentation of the interface from the data processing logic.

### 3.7. map.html

**Role:** Provides a separate HTML page for displaying the map.

**Responsibilities:**

- Create the map display area.
- Load the Leaflet library.
- Load the map handling file.
- Create an area to display information about the selected point.

This page is embedded into the sidebar through an iframe.

### 3.8. map.js

**Role:** Handles the interactive map functionality.

**Responsibilities:**

- Initialise the Leaflet map.
- Display the property's location.
- Display amenity and transport points.
- Display comparable properties.
- Handle marker selection.
- Query walking routes.
- Display the distance and destination information.
- Exchange data with the content script via `postMessage`.

### 3.9. lib/ — External Library Assets

**Role:** Stores the external library resources used in the extension.

According to the current source code:

- `leaflet.js`: The JavaScript library used to display the map.
- `leaflet.css`: The CSS file that styles the Leaflet map components.

These two files are referenced by `map.html` and declared in `manifest.json`.

## 4. Main Component Responsibilities

| Component | Main Responsibility |
|---|---|
| manifest.json | Configure and register the extension's components. |
| background.js | Integrate the API and process data from Microburbs. |
| content.js | Detect addresses, coordinate the interface and connect the components. |
| popup.html / popup.js | Manually enter an address or GNAF ID. |
| styles.css | Design and format the sidebar interface. |
| map.html / map.js | Display and handle the interactive map. |
| lib/ | Provide the Leaflet map library. |

## 5. Communication Between Components

The main components exchange data with each other as follows:

### 5.1. Popup to Content Script

The popup sends the entered information to the content script through the Chrome Tabs API.

Message used:

`POPUP_MANUAL_SEARCH`

The information sent includes the address or GNAF ID the user entered.

### 5.2. Content Script to Background Service Worker

The content script sends requests to the background service worker through Chrome Runtime Messaging.

Main actions:

- `FETCH_PROPERTY_SUMMARY`
- `FETCH_PROPERTY_BY_GNAF`
- `FETCH_NEARBY`
- `FETCH_NEGATIVE_GEARING`
- `FETCH_CMA`
- `FETCH_RENT_LATEST`
- `FETCH_RISKS`

The background service worker processes the request and sends the response back to the content script.

### 5.3. Content Script to Map Interface

The content script exchanges data with the map page through `window.postMessage`.

Main messages:

- `MB_MAP_READY`
- `MB_MAP_DATA`
- `MB_MAP_SELECT`
- `MB_COMP_SELECT`

This exchange supports updating the map and synchronising the selection between markers and the data list.

## 6. Main Data Processing Flow

The main processing flow is organised as follows:

1. `manifest.json` registers the content script and the background service worker.
2. `content.js` detects the address from the listing page.
3. `background.js` receives the request and calls the Microburbs API.
4. The result is returned to the content script.
5. `content.js` organises the data and displays it in the sidebar.
6. When a map is needed, `map.html` and `map.js` process the map data.
7. `styles.css` formats the final interface.

## 7. Maintenance Guidelines

When changing or developing a feature:

| Change to make | File(s) to edit |
|---|---|
| Change the supported websites or the extension configuration | `manifest.json` |
| Change an API endpoint or how responses are handled | `background.js` |
| Change how addresses are detected | `content.js` |
| Change the address entry interface | `popup.html`, `popup.js` |
| Change the sidebar or layout | `content.js`, `styles.css` |
| Change how the map is displayed | `map.html`, `map.js` |
| Change colours, fonts or spacing | `styles.css` |

## 8. Notes and Limitations

- The structure above reflects the files the team has provided.
- Other libraries or files in the repository need to be added to this document once confirmed to be in use.
- Do not put real API keys or credentials into public source code.
- When adding a new feature, update the Code Structure document and the related technical documents at the same time.
