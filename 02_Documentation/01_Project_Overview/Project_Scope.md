# Project Scope: Microburbs Chrome Extension

**Event:** The Microburbs Hackathon — Saturday, 7 November 2026  
**Task:** Chrome Extension (Task 3 of 5)  
**Team:** SUMI

---

## 1. Scope Statement

The project covers the design, development and demonstration of a Google Chrome extension that allows users to look up property and related area data provided by Microburbs, using the address of the property being viewed or an address entered manually.

The initial implementation scope focuses on listings in Sydney, Australia on realestate.com.au and domain.com.au. Data is retrieved from the Microburbs API or a permitted data source, after the address has been appropriately matched.

## 2. In Scope

The items within the project scope are:

### 2.1. Platform and Website Support

- Develop the extension for Google Chrome.
- Aim to demonstrate the extension alongside listings on realestate.com.au and domain.com.au.
- Focus on the geographic scope of Sydney, Australia as per the Hackathon brief.

### 2.2. Address Input and Matching

- Receive the property address from the page being viewed, where this can be done in a permitted way.
- Allow users to enter an address manually.
- Normalise and match the address against a suitable address source.
- Handle cases where the address is not found or there is insufficient basis to confirm a match.
- Only proceed with the data lookup once the address has been appropriately matched.

### 2.3. Microburbs API Integration

- Use the Microburbs API according to the documentation, access and credentials issued.
- Send lookup requests based on the matched address.
- Receive the data fields that the API actually returns and that are permitted for use.
- Handle API errors, no-data and incomplete-data states.

### 2.4. Extension Interface and Results

- Build a dedicated information panel within the Chrome extension.
- Display the data retrieved from Microburbs for the matched address.
- Clearly show cases where there is no data or the lookup cannot be completed.
- Do not infer or display data that has no verifiable source.

### 2.5. Testing and Documentation

- Test the address detection/entry flow, address matching, API calls and result display.
- Test cases where the address does not match, the API fails or there is no data.
- Perform an independent held-out check and present it in `report.html`.
- Prepare `README.md`, `report.html`, `pitch.mp4`, `demo.mp4` and the source code as required by the Hackathon.
- Use a single public repository for all tasks the team participates in.

## 3. Out of Scope

The following items are outside the project scope:

- Developing a standalone property website or platform.
- Building features for posting listings, managing listings, contacting sellers or property transactions.
- Collecting, copying, storing or processing listing descriptions, images or other listing content.
- Scraping websites or accessing them in any way that their terms of use prohibit.
- Guaranteeing complete valuation data, transaction history, property information or any other data for all addresses.
- Creating, estimating or inferring data fields not provided by the API/permitted source.
- Verifying property ownership based on estimated public housing flags/indicators.
- Supporting browsers other than Google Chrome, or websites other than the two target platforms, within the initial implementation scope.
- Publishing or distributing API keys, credentials, API output, restricted Hackathon data or hidden judging data.

## 4. Functional Scope

| ID | Function | Scope Description |
|---|---|---|
| F-01 | Address Detection | Read the address of the property being viewed, where this can be done in a permitted way. |
| F-02 | Manual Address Entry | Allow users to enter an address manually. |
| F-03 | Address Matching | Normalise and match the address before lookup. |
| F-04 | API Request | Send a request to the Microburbs API using the matched address. |
| F-05 | Data Display | Display the data fields actually returned by the API that are permitted for use. |
| F-06 | No-match Handling | Notify the user when no suitable address is found or can be confirmed. |
| F-07 | Error and Missing-data Handling | Show the status of API errors or cases where data is unavailable. |

*Note: This table describes functional scope at the project level. It is not a detailed technical specification, nor a confirmation that every function has been implemented.*

## 5. Data Scope and Restrictions

### 5.1. Permitted Data Use

- The primary lookup data is taken from the Microburbs API or a permitted Microburbs data source.
- The address is the input used for matching and lookup.
- Only data fields that are actually available, relevant and permitted for retrieval are displayed.

### 5.2. Hackathon-provided Datasets

According to the Project Charter and the Hackathon guidelines, the following two files have their own usage restrictions:

- `addresses-city-of-sydney.csv`
- `public-housing-homes-city-of-sydney.csv`

These files may only be used on the day of the Hackathon in accordance with the instructions; they must not be republished or committed to the repository. Public housing flags/indicators are estimated data, not ownership verification.

### 5.3. Repository Restrictions

Do not put the following into the public repository:

- API keys or credentials.
- API output.
- Data files provided specifically for the Hackathon.
- Hidden judging data.

## 6. Technical and Operating Constraints

- **Browser:** Google Chrome.
- **Initial websites:** realestate.com.au and domain.com.au.
- **Geographic focus:** Sydney, Australia.
- **Data source:** The Microburbs API and other data sources if permitted.
- **Address access:** Only read the address being viewed in a permitted way, or receive an address entered manually by the user.
- **Website terms:** Do not implement access/collection methods that the websites' terms prohibit. When a valid address cannot be detected, use manual entry.
- **API dependency:** Results depend on access, usage limits, availability and API data quality.
- **Hackathon timebox:** Prioritise the core functional flow within the Hackathon time; clearly record any unfinished parts in the report.
- **Submission constraints:** `pitch.mp4` maximum 45 seconds; `demo.mp4` maximum 3 minutes; each video under 95 MB.

## 7. Scope Boundaries and Assumptions

- The two websites above are the initial supported scope according to the Project Charter; extending to other websites is not within the current scope.
- The specific data fields displayed will be confirmed after the team tests the API. The Project Scope makes no advance commitment that any specific data field exists.
- The ability to automatically detect addresses depends on whether this can be done legitimately on the website. Manual address entry is the alternative.
- Hackathon data files may only be used within the time limits and guidelines set by the organisers.
- This document describes the intended scope. Actual completion status needs to be updated after development and testing.

## 8. Scope Change Control

Any proposed scope change should be reviewed by the SUMI team before being carried out. When evaluating a change, the team should consider:

- Is the change still consistent with the Hackathon brief?
- Does it comply with data restrictions, privacy and website terms?
- Does it require additional API access, data sources or technical capability?
- Does it affect the timeline and the mandatory deliverables?

Accepted changes need to be updated consistently across the Project Charter, Project Objectives and Project Scope if they change the project's objectives or boundaries.
