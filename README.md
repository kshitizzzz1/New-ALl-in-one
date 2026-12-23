# Fivefold – Website Demo Suite

Five original, responsive website demos built using HTML, CSS and vanilla JavaScript. All five can run from a single static server and have their own route, brand, content and interactions.

## Run locally

Python 3:

```sh
python -m http.server 8080 --directory dist
```

Open http://localhost:8080.

| Website | Route | Sample workflows |
| --- | --- | --- |
| CareNest | /healthcare/ | Service/provider selection, appointment validation and request |
| Ember & Thyme | /restaurant/ | Menu filters, basket quantities, mock order, demo table reservation |
| PlayPatch | /activities/ | Activity filters, duration, session selection, calculated pricing |
| StayTrail | /booking/ | Destination, date and guest filters, sorting, price calculation, mock booking |
| Everyday Goods | /retail/ | Category and text filters, sorting, bag, quantities and mock checkout |

The suite uses no API keys, external dependencies, real businesses, live availability, authentication, database or payment integration. Demo forms keep input in the current page only, and all transactions are simulated. Do not enter real personal or medical information. Generated photography is included in the assets.

## Source structure

```
dist/
  index.html          # launch page
  assets/             # shared CSS, JavaScript utilities and imagery
  healthcare/         # page + JS
  restaurant/
  activities/
  booking/
  retail/
```

Each page shares the accessibility and styling foundation but has a distinct design and independently testable business interactions.
