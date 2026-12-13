# Non-Functional Requirements

**Project:** Microburbs Chrome Extension  
**Event:** The Microburbs Hackathon — Saturday, 7 November 2026  
**Task:** Chrome Extension (Task 3 of 5)  
**Team:** SUMI

---

## 1. Purpose

This document defines the non-functional requirements of the Microburbs Chrome Extension.

Whereas the Functional Requirements describe what functions the system must perform, the Non-Functional Requirements focus on how the system must behave to ensure security, privacy, accuracy, reliability, compatibility and user experience.

## 2. Non-Functional Requirements

### NFR-01. Credential Security

**Requirements:**

- API keys, access tokens and credentials must be protected.
- Do not hard-code real credentials in public source code.
- Do not commit API keys or secrets to the repository.
- Do not display credentials in the user interface or in error messages.
- The approach for providing and storing credentials must be appropriate to the actual deployment architecture.

**Verification:**

- Review the source code and committed files.
- Check the configuration before making the repository public.
- Confirm there are no real credentials in the README, report or public source code.

### NFR-02. Privacy and Data Minimisation

**Requirements:**

- The extension only reads the address of the property being viewed or an address the user actively enters.
- Do not collect, copy or store listing descriptions, images or other listing content.
- Only use the data necessary for address matching and querying.
- Do not scrape or access websites in any way that their terms of use prohibit.

**Verification:**

- Check the data flow between the website, the extension and the Microburbs API.
- Review the source code to confirm there is no functionality that copies listing text or images.
- Check how addresses are detected on the target websites.

### NFR-03. Data Accuracy and Integrity

**Requirements:**

- Displayed data must be tied to the property that has been matched.
- Do not automatically accept an ambiguous address result simply because it is the first result.
- Do not create, interpolate or substitute values that the API does not return.
- Preserve the meaning and units of data fields.
- Distinguish estimated valuation data from asking prices or transaction prices.
- Public housing flags/indicators must be presented as estimated data, not ownership verification.

**Verification:**

- Compare the input address with the confirmed address.
- Compare the data in the extension with the API response.
- Test cases with missing data and multiple address results.
- Perform an independent held-out check and present the method and results in `report.html`.

### NFR-04. Reliability and Error Handling

**Requirements:**

- The extension must handle network errors, an unresponsive API, or invalid responses.
- A lookup error must not seriously affect the web browsing experience.
- Distinguish between the loading, success, no-data and failure states.
- Do not display stale data, or data from another address, as a new result.
- Allow users to retry where appropriate.

**Verification:**

- Test when the network connection is lost.
- Test when the API returns an error.
- Test empty API responses or responses with missing data fields.
- Observe whether the extension can continue to be used after an error occurs.

### NFR-05. Compatibility

**Requirements:**

- Google Chrome is the target browser environment.
- The initial version targets realestate.com.au and domain.com.au.
- The extension must work within the websites the team has supported and tested.
- Do not assume support for other browsers or websites that have not been tested.

**Verification:**

- Install the extension on Google Chrome.
- Test on pages of the target websites.
- Check behaviour when visiting an unsupported page.
- Record the browser environment and websites tested.

### NFR-06. Usability

**Requirements:**

- The extension's information panel must be presented clearly alongside the listing viewing experience.
- Users can easily see which address is being looked up.
- Data fields must have appropriate labels and units.
- Estimated values must have clear annotations.
- Error messages, address-not-found messages and missing-data messages must be easy to understand.
- Users can enter or edit an address when automatic detection is unsuccessful.

**Verification:**

- Run through the main usage flows.
- Check that users can recognise the address and understand the data content.
- Check how error states and unavailable data are presented.

### NFR-07. Performance and API Usage

**Requirements:**

- The extension only sends API requests when necessary.
- Avoid sending unnecessary duplicate requests.
- The interface must show a processing state while waiting for a response.
- Do not display data as a completed result before the appropriate response has been received and processed.

**Verification:**

- Monitor the number of API calls in a single lookup.
- Check the interface when the API responds slowly.
- Record actual response times if the team takes measurements.

**Note:** No specific response-time threshold has been set because the Hackathon brief does not specify an SLA and the team has not yet provided actual measurement results.

### NFR-08. Maintainability

**Requirements:**

- The source code must be clearly organised so that the parts handling addresses, API integration, data processing and the interface are easy to identify.
- Configuration information must be managed appropriately for the deployment architecture.
- Installation and run instructions must be documented in `README.md`.
- Limitations, known bugs and unfinished parts must be recorded in the documentation or report.

**Verification:**

- Review the source code structure.
- Check the installation guide.
- Confirm that another team member can understand and run the project by following the instructions.

### NFR-09. Hackathon Compliance

**Requirements:**

- Use a single public repository for all tasks the team participates in.
- Do not commit API keys, API output, restricted Hackathon data or hidden judging data.
- Do not republish the two CSV files provided specifically for the Hackathon.
- Record the data sources used in the README and report.
- `pitch.mp4` must be at most 45 seconds long.
- `demo.mp4` must be at most 3 minutes long.
- Each video must be under 95 MB.
- The demo must show the extension working alongside a real listing within the permitted scope.

**Verification:**

- Review the repository before submission.
- Check the duration and size of the videos.
- Check the content of the deliverables against the brief.

## 3. Unspecified Metrics

At present, the team should not set quantitative targets without a practical basis, including:

- Address detection accuracy rate.
- Maximum API response time.
- Number of concurrent users.
- Uptime rate or SLA.
- Level of compatibility with browsers other than Google Chrome.

These targets should only be added when there is an official requirement or measured test results to base them on.
