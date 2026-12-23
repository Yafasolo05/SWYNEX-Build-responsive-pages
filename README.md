# Service Booking Directory (Swynex Task 01)

A responsive, accessible front-end service booking directory built with HTML, CSS, and JavaScript using synthetic practice data.

## Files Included
index.html, style.css, script.js — responsive web page and validation logic
practice-data.csv — original supplied practice dataset (24 records)
mock-input.json — JSON copy of the 24 synthetic records loaded by the page
data-dictionary (1).csv — field definitions and units
validation-template.csv — test log (normal, missing/unreachable, and constraint violation cases)
Screenshots/ — validation evidence (T01-normal-24-services.png, T02-missing-or-fetch-error.png, T03-invalid-price.png)

## How to Run Locally

Because browsers block fetch() requests from file://, run a local HTTP server in this folder:

python -m http.server 8000

Then open http://localhost:8000 in your browser. (Alternatively, use the VS Code Live Server extension.)

## Assumptions & Data Rules
All data is fictional/synthetic; no real customer records, credentials, or API keys are included.
service_id is preserved as text; duration_min is displayed in minutes; price is shown as fictional units (currency unspecified in the data dictionary).
Missing or invalid values are flagged rather than silently replaced.

## Limitations
Front-end simulation only (no backend database or real booking submission).
Clicking Select Service updates the on-page status message only.