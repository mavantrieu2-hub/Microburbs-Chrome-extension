# System Architecture
## Microburbs Chrome Extension

**Event:** The Microburbs Hackathon — Saturday, 7 November 2026  
**Task:** Chrome Extension (Task 3 of 5)  
**Team:** SUMI

---

## 1. Purpose

This document describes the proposed high-level architecture of the Microburbs Chrome Extension: the main components of the solution, the role of each component, and how data flows from the property website to the extension's information panel.

This is a **System Design** document, focused on how the solution is organised at the logical level. It is not a detailed description of the source code or technical configuration. Topics such as the code directory structure, manifest, browser permissions, credential management and endpoint details will be presented in `04_Technical_Documentation/`.

The design is built mainly from:
- The Microburbs Hackathon Chrome Extension brief.
- `Project_Charter.md`, `Project_Objectives.md` and `Project_Scope.md`.
- The source code provided by the team, used as a reference to keep the architecture close to the solution direction the team is developing.

## 2. Solution Overview

The Microburbs Chrome Extension is a Google Chrome extension designed to display information provided by Microburbs alongside the property listing the user is viewing.

The solution focuses on one main flow:

1. The user opens a property detail page on a target website, or actively enters an address into the extension.
2. The extension obtains the necessary address from the page being viewed in a permitted way; if it cannot be detected, the user can enter the address manually.
3. The address is sent to a geocoding service to find and match the appropriate property.
4. Once the property identifier has been determined, the extension queries the Microburbs data that is available and permitted for use.
5. The extension presents the results in a dedicated information panel next to the listing.

The initial geographic scope focuses on Sydney, Australia; the target websites are `realestate.com.au` and `domain.com.au`. The specific data displayed depends on the data fields the API actually returns for the address being looked up.

## 3. Design Principles

- **Address-first:** The address is the main input for identifying the correct property before data is queried.
- **Address matching before property lookup:** Property data is not retrieved if the address has not been appropriately matched.
- **Microburbs as the property-data source:** Prioritise data from the Microburbs API or other permitted sources.
- **Address-only interaction:** Only read the address being viewed or use an address entered by the user; do not collect or copy listing descriptions and images.
- **Clear data meaning:** Distinguish estimated values from asking prices or transaction prices; do not fabricate values for missing data fields.
- **Graceful handling:** Clearly show when an address is not found, the API errors, or data is unavailable.
- **In-context experience:** Bring additional information to users right next to the listing, limiting the need to switch between multiple lookup pages.

## 4. High-Level Logical Architecture

The solution is divided into the following logical component groups:

### 4.1. Property Website Context

The property website the user is viewing, which in the initial scope consists of `realestate.com.au` and `domain.com.au`.

Role:
- Provides context about the page and the property the user is viewing.
- Is where the extension detects the address, if the detection method is permitted and suitable.
- Is not a source from which the extension copies listing descriptions or images.

### 4.2. Chrome Extension Interface

The user interface layer of the product, expected to have two interaction points:

- **Sidebar/Information Panel:** The area that displays Microburbs data alongside the listing.
- **Manual Search Popup:** A small window for users to enter an address or property identifier when needed.

The sidebar is where the main results are presented. The popup supports entering lookup information and does not replace the main information panel.

### 4.3. Address Acquisition and Matching

This component receives the address from the page being viewed or from manual user entry, then sends the address to the Microburbs geocoding service.

Responsibilities:
- Receive the address input.
- Normalise the address to the extent needed for matching.
- Receive the list of results/candidates from the geocoding service.
- Determine the appropriate property identifier to use in the next query step.
- Handle cases where no result is found or where multiple results are not sufficiently clear.

The brief describes the geocoding API as able to return up to 10 candidates, sorted by relevance. The design must avoid assuming that the first candidate is always correct; the rule for confirming a result needs to be finalised during implementation and testing.

### 4.4. Microburbs Data Retrieval

After the address has been appropriately matched, the data retrieval component uses the property identifier to fetch data from the Microburbs API.

The foundational data groups given as examples in the brief are:
- **Property Valuation (AVM):** The estimated valuation, the valuation range and information about the confidence level, if the API provides it.
- **Property Basics:** Basic information such as bedrooms, bathrooms, parking spaces, dwelling type and land area.

The team's reference source code also shows an intention to use additional data on schools, amenities, transport, investment/rent information, comparable properties and risks. These are extended data groups; they should only be included in the product/demo scope once the team has confirmed the endpoints, the actual data and the appropriate usage rights.

### 4.5. Data Presentation and Map View

The presentation component receives the retrieved data, organises it into information groups and displays it in the sidebar.

The map is a visual aid for location data. It can show the property's location, surrounding amenities or transport points, and comparable properties when the corresponding data is available.

The map and location data do not replace the address matching step. Every displayed data point must be tied to the identified property and have an appropriate data source.

## 5. Conceptual Architecture

```text
                    Property seeker
                          |
                          v
         Listing website or address entry
                          |
                          v
               Chrome Extension Interface
              (Sidebar + Manual Search Popup)
                          |
                          v
             Address Acquisition & Matching
                          |
                          v
              Microburbs Geocoding Service
                          |
              Matched address / Property ID
                          |
                          v
               Microburbs Data Retrieval
                 /                  \
                v                    v
        Property Valuation     Property Basics
         (AVM estimate)     (beds, baths, parking,
                              type, land area)
                 \                  /
                  \                /
                   v              v
               Data Presentation Layer
                          |
             +------------+-------------+
             |                          |
             v                          v
      Information Panel             Map View
      (facts and labels)    (location context, if available)
```

This diagram describes the logical architecture at a conceptual level. Extended data groups such as schools, amenities, transport, investment, comparables and risks can be added to Data Retrieval and Data Presentation once the API and usage scope have been verified.

## 6. Primary System Flow

### 6.1. Lookup from an address on a listing

1. The user opens a property detail page on a target website.
2. The extension checks whether the page is within the supported scope and whether the address can be obtained in a permitted way.
3. The address is passed to the matching step.
4. The Microburbs geocoding service returns the address/candidate results and the corresponding identifier.
5. The extension uses the appropriate identifier to query property data.
6. The received data is processed and displayed in the sidebar.

### 6.2. Lookup by manually entered address

1. The user opens the extension popup.
2. The user enters an address and submits the request.
3. The extension passes the address into the same matching process as the automatic flow.
4. When the address has been determined to be a suitable match, the extension continues to query and display the data.

### 6.3. Unsuccessful lookups

- **Address not found:** Notify the user and allow them to re-enter it.
- **Unclear address result:** Do not attach data to a property that has not been confirmed; there must be a way to ask the user to clarify, or the lookup stops.
- **API has no data:** Display the fields that have data and clearly show the parts that are unavailable.
- **API or connection error:** Show an appropriate status message; do not display unverified data as a valid result.

## 7. Data and External Boundaries

- The address from the listing or entered by the user is the input for geocoding.
- The Microburbs API is the primary source for the displayed property data.
- External map/routing services may be used to visualise locations and walking routes if consistent with the design and terms of use.
- Do not collect or copy listing descriptions and images.
- The two CSV files provided specifically for the Hackathon may only be used within the time limits/guidelines; do not republish or commit them to the repository.
- Do not commit API output or hidden judging data to the public repository.
- Data fields absent from the API response must not be inferred or fabricated.

## 8. Design Decisions to Confirm

- The rule for determining a matching address when geocoding returns multiple candidates.
- Which data groups will be kept in the demo version: only AVM/Property Basics, or also Nearby, Investment, Comparables and Risks.
- How to handle missing data in each group so users do not mistakenly conclude the property lacks that characteristic.
- Which map source and routing service are chosen for the demo, along with attribution requirements.
- How to lay out the sidebar so that it adds information without covering too much of the listing content.
