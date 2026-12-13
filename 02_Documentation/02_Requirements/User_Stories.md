# User Stories

**Project:** Microburbs Chrome Extension  
**Event:** The Microburbs Hackathon — Saturday, 7 November 2026  
**Task:** Chrome Extension (Task 3 of 5)  
**Team:** SUMI

---

## 1. Purpose

This document describes the needs and expectations of users when using the Microburbs Chrome Extension.

User Stories help the development team understand what users want to do, why they need that functionality, and what outcome is considered to meet their needs.

The User Stories are based on the Project Charter, the Project Scope and the requirements of the Microburbs Hackathon brief.

## 2. User Groups

### 2.1. Property Seekers

People who are researching, comparing or considering buying property in Sydney, Australia and who want to consult additional data about a home or the related area.

### 2.2. Extension Users

People who directly use the Chrome extension to enter addresses, check matching results and view data provided by Microburbs.

### 2.3. Development and Testing Team

SUMI team members responsible for development, checking the accuracy of address matching and verifying the displayed data.

## 3. User Stories

### US-01. View Microburbs Data Alongside the Listing

**As a** person researching property,

**I want to** see Microburbs data in an information panel alongside the listing,

**So that** I have additional reference information without having to keep switching to other websites.

**Acceptance Criteria:**

- The extension can display the information panel on a page within the supported scope.
- The panel shows the address being looked up.
- Only data that has been retrieved and tied to a suitable address is displayed.
- Listing content or images are not copied.

### US-02. Enter an Address Manually

**As an** extension user,

**I want to** enter a property address myself,

**So that** I can still look it up when the extension cannot detect the address from the page I am viewing.

**Acceptance Criteria:**

- The extension provides an address input field.
- No request is sent when the address is empty.
- Users can edit and resubmit the address.
- A manually entered address must go through the matching step before data is queried.

### US-03. Check the Address Being Looked Up

**As a** home buyer,

**I want to** see the address the extension detected or the address I entered,

**So that** I can verify the displayed data is about the right property.

**Acceptance Criteria:**

- The address being looked up is clearly displayed.
- The extension does not automatically confirm an ambiguous address result.
- When there is insufficient basis for confirmation, the extension notifies the user and does not display data for another property.

### US-04. Correctly Understand Valuation Information

**As a** person considering buying property,

**I want to** know whether the displayed value is an estimate or another type of price,

**So that** I do not confuse valuation data with the asking price or transaction price.

**Acceptance Criteria:**

- Valuation figures carry a label indicating they are estimated values.
- Information and units are displayed consistently with the source data.
- Fields with no available data are not replaced with 0 or a fabricated value.
- Estimated values have appropriate annotations.

### US-05. Be Notified When an Address Is Not Found

**As an** extension user,

**I want to** be notified when no suitable address is found,

**So that** I can check and re-enter the address instead of viewing the wrong data.

**Acceptance Criteria:**

- The extension notifies the user when there is no suitable result.
- It does not continue querying with an identifier that has not been confirmed.
- Users can edit or re-enter the address.
- The extension does not display data for another property.

### US-06. Know When the API Returns No Data

**As a** person viewing property information,

**I want to** know when the API errors or data is unavailable,

**So that** I understand the information is not yet available rather than thinking the property has no such information.

**Acceptance Criteria:**

- The extension distinguishes between the success, error and no-data states.
- No values are fabricated to replace missing data.
- The action can be retried where appropriate.
- Error messages do not expose API keys or credentials.

### US-07. Protect Listing Content

**As a** person browsing property websites,

**I want** the extension to use only the address needed for the lookup,

**So that** listing descriptions and images are not collected or copied.

**Acceptance Criteria:**

- The extension only reads the address in a permitted way or uses an address entered by the user.
- It does not collect or copy listing descriptions and images.
- It does not perform access that violates the website's terms of use.
- It only sends the data necessary for the lookup process.

### US-08. Verify Data Accuracy

**As a** SUMI team member,

**I want to** compare the data the extension displays with the data returned by the API,

**So that** I can confirm the data is tied to the right property and presented accurately.

**Acceptance Criteria:**

- The input address can be cross-checked against the geocoding result.
- Displayed data is compared with the corresponding API response.
- Cases of address mismatch, missing data or API errors are recorded.
- The team performs an independent held-out check and presents the method and results in `report.html`.

## 4. User Stories to Functional Requirements Mapping

| User Story | Related Functional Requirements |
|---|---|
| US-01 | FR-01, FR-04, FR-05 |
| US-02 | FR-02, FR-03 |
| US-03 | FR-03, FR-06 |
| US-04 | FR-04, FR-05 |
| US-05 | FR-03, FR-06 |
| US-06 | FR-04, FR-05, FR-07 |
| US-07 | FR-01, FR-02 |
| US-08 | FR-03, FR-04, FR-05, FR-06, FR-07 |

## 5. Priority

The User Stories below are proposed as high priority because they relate to the core flow and the mandatory constraints of the Hackathon.

| User Story | Priority | Rationale |
|---|---|---|
| US-01 | High | The core experience of the Chrome Extension. |
| US-02 | High | An alternative address entry option is needed. |
| US-03 | High | Reduces the risk of looking up the wrong property. |
| US-04 | High | Helps users correctly understand Microburbs data. |
| US-05 | High | Handles invalid or not-found addresses. |
| US-06 | High | Ensures users recognise the status of the data and the API. |
| US-07 | High | Complies with privacy and listing data requirements. |
| US-08 | High | Supports the team's testing and result verification. |

## 6. Scope Limitations

These User Stories only cover needs that fall within the scope of the Hackathon Chrome Extension.

Functions not defined in the Project Scope are not assumed to be added, for example:

- Login or creating a separate user account.
- Saving a list of favourite properties.
- Comparing multiple properties in a standalone dashboard.
- Receiving price change notifications.
- Automatically making decisions to buy or sell property.
- Committing to display every type of Microburbs data for all addresses.

Additional functions will only be considered when the team confirms they fit the brief, have supporting data and do not exceed the project scope.
