# Stay finder

Compare places to stay in any country: prices and review scores from several travel sites, filters, discounts and a date planner. Kota Kinabalu and Peru come with places saved.

The map shows real streets for the saved towns, with prices, sights, food shops, hospitals and transport as pins. Pin an area on it to see and filter by walking or driving time. The guide picks the best place at each star level, plus a hostel. Filters open in their own sheet, and Compare switches between a list, the map and best picks. Shortlist and Been keep the places you like and the ones you have stayed at, with your own score and note. The Plan tab keeps a trip of several stops and recommends places that pass your filters. Trips, shortlists and notes stay on your own device or Claude account, never in this repository.

Open it at https://mazkk123.github.io/malaysia-accommodation-stay-comparison-app/ (add `#peru` or another country to the end to start there).

The whole app is `index.html`. The refresh buttons only work in the version hosted on Claude. Run the browser test with `node tests/smoke.js`.

Prices: `SEEN` in `index.html` holds each site's total for ten sample stays in 2027, read from Google Hotels. The app uses the nearest one to your dates and calls it an estimate. Sales appear only when the size, end date and property are all known.

Street maps are cut down from [Overture Maps](https://overturemaps.org/) and contain data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, ODbL. Town lists use [GeoNames](https://www.geonames.org/) data, CC BY 4.0.
