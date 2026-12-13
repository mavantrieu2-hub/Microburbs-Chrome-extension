# Project Charter: Microburbs Chrome Extension

**Event:** The Microburbs Hackathon — Saturday, 7 November 2026  
**Task:** Chrome Extension (Task 3 of 5)  
**Source brief:** https://www.microburbs.com.au/p/hackathon-task-chrome-extension  
**Team:** SUMI

---

## 1. Background and Business Case

Property buyers often need more than the information in a single listing to assess a home and its surrounding area. Platforms such as realestate.com.au and domain.com.au provide information about properties for sale or rent, but users may still have to look up other sources to better understand the places they are interested in.

Microburbs provides data and analytics products related to property and locations in Australia, including a Property Data API and datasets. This is a data source that can be applied to real-world lookup experiences.

The Hackathon is an opportunity to test how Microburbs data can be brought closer to users while they search for property. A Chrome Extension can demonstrate the practical value of the data and help users discover more of Microburbs' capabilities and products.

## 2. Project Purpose

The purpose of the project is to build a Google Chrome extension that helps users look up information provided by Microburbs about a property and its surrounding area, without having to constantly switch between multiple websites.

Within the scope of the Hackathon, the extension targets property listings in Sydney, Australia on realestate.com.au and domain.com.au. Users can let the extension detect the address they are viewing, or enter an address themselves. Once the address has been appropriately matched, the extension retrieves the available data from Microburbs and presents the results in a dedicated information panel.

The project also aims to show how Microburbs data can be applied in a concrete use case, thereby showcasing the value of the company's data ecosystem and API products.

## 3. Problem Statement

When viewing a property listing, buyers may need additional information about the home or the surrounding area to support their evaluation. This information is not always fully presented in the listing, so users may have to search for it and cross-check it across multiple sources.

Switching between platforms increases the number of steps and makes consolidating information inconvenient. Meanwhile, Microburbs has property and location data sources that can support this need.

The problem the project must solve is: **How can users access relevant Microburbs data right while viewing a property listing, through a convenient lookup process that respects limits on access, data and privacy?**

## 4. Project Overview

The Microburbs Chrome Extension is a Google Chrome extension designed to add a data lookup panel alongside the experience of viewing a property listing.

The high-level workflow is:

1. The user opens a listing on realestate.com.au or domain.com.au, or actively enters an address into the extension.
2. The extension only reads the address of the property being viewed (where it can be appropriately detected); the user can also enter an address manually.
3. The address is matched against suitable address data/references before a lookup request is sent.
4. The extension uses the Microburbs API to retrieve the available information that corresponds to the matched address.
5. The results are presented in the extension's information panel for the user's reference.

The scope of displayed data depends on the fields actually available in the API and on what can be retrieved within the Hackathon timeframe. The project therefore does not assume that every address has complete valuation data, transaction history or other information.

The extension does not collect or copy listing descriptions, images or other listing content. The team does not implement access to or collection of website data in any way that the website's terms of use prohibit. All data displayed in the extension must come from the API or from a permitted data source.

## 5. High-Level Deliverables

The main project deliverables are:

- **Chrome Extension**  
  A Google Chrome extension that can be demonstrated alongside real listings within the supported scope. The extension allows detection of the address being viewed or manual address entry, matches the address, and displays the data returned from Microburbs.

- **README.md**  
  A document introducing the product, its intended users, the data used, notable implementation points, and instructions for installing/running the project.

- **report.html**  
  A report describing the data and methodology; presenting what works well and what the limitations or non-working parts are; explaining the value of the displayed information; comparing with the experience and with existing property extensions/websites; and including an independent check on a held-out dataset/set of addresses (held-out check).

- **pitch.mp4**  
  An idea pitch video, maximum 45 seconds in length and under 95 MB in size.

- **demo.mp4**  
  A product demonstration video, maximum 3 minutes in length and under 95 MB in size. The video must show the extension working alongside a real listing.

- **Source code and project files**  
  The source code and files needed to review, install and run the extension. The team uses a single public repository for all tasks the team participates in.

## 6. Key Stakeholders

- **Microburbs — Project Sponsor / Business Owner**  
  The organisation that provides the context and brief, and supplies or guides access to the API and permitted data. Microburbs can also benefit from showcasing practical applications of its data ecosystem and products.

- **Project Team — SUMI**  
  The team responsible for requirements analysis, design, development, API integration, testing and preparing the deliverables.

- **End Users — Property Searchers**  
  People who are considering properties in Sydney and want to consult additional data about a home or the related area.

- **Third-Party Platform Providers — realestate.com.au and domain.com.au**  
  The platforms the extension is intended to support in its initial scope. The implementation must respect each platform's terms of use and access restrictions.

- **Hackathon Organizers / Evaluators**  
  The parties who define the requirements, receive the submissions and evaluate how well they meet the brief, as well as their usefulness, functionality and the quality of the presentation.

## 7. Assumptions and Constraints

### 7.1. Assumptions

- **API access:** The team can access the documentation, credentials and necessary APIs provided by Microburbs within the scope of the Hackathon.
- **Data availability:** The API may return one or more data fields relevant to the address being looked up. The specific fields will be confirmed during API testing; it is not assumed that every type of data is available for every address.
- **Address matching:** An address from the page being viewed or entered by the user can be normalised/matched against a suitable address source. If it cannot be reliably detected automatically, the user can enter the address manually.
- **User value:** Property searchers may find it useful to consult additional, clearly sourced data right while viewing a listing.
- **Browser environment:** Google Chrome is the target browser environment for the Hackathon implementation.

### 7.2. Constraints

- **Address-only interaction:** The extension may only read the address of the property the user is viewing or use an address the user actively enters.
- **No listing-content collection:** Do not collect, copy or store listing descriptions, images or other listing content.
- **Website terms:** Do not scrape or access websites in any way that their terms of use prohibit. If the address cannot be detected in a permitted way, use manual address entry.
- **API dependency:** The lookup functionality depends on access, availability, usage limits and data quality from the Microburbs API.
- **Geographic scope:** The project's data scope focuses on Sydney, Australia, as per the Hackathon brief.
- **Platform scope:** The initial implementation targets Google Chrome and the two websites realestate.com.au and domain.com.au. Support for other browsers or platforms is outside the initial scope.
- **Hackathon datasets:** Files provided specifically for the event, including `addresses-city-of-sydney.csv` and `public-housing-homes-city-of-sydney.csv`, may only be used on the day of the Hackathon in accordance with the instructions. Do not republish or commit these files to the repository. Public housing flags/indicators are estimated data, not ownership verification.
- **Repository and secrets:** Do not commit API keys, credentials, API output, specially provided data files or hidden judging data to the public repository.
- **Time and submission limits:** The team must prioritise core functionality within the Hackathon timeframe and comply with the format, duration and size requirements for the video deliverables.

## 8. High-Level Success Criteria

The project is considered to have met its objectives when:

- The extension can be installed and run on Google Chrome in the demonstration environment.
- Users can look up by an address detected from the page being viewed in a permitted way, or by entering an address manually.
- The address matching process can distinguish between cases where a suitable match is found and cases where there is insufficient basis to confirm a match.
- Displayed data is taken from the permitted Microburbs API/source and tied to the matched address; fields without available data are clearly shown as having no data and are not inferred.
- The demo shows the extension working alongside a real listing within the permitted scope, and explains the added value compared with the usual experience.
- The team does not collect or copy listing content/images, does not scrape in violation of website terms, and does not put confidential information or restricted data into the repository.
- `README.md`, `report.html`, `pitch.mp4`, `demo.mp4` and the source code are completed as required. The report describes an independent held-out check.

## 9. Key Risks

- **API access or service risk:** The API may be inaccessible, rate-limited or interrupted.  
  *Mitigation:* check access early; build clear error/no-data states; prepare sample data only where permitted and clearly label it as sample data.

- **Incorrect address matching:** Addresses with missing components or multiple ways of being written may lead to matching the wrong property.  
  *Mitigation:* normalise addresses; only display data when the match confidence is sufficiently reliable; allow the user to enter or confirm the address.

- **Incomplete or unavailable data:** The API may not have all data fields for some addresses.  
  *Mitigation:* verify the API fields early; only display data that is actually returned; clearly indicate when no data is available.

- **Website compatibility and terms:** Changes to a website's interface or restrictions in its terms of use may affect how addresses are detected.  
  *Mitigation:* check the permitted implementation approach; do not rely on collecting listing content; provide manual address entry.

- **Credential or data exposure:** API keys, API output or Hackathon data may be accidentally pushed to the public repository.  
  *Mitigation:* do not commit secrets or restricted data; use appropriate local configuration/environment variables; review the repository before making it public.

- **Time constraints:** The Hackathon timeframe may not be enough to complete every feature or test across many cases.  
  *Mitigation:* prioritise the core flow from address to API data; record limitations and unfinished parts in the report.

- **Video and submission compliance:** Videos may exceed the duration/size limits or lack required content.  
  *Mitigation:* check the duration, size and content of each file before submitting.

## 10. High-Level Timeline

The project is divided into the following high-level phases. The actual order and duration are adjusted to the Hackathon schedule.

### Phase 1: Requirement Review and Scope Definition
- Read and confirm the requirements of the brief.
- Identify target users, geographic scope, supported platforms and data restrictions.
- Finalise the main flow: address → matching → Microburbs API → display results.
- **Expected outcome:** Scope and core requirements are agreed.

### Phase 2: API and Data Exploration
- Read the API documentation and confirm access.
- Check which data fields can actually be retrieved.
- Determine how to match addresses and handle cases where no result is found.
- Check the usage restrictions on Hackathon data.
- **Expected outcome:** Data source, available data fields and technical approach are confirmed.

### Phase 3: Extension Design and Development
- Set up the Chrome Extension structure.
- Build the information panel interface.
- Develop permitted address detection and the manual address entry feature.
- Integrate the API and display the returned data.
- **Expected outcome:** A runnable version that demonstrates the core functional flow.

### Phase 4: Testing and Validation
- Test on pages and address cases within the supported scope.
- Check the accuracy of address matching and displayed data.
- Test cases where the API fails, returns no data, or the address does not match.
- Perform the held-out check for the report.
- Review compliance with data restrictions and website terms.
- **Expected outcome:** Test results, limitations and bugs to be fixed are recorded.

### Phase 5: Documentation and Submission
- Finalise `README.md` and `report.html`.
- Record `pitch.mp4` (maximum 45 seconds) and `demo.mp4` (maximum 3 minutes); each video under 95 MB.
- Review the source code and public repository; remove API keys, API output, restricted Hackathon data and hidden judging data.
- Check that all deliverables are complete.
- **Expected outcome:** The full set of deliverables is prepared and ready to submit as required by the Hackathon.

* The Hackathon runs for 8 hours, from *6:00 AM to 2:00 PM* Vietnam time.
