# Technology Stack
## Technologies Used — Microburbs Chrome Extension

**Project:** Microburbs Chrome Extension  
**Team:** SUMI

---

## 1. Purpose

This document summarises the technologies, programming languages, libraries and external services used in the Microburbs Chrome Extension.

The goal is to help the team:
- Identify the technical foundation of the product.
- Understand the role of each technology.
- Support source code development and maintenance.
- Provide technical information for the README and the project report.

The content is based on the source files the team has provided. Technologies without evidence of use are not listed.

## 2. Technology Stack Overview

| Layer | Technology | Purpose |
|---|---|---|
| Browser Platform | Google Chrome | The environment that runs the Chrome Extension. |
| Extension Architecture | Chrome Extension Manifest V3 | Manages the extension's structure and lifecycle. |
| Programming Language | JavaScript | Handles logic, the API and interface interaction. |
| Markup | HTML5 | Builds the popup and the map page. |
| Styling | CSS3 | Designs the popup, sidebar and interface components. |
| Browser APIs | Chrome Extension APIs | Message passing, tab management and extension operation. |
| HTTP Communication | Fetch API | Sends requests to the Microburbs API and map services. |
| Mapping Library | Leaflet | Displays the interactive map. |
| Property Data | Microburbs API | Provides property and area data. |
| Map Data | OpenStreetMap, Esri | Provides base map data. |
| Routing Service | OpenStreetMap-based routing service | Retrieves walking routes. |

## 3. Core Technologies

### 3.1. Google Chrome Extension — Manifest V3

**Role:**

The main platform for implementing the Microburbs Chrome Extension.

**Application in the project:**

- Run the extension in the Google Chrome browser.
- Register the background service worker.
- Load content scripts on the target websites.
- Provide the popup from the extension icon.
- Manage access permissions to websites and external resources.

Main configuration file: `manifest.json`.

### 3.2. JavaScript

**Role:**

The main programming language used to build the extension's logic.

**Application in the project:**

- Detect and process addresses.
- Send API requests.
- Receive and process JSON data.
- Manage tabs and interface state.
- Control the map and user interaction.
- Exchange data between the extension's components.

Main JavaScript files:
- `background.js`
- `content.js`
- `popup.js`
- `map.js`

The current source code uses plain JavaScript; no frontend framework such as React or Vue is seen in the files provided.

### 3.3. HTML5

**Role:**

Builds the content structure of the extension's interfaces.

**Application in the project:**

- The address search popup.
- The separate map page.
- Interface elements created dynamically in the sidebar.

HTML files:
- `popup.html`
- `map.html`

### 3.4. CSS3

**Role:**

Formats and designs the user interface.

**Application in the project:**

- Format the popup.
- Design the sidebar.
- Design the information tabs.
- Create the data card layout.
- Adjust the interface when the screen size changes.
- Format the map and markers.

Main CSS files:
- `styles.css`
- `map.html` contains some internal CSS.
- `lib/leaflet.css` is referenced for the map.

### 3.5. Chrome Extension APIs

The browser APIs used in the source code:

| API | Purpose | Usage |
|---|---|---|
| `chrome.runtime` | Exchange messages between the extension's components. | Content script and background service worker. |
| `chrome.tabs` | Access the current tab and send messages to a tab. | The popup sends lookup requests. |
| `chrome.runtime.getURL()` | Create paths to resources inside the extension. | Load `map.html` into the iframe. |

The manifest also declares permissions such as `activeTab`, `scripting` and `storage`.

## 4. External Libraries and Services

### 4.1. Leaflet

**Type:** JavaScript Mapping Library

**Role:** Provides the interactive map in the extension.

**Application:**

- Display the property's location.
- Display amenity and transport markers.
- Display comparable properties.
- Create routes and display layers on the map.
- Support zooming, panning and marker selection.

Referenced files:

- `lib/leaflet.js`
- `lib/leaflet.css`

### 4.2. OpenStreetMap

**Type:** Map Data Provider

**Role:** Provides base map data.

**Application:**

- Display the street map.
- Help determine the locations of amenity points and properties.
- Is the map tile source tried first in the source code.

### 4.3. Esri World Street Map

**Type:** Map Tile Provider

**Role:** A fallback base map source.

The source code uses Esri World Street Map when the previous tile source fails to load, following the fallback-switching logic.

### 4.4. OpenStreetMap France Tiles

**Type:** Map Tile Provider

**Role:** The next fallback map source when the earlier ones fail to load.

### 4.5. OpenStreetMap-based Routing Service

**Service URL currently used:**

`https://routing.openstreetmap.de/routed-foot/route/v1/foot/`

**Role:**

Retrieves the walking route between the property and the amenity point selected by the user.

**Application:**

- Determine the route.
- Get the route distance.
- Display the path on the map.
- Estimate walking time from the distance and the speed assumption in the source code.

## 5. External Data and API Provider

### Microburbs API

**Role:** The extension's main data source.

The data groups currently integrated by the source code:

- Property geocoding.
- Automated Valuation Model (AVM).
- Property basics.
- Schools.
- Nearby amenities.
- Nearby transport.
- Negative gearing.
- Comparable sales.
- Latest rent information.
- Property and neighbourhood risks.

Detailed endpoint information is presented in `API_Integration.md`.

## 6. Development Environment and Tools

The source files provided show that the project uses standard web technologies and Chrome Extension APIs.

At present, there is not enough information to confirm that the team is using:

- Node.js or npm.
- Vite, Webpack or another build tool.
- React, Vue or a frontend framework.
- A separate database management system.
- A backend server developed by the team.

The tools above should only be added to this document once the team confirms they are used during development.

## 7. Technology Selection Rationale

The technology choices fit the goal of building a Chrome Extension:

| Technology | Reason for Use |
|---|---|
| Chrome Extension Manifest V3 | Allows data to be integrated into the web browsing experience on Chrome. |
| JavaScript | Handles the extension's logic and data exchange with the API. |
| HTML/CSS | Builds an intuitive popup and sidebar. |
| Fetch API | Connects to and retrieves data from external services. |
| Leaflet | Displays location data and an interactive map. |
| OpenStreetMap-based services | Supplement the map and walking routes. |
| Microburbs API | Provides property and area data to serve users. |

## 8. Technology Limitations and Considerations

- The extension depends on being able to access the Microburbs API.
- Displayed data depends on the endpoints and data fields that access has been granted for.
- Compatibility depends on the page structure of the two target websites.
- Map and routing services depend on an Internet connection and on the services being available.
- The Leaflet library needs to be placed in the correct location in the source package.
- Credentials and API access configuration need to be managed appropriately before the repository is made public.
