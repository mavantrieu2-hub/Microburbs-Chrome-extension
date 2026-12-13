# Project Objectives: Microburbs Chrome Extension

**Event:** The Microburbs Hackathon — Saturday, 7 November 2026  
**Task:** Chrome Extension (Task 3 of 5)  
**Team:** SUMI

---

## 1. Primary Objective

Build a Google Chrome extension (the Microburbs Chrome Extension) that helps users look up property and related area data provided by Microburbs while they view listings, using an address detected from the page being viewed or entered manually by the user.

The extension aims to reduce switching between multiple platforms and to illustrate how Microburbs data/APIs can be applied in a real-world use case.

## 2. Specific Objectives

### 2.1. Support Address-Based Property Search

- Allow users to use the property address detected from the page being viewed, where this can be done in a permitted way.
- Provide manual address entry as an option when the address cannot be detected automatically.
- Normalise and match the address before sending a data lookup request.

### 2.2. Integrate Microburbs Data

- Connect to the Microburbs API using the access and credentials issued to the team.
- Retrieve the data fields that are actually available and relevant to the matched address.
- Do not infer or fabricate data for fields the API does not return.

### 2.3. Present Information Through Chrome Extension

- Display lookup results in a dedicated information panel of the extension.
- Help users see additional information without constantly switching to a separate lookup page.
- Clearly show the status when the address does not match, the API has no data, or the lookup request fails.

### 2.4. Ensure Responsible Data Usage

- Only read the address of the property being viewed, or use an address the user actively enters.
- Do not collect, copy or store listing descriptions, images or other listing content.
- Do not scrape or access websites in any way that their terms of use prohibit.
- Do not put API keys, credentials, API output, restricted Hackathon data or hidden judging data into the public repository.

### 2.5. Complete Project Deliverables

- Prepare a Chrome Extension that can be installed and demonstrated in the Google Chrome environment.
- Complete `README.md`, `report.html`, `pitch.mp4` and `demo.mp4` as required by the Hackathon.
- Perform and present an independent held-out check in the report.

## 3. Success Indicators

The indicators below are used to check how well the objectives have been met. They are functional test criteria and do not set specific numeric or percentage thresholds.

| Objective Area | Success Indicator | Verification Method |
|---|---|---|
| Chrome Extension | The extension installs and runs on Google Chrome in the demonstration environment. | Install and test-run the extension. |
| Address Input | Users can look up using an address detected from the page being viewed in a permitted way, or by manual entry. | Test both input flows. |
| Address Matching | The extension distinguishes a suitable address match from cases with insufficient basis for confirmation. | Test valid addresses, not-found addresses and ambiguous cases. |
| API Integration | Displayed data is retrieved from the permitted Microburbs API/source and tied to the matched address. | Cross-check the input address, API request and returned data. |
| Data Presentation | The extension displays the available data; fields without data are clearly indicated and not inferred. | Check the interface with responses that have data and with missing data. |
| Data Compliance | No collection of listing content/images, no scraping in violation of terms, and no public release of restricted data. | Review the source code, configuration and repository. |
| Documentation | README, report, pitch video, demo video and source code are prepared as required. | Check content, format, duration and file size. |
| Independent Validation | The report includes an independent held-out check. | Review the method and results in `report.html`. |

## 4. Expected Outcomes

Upon completion, the project is expected to produce:

1. A Chrome Extension that illustrates how Microburbs data can be brought into the property search and evaluation workflow.
2. A lookup flow from address to API data, with handling for address mismatches or unavailable data.
3. An information panel interface that displays the data fields actually retrieved from Microburbs.
4. A set of documents and videos to support the installation, explanation, demonstration and evaluation of the product as required by the Hackathon.
5. A report recording the team's methodology, results, limitations and independent check.

## 5. Dependencies and Conditions

Achieving the objectives depends on:

- The team being granted access to the necessary Microburbs documentation, credentials and APIs.
- The API having suitable data for one or more addresses within the testing scope.
- The team being able to match addresses reliably enough using permitted data sources/methods.
- The method of detecting addresses on the target websites being consistent with the websites' terms of use; if not, the team uses manual address entry.
- The team complying with usage limits and not publishing restricted data, per the Hackathon guidelines.

## 6. Out of Objective

The project objectives do not include:

- Building a complete property listing, buying/selling or rental platform.
- Replacing property websites or making buy/sell decisions on behalf of users.
- Committing to provide every type of property data for every address.
- Creating, estimating or inferring data when the API does not provide it.
- Extending support to browsers or platforms outside the initial scope of the Hackathon implementation.
