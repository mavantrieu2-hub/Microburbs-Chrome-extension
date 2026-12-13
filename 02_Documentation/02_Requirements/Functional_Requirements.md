# Functional Requirements

**Project:** Microburbs Chrome Extension  
**Event:** The Microburbs Hackathon — Saturday, 7 November 2026  
**Task:** Chrome Extension (Task 3 of 5)  
**Team:** SUMI

---

## 1. Purpose

This document describes in detail the functional requirements of the Microburbs Chrome Extension, defining what the system must do and the conditions for verifying each function.

The requirements are based on the Project Charter and Project Scope. The Project Scope has already defined 7 main functions (F-01 to F-07); this document specifies the behaviour and acceptance criteria of each function.

## 2. Functional Requirements

### FR-01. Address Detection from the Page Being Viewed

**Description:**

The extension must be able to detect the property address from the listing page the user is viewing, where this can be done in a permitted way.

**Detailed requirements:**

- Only read the address information needed to perform the lookup.
- Do not collect or copy listing descriptions, images or other listing content.
- Do not use access or data collection methods that the website's terms of use prohibit.
- If the address cannot be detected, the extension must provide a manual address entry option.

**Acceptance Criteria:**

- The extension can detect the address on a page within the supported scope when detection is permitted.
- The detected address is passed to the matching step.
- When the address cannot be detected, the extension does not guess a different address.
- The user can switch to manual address entry.

### FR-02. Manual Address Entry

**Description:**

Allow users to actively enter a property address to perform a lookup.

**Detailed requirements:**

- Provide an address input field and an action to submit the lookup request.
- Allow users to edit the address before submitting or after a failed lookup.
- Do not send a request if the address field is empty.
- A manually entered address must still be matched before property data is queried.

**Acceptance Criteria:**

- Users can enter and submit an address.
- The system notifies the user when the address is empty.
- Users can edit the address and perform the lookup again.
- A manually entered address goes through the same matching process as an address detected from a listing.

### FR-03. Address Normalisation and Matching

**Description:**

The extension must match the detected address, or the address entered by the user, against a suitable address data source before querying property data.

**Detailed requirements:**

- Use the Microburbs geocoding API according to the documentation provided.
- The `GET /v1/geocode/address` endpoint is described in the brief as able to return up to 10 candidates, sorted by relevance.
- Do not assume that the first candidate is always the exact address.
- When the result is not sufficiently clear, do not arbitrarily pick a property to continue the query.
- Only use the property identifier (`gnaf_id`) after the address has been appropriately matched.

**Acceptance Criteria:**

- The system sends the input address to the geocoding API.
- When a suitable result is found, the system obtains the corresponding identifier.
- The property data API is not called until a suitable address has been determined.
- Cases with multiple ambiguous results are handled safely.
- The address being looked up is shown so the user can verify it.

### FR-04. Querying Data from the Microburbs API (API Integration)

**Description:**

After the address has been appropriately matched, the extension uses the property identifier to query data from the Microburbs API.

**Sample endpoints given in the brief:**

| API Endpoint | Purpose |
|---|---|
| `GET /v1/geocode/address` | Match the address and obtain the property identifier. |
| `GET /v1/properties/{gnaf_id}/valuation/avm` | Retrieve the valuation, the valuation range and the confidence level of the result. |
| `GET /v1/properties/{gnaf_id}/basics/all` | Retrieve basic information such as bedrooms, bathrooms, parking spaces, dwelling type and land area. |

**Detailed requirements:**

- Only query property data after the address has been matched.
- Use the corresponding `gnaf_id` in the API request.
- Only retrieve the data fields provided by the API and permitted for use.
- Do not assume every address has all data fields.
- Do not create substitute data when the API returns no result.

**Acceptance Criteria:**

- The API request uses the identifier of the matched address.
- The system receives and processes the API response.
- Data is processed without changing the meaning or units of the original data.
- Fields not returned by the API are not automatically filled with guessed values.

### FR-05. Property Data Display

**Description:**

The extension must display the data received from the Microburbs API in a dedicated information panel alongside the listing.

**Detailed requirements:**

- Display data belonging to the matched address.
- Organise the information into groups so users can follow it easily.
- Data fields must have appropriate labels and units.
- Distinguish the estimated valuation from the asking price or actual transaction price.
- Clearly show cases where there is no data.
- Only display additional information beyond the sample APIs when the team has confirmed the data source and usage rights.

**Acceptance Criteria:**

- Users can tell which address the data describes.
- Displayed values correspond to the data returned by the API.
- Valuation figures are clearly labelled as estimates.
- Fields with missing data are not automatically replaced with 0 or a fabricated value.
- No listing descriptions or images are copied into the extension.

### FR-06. No-match Handling

**Description:**

The extension must notify the user when a property address is not found or there is insufficient basis to confirm it.

**Detailed requirements:**

- Distinguish between the case where no result is found and the case where there are multiple results but the exact one cannot be determined.
- Do not display data for a different property as if it were the result for the address the user requested.
- Allow users to re-enter or edit the address.
- Do not continue querying data when the address has not been confirmed as suitable.

**Acceptance Criteria:**

- A message is shown when no suitable address is found.
- Data is not queried with an identifier that has not been confirmed.
- Users can edit or re-enter the address.
- Data for the wrong property is not displayed.

### FR-07. API Error and Data Unavailability Handling (Error and Missing-data Handling)

**Description:**

The extension must handle cases where the API errors, does not respond, or returns incomplete data.

**Detailed requirements:**

- Distinguish errors in the address matching step from errors in the property data query step.
- Notify the user when the API cannot complete the request.
- Show a status when data is unavailable or only partially available.
- Allow users to retry the request where appropriate.
- Do not display fake or unverified data.
- Do not reveal API keys or credentials in error messages.

**Acceptance Criteria:**

- The extension does not stop abruptly when the API encounters an error.
- Users can tell the status of the lookup.
- Missing data is not replaced with fabricated values.
- Users can retry the action where appropriate.

## 3. Business and Data Rules

The following rules apply to all functions:

- Only read the address of the property being viewed or use an address entered by the user.
- The address must be matched before property data is queried.
- Do not collect, copy or store listing descriptions and images.
- Only display data from the Microburbs API or other permitted data sources.
- Valuation data must be distinguished from asking prices and transaction prices.
- Public housing flags/indicators provided in the Hackathon data are estimated information, not ownership verification.
- The two files `addresses-city-of-sydney.csv` and `public-housing-homes-city-of-sydney.csv` may only be used on the day of the Hackathon in accordance with the instructions; do not republish or commit them to the repository.
- Do not commit API keys, API output or hidden judging data to the public repository.

## 4. Open Items

The following items need to be confirmed by the team during implementation:

- The specific address detection method on each website.
- The rule for deciding when an address result counts as a suitable match.
- The data fields that can actually be retrieved from the Microburbs API.
- How to handle cases where the API returns multiple, closely similar address candidates.
- A credential protection approach suited to the extension architecture.

**Note:** This document describes intended requirements. It does not assert that all functions have been implemented or successfully tested.
