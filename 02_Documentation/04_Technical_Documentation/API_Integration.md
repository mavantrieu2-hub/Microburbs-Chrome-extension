# API Integration
## API Integration Document — Microburbs Chrome Extension

**Project:** Microburbs Chrome Extension  
**Event:** The Microburbs Hackathon — Saturday, 7 November 2026  
**Team:** SUMI

---

## 1. Purpose

This document describes how the Microburbs Chrome Extension integrates with the Microburbs API to retrieve property data and related area information.

The content includes:
- The API Base URL and authentication method.
- The list of API endpoints used.
- The main inputs and outputs.
- The API call process and response handling.
- How errors and unavailable data are handled.

The document is based on the current source code and the sample APIs in the Microburbs Hackathon brief.

## 2. API Overview

### 2.1. API Provider

**Provider:** Microburbs

**Base URL currently configured in the source code:**

`https://api-ht.microburbs.com.au/v1`

**HTTP Method:** GET

**Response Format:** JSON

**Authentication:** Bearer Token

The credentials are used in the header:

`Authorization: Bearer <API_TOKEN>`

*Note: Do not write real API keys or access tokens into documents or the public repository.*

### 2.2. API Integration Architecture

Calls to the Microburbs API are handled through the Chrome Extension's background service worker.

General process:

1. The content script or popup sends a lookup request.
2. The background service worker receives the request.
3. The background service worker sends an HTTP request to the Microburbs API.
4. The API returns JSON data.
5. The background service worker processes and normalises the necessary data.
6. The result is sent back to the content script.
7. The content script updates the information in the Extension Sidebar.

## 3. API Endpoints

The endpoints below are identified from the `background.js` source code.

### 3.1. Property Geocoding API

**Endpoint:**

`GET /geocode/address`

**Purpose:**

Convert a property address into an identifier used to query Microburbs data.

**Query Parameter:**

| Parameter | Description | Required |
|---|---|---|
| `address` | The property address to be matched. | Yes |

**Example:**

`GET /geocode/address?address=8%20Sam%20Sing%20Street%2C%20Waterloo`

**Main output data:**

- Property identifier (`id` or `gnaf_id`).
- The matched address (`display_name`, `name` or an equivalent field).
- A list of suitable candidate addresses.

According to the Hackathon brief, the geocoding API can return up to 10 candidates, sorted by relevance.

**How the current source code handles it:**

- Read the list of results from `data` or directly from the response array.
- Compare every candidate with the address from the listing (unit, street number, street name, suburb and state). Use a candidate only if exactly one is the same address; otherwise show a message and no data.
- Obtain the property identifier.
- Obtain the matched address to include in the result.

*Note: An earlier version selected the first candidate, which gave a wrong match on one real listing (see `report.html`, section 4.1). The current version checks every candidate.*

### 3.2. Automated Valuation Model (AVM) API

**Endpoint:**

`GET /properties/{gnaf_id}/valuation/avm`

**Purpose:**

Retrieve property valuation information from Microburbs.

**Path Parameter:**

| Parameter | Description | Required |
|---|---|---|
| `gnaf_id` | The identifier of the matched property. | Yes |

**Data fields used by the source code:**

| Field | Description |
|---|---|
| `predicted_price` | The estimated property value. |
| `predicted_price_low` | The lower bound of the valuation range. |
| `predicted_price_high` | The upper bound of the valuation range. |
| `prediction_date` | The date the prediction was made. |
| `confidence_score` | A score indicating the confidence level of the valuation result. |

**Usage:**

The data is converted into corresponding fields for display in the Overview tab.

The valuation is presented as an estimated price, not an asking price or an actual transaction price.

### 3.3. Property Basics API

**Endpoint:**

`GET /properties/{gnaf_id}/basics/all`

**Purpose:**

Retrieve basic information about the property's characteristics.

**Data fields used by the source code:**

| Field | Description |
|---|---|
| `bed_count` | Number of bedrooms. |
| `bath_count` | Number of bathrooms. |
| `parking_count` | Number of parking spaces. |
| `dwelling_type` | Type of property. |
| `land_area_sqm` | Land area in square metres. |

**Usage:**

The data fields are combined with the AVM to form the overview information for the property.

### 3.4. Nearby Data APIs

These APIs are used to retrieve information about the area around the property.

#### A. Schools API

**Endpoint:**

`GET /properties/{gnaf_id}/schools/all`

**Purpose:**

Retrieve school data related to the property's area.

**Information processed by the source code:**

- School name.
- Distance to the property.
- Sector.
- School level type.
- NAPLAN label, if available.
- Socioeconomic label, if available.
- Attendance rate, if available.

The source code combines the school lists in `ranking` and `nearby`, and removes duplicate school names.

#### B. Amenities API

**Endpoint:**

`GET /properties/{gnaf_id}/amenities/nearby?radius_m=2000`

**Purpose:**

Retrieve information about amenities around the property.

**Main data processed:**

- Centre coordinates.
- Search radius.
- Number of amenities per group.
- List of amenities.
- Name, type and distance of each amenity.

The amenity groups recognised by the interface are:
- Supermarket.
- Restaurant.
- Café.
- Green spaces.
- Park.

#### C. Transport API

**Endpoint:**

`GET /properties/{gnaf_id}/transport/nearby?radius_m=2000`

**Purpose:**

Retrieve information about transport modes and transport points near the property.

**Transport modes supported by the interface:**

- Train.
- Tram.
- Bus.
- Ferry.

**Main data:**

- Centre coordinates.
- Search radius.
- Count per transport mode.
- Nearest transport points.
- Point name and distance.

**General handling:**

The three APIs Schools, Amenities and Transport are called concurrently using `Promise.allSettled()`.

This allows the system to keep using the data groups that returned successfully even when another group encounters an error.

The default query radius in `background.js` is 2,000 metres.

### 3.5. Additional Property Data APIs

Beyond the overview data and area data, the current source code also integrates APIs that serve the extended tabs.

| API Endpoint | Purpose | Tab Used |
|---|---|---|
| `/properties/{gnaf_id}/valuation/negative-gearing` | Negative gearing information and related indicators. | Investment |
| `/properties/{gnaf_id}/comparables/cma-comp-set` | Comparable property set (CMA). | Comparables |
| `/properties/{gnaf_id}/rent-history-latest` | The most recently recorded rent information. | Investment |
| `/properties/{gnaf_id}/risks/all` | Risk layers and area factors. | Risks |

These APIs are called separately when the user opens the corresponding tab.

The detailed data fields depend on the actual response structure of each endpoint.

## 4. API Request and Response Processing

### 4.1. Request Processing

API requests are made using the JavaScript `fetch()` in the background service worker.

Process:

1. Receive the address or GNAF ID.
2. Build the corresponding API endpoint.
3. Send an HTTP GET request.
4. Add the Bearer Token to the request header.
5. Receive the JSON response.
6. Check the HTTP status and process the data.

### 4.2. Response Processing

The source code handles the response structure by giving priority to the `data` field if the API returns one.

For summary data:

- Geocoding identifies the address and GNAF ID.
- AVM provides valuation information.
- Basics provides basic information about the home.
- The data fields are packaged into a single result object to send back to the content script.

For the secondary API groups:

- Data is returned by the corresponding group.
- The content script converts the data into display components in each tab.
- Fields with no data are handled according to their respective status.

## 5. Error Handling

The extension needs to handle the following situations:

| Error Scenario | Handling |
|---|---|
| Geocoding API fails | Return a geocoding error status. |
| Address not found | Return a no-suitable-result status. |
| GNAF ID cannot be obtained | Stop the query and report an error. |
| AVM API errors | No corresponding valuation data is available. |
| Property Basics errors | No corresponding basic data is available. |
| Nearby API errors | Show an error or unavailable data per group. |
| Secondary API errors | Return the error status of the corresponding data group. |
| Network connection lost | Notify that the request was not completed. |

## 6. API Usage and Data Restrictions

The API integration must follow these principles:

- Only query data for addresses that have been appropriately matched.
- Only use data that is available and permitted by Microburbs.
- Do not create or infer data when the API does not provide it.
- Do not collect or copy listing text and images from property websites.
- Do not put API keys, API output or hidden judging data into the public repository.
- Comply with the usage limits and access conditions provided by Microburbs for the API.

## 7. Dependencies and Limitations

- Results depend on being able to access the Microburbs API.
- Not every property has complete data for all endpoints.
- The extended data groups depend on access rights and the actual responses.
- The API response structure needs to be updated per the official documentation when it changes.
- Some displayed values are estimates and need appropriate annotations.
