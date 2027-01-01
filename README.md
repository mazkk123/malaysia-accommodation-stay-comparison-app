# Stay finder

Compare places to stay in any country: prices and review scores from several travel sites, filters, discounts and a date planner. Kota Kinabalu and Peru come with places saved.

The map shows real streets for the saved towns, with prices, sights, food shops, hospitals and transport as pins. Pin an area on it to see and filter by walking or driving time. The guide picks the best place at each star level, plus a hostel. Filters open in their own sheet, and Compare switches between a list, the map and best picks. Shortlist and Been keep the places you like and the ones you have stayed at, with your own score and note. The Plan tab keeps a trip of several stops and recommends places that pass your filters. Trips, shortlists and notes stay on your own device, never in this repository. "Move to another phone" at the bottom of Plan packs them into a private link.

Open it at https://mazkk123.github.io/malaysia-accommodation-stay-comparison-app/ (add `#peru` or another country to the end to start there).

The whole app is `index.html`. It is a plain web page with no server or account, published by GitHub Pages from `main`. Saved prices change only when the file does; every place links to live prices for your dates. Run the browser test with `node tests/smoke.js`.

The camera button finds places near a photo, using the location in the photo or where the phone is, and saves one with its picture. Nearby places come from OpenStreetMap's Nominatim, at most one request a second. Photos never leave the device. Reading a name from a photo also happens on the device, with [Tesseract.js](https://github.com/naptha/tesseract.js) (Apache 2.0) from `ocr/`, loaded only when asked for.

`sw.js` keeps a copy of the page so it opens without a signal after the first visit. A banner says when the phone is offline or the internet is not getting through, and what still works. Change the cache name in `sw.js` when a file other than `index.html` changes.

Prices: `SEEN` in `index.html` holds each site's total for ten sample stays in 2027, read from Google Hotels. The app uses the nearest one to your dates and calls it an estimate. Sales appear only when the size, end date and property are all known.

Street maps are cut down from [Overture Maps](https://overturemaps.org/) and contain data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, ODbL. Town lists use [GeoNames](https://www.geonames.org/) data, CC BY 4.0.
