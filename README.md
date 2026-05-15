# PFT - Network Trust Console status panel

Public, read-only Network Trust Console surface for reviewer inspection.

The panel is a presentation layer over fixture-backed evidence. It does not define scoring thresholds, mutate validator state, route tasks, or implement reward policy logic.

## What it shows

- Trust states: `trustworthy`, `watch`, `stale`, `duplicate-risk`, `blocked`, and `manual-review`
- Representative validator, artifact, and task-area rows
- Evidence input labels
- Reason codes
- Reviewer next action

## Run locally

Open `index.html` through any static file server. For example:

```powershell
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Data source

All visible rows are loaded from `fixtures/network-trust-console.json`.
