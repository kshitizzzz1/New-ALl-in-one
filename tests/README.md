# Smoke test results

Browser smoke testing, 23 December 2026 (desktop viewport):

| Workflow | Test result |
| --- | --- |
| Healthcare | Selected general medicine, filled sample name/date/time, received demo appointment ID. PASS |
| Restaurant | Filtered to mains, added pasta (₹449), placed demo order, verified cart cleared. PASS |
| Activities | Filtered to outdoor, selected tennis, set 3 players, verified ₹900 total and demo session confirmation. PASS |
| Booking | Searched Goa for 2 nights/2 guests, saw two sample stays, selected Palm Cove, verified ₹6,500 total and demo booking confirmation. PASS |
| Retail | Searched for mug, added 2 units, verified ₹898 and demo checkout confirmation. PASS |

Static validation: all six HTML files passed local anchors, unique IDs, and linked asset checks. All six JavaScript files passed Node syntax checking.

Re-run:
```sh
python tests/validate.py
for f in dist/assets/common.js dist/*/app.js; do node --check "$f" || exit 1; done
```

The workflow tests use sample data only. No backend, live inventory, real orders, payments, or actual appointments are present. Mobile layout is implemented with responsive CSS, but this smoke test was performed at desktop viewport size only.
