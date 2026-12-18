# Block Party: what we've learned about its data and services

Quirks of the data and outside services Block Party reads, and what we do about each. The city data itself is built in sf-blocks, so its quirks are noted there: [streets and areas](https://github.com/burritojustice/sf-blocks/blob/main/data/DATA-NOTES.md), [map layers](https://github.com/burritojustice/sf-blocks/blob/main/data/tiles/DATA-NOTES.md), [the Assessor's roll](https://github.com/burritojustice/sf-blocks/blob/main/data/assessor/DATA-NOTES.md) and [curbs](https://github.com/burritojustice/sf-blocks/blob/main/curbs/DATA-NOTES.md). Code gotchas (MapLibre, layer order) stay in CLAUDE.md. Add to this when something surprises you.

## Basemap (Protomaps)

1. **Creeks that are underground are drawn and labeled.** Old creeks like Mission Creek show as `water_stream` and in waterway labels. `hideCreeks()` hides `water_stream` and filters names with "Creek" or "Arroyo" out of `water_river` and labels, on every map.
2. **Highway shields** clutter city streets. Hidden by default, with a box to show them (`basemapHide.shields`).
3. **The key is tied to an origin.** `071e272e8d5e13b7` works on burritojustice.github.io (and localhost); civic-joy-fund.github.io has its own, from `region.json`. Branch previews on Cloudflare need their address added.

## Streets and corners

4. **Corner ids of 0** on 781 streets: `Logic.load` gives them the real corner within 15 m, else a made-up one. (sf-blocks streets notes, item 1.)
5. **Muni routes don't carry street ids.** A route counts on a block when it runs along it: within 15 m at 25/50/75% along, heading within 30°. Bike lanes and Slow Streets do carry CNNs and join by them.

## Lots

6. **Planning's parcel map stacks a copy of the building's shape for every condo unit.** We draw one parcel per `mapblklot` and add the units up; filtered-out lots are drawn transparent, not removed, or the copies underneath show through. (sf-blocks assessor notes, item 4.)

## Location and phones

7. **Computers answer location from Wi-Fi.** High accuracy is only asked for on phones (`enableHighAccuracy: PHONE`).
8. **GPS readings can be far off.** Rides drop readings worse than 35 m (`MAX_ACC`). In headless tests, emulated location updates get merged, so tests feed readings to `Ride.feed()` / `Ride.replay()` directly.

## Formats and files

9. **Polylines are 6 digits** (polyline6, like Valhalla and OSRM), not Google's usual 5. Decoding at 5 puts points 10× off. Only v91–v93 links (`pc=`) used 5.
10. **Browsers restore form checkboxes on reload**, sometimes onto the wrong ones. Every static input has `autocomplete="off"`, and `applyHash()` sets the Filter boxes from the link.

## Services

11. **GitHub Pages caches for 10 minutes.** sf-blocks files are fetched with `?v=<version>` and `region.json` / `VERSION` with `no-cache`, so new data shows on the next load.
12. **Airtable:** the token stays in sessionStorage, never in a link; contact fields are skipped unless the user adds them back; record and base ids are 17 characters (`app` + 14).
13. **Google Drive** works through the picker with the `drive.file` scope only, configured per origin from sf-blocks' `matcher/google.json`.
14. **OpenStreetMap data needs its credit**, "© OpenStreetMap contributors" (ODbL), wherever it shows.
