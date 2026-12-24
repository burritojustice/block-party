# Changelog

All changes are in `index.html` unless noted. `data/streets.json` and `scripts/build_data.py` are unchanged since v1.

## v191

- **Blocks stay on longer:** lots take over at zoom 15.5 (was about 14.5), which leaves more room for block labels.
- **The fade is back when blocks and lots show different things**, without the mud: the block colors fade out first, then the lots fade in, so two palettes never mix. Each block keeps an outline in its color while that happens.
- **New in the Lots key:** "Lots from" moves the changeover in half steps from zoom 14.5 to 18, and "Change by" picks Fade or Switch. This browser remembers both; links don't carry them.
- **Labels for lots and blocks can differ.** There's one Labels row while both show the same thing, and one each when they don't, or after Set separately. Block labels can also show total value and the spread in value. Links keep them (`blkl=`).

## v190

- **The first step of an application, for Squarespace or any web page** (`pick/start.js`): name, organization and location, then on to the Airtable form with all of it filled in. Two lines to paste, set up for Civic Joy Fund's 2027 grants and the 2027 Block Party Fund. See `pick/SQUARESPACE.md`.
- **Picking a location without a map:** type a street, choose a cross street, then choose the next cross street, one farther along, or just the corner. Each menu only offers what fits the one before. A street address finds its block. It works alone, and stays if the map can't load. On its own page: `pick/?map=off`.
- **The map and the menus share one list:** a click on the map adds or takes out a block, and a menu choice shows on the map. The picker has a map-only embed for this (`?site=cjf-apply&embed=1&ui=map`), where one finger or the mouse wheel scrolls the page rather than the map.
- `pick/logic.js` is Block Party's own street lookup, copied out of `index.html` by `scripts/build_pick_logic.mjs`.

## v189

- **Assessor blocks work again.** With the newest Assessor data, a block's number was overwritten by its median unit count, so labels said "1", a click outlined every block, and the panel stayed on "Checking…".
- **The page's address keeps the Lots settings:** what lots and blocks are colored by, filters, labels, outlines, and blocks only (`lots=`, `blks=`, `lotf=`, `lotl=`, `lotv=`, `lotb=1`). Opening it shows the same map.
- **Street names are easier to read:** a 2 px halo (was 1), and somewhat stronger color: darker on light maps, lighter on Dark, Black and satellite. Map menu → Street names has sliders for size, halo and contrast.
- On Dark and Black, the Muni band is a muted brown instead of bright pink, and bike lanes, Slow Streets and their names use their lighter colors with a dark halo.
- Block charts: sales are green, year built stays blue, and building work uses neither.
- Blocks can be colored by the spread for homes only (houses and condo units), once sf-blocks' Assessor data has it (sf-blocks #265).

## v187

- On a phone, a link to a place or a file opens scrolled to the map. It stays put if you've already touched the page.
- Street names over satellite are right after the Dark or Black style: they kept that style's dark grey text and black halo. They now always use the Light style's colors there, and the style's own come back when satellite is turned off.

## v186

- **Links open at a sensible zoom.** A link to lots, assessor blocks or census areas (`#pick=…`) used to stay on the whole city; now the map goes to them. Every link fits what it names, and no closer than zoom 17.5, so one lot or a short street shows with the blocks around it. A lot number that's gone shows its block.
- A link with both streets and picked lots or blocks fits all of them.
- A corner link could stop partway, around zoom 13, on phones. Links now jump to their place instead of gliding there.
- On computers, a link's place is kept clear of the open map key.
- A file in a link (or a site's own files) no longer moves the map away from the place the link names.

## v185

- **Labels** in the Lots key (#182): Off, Same as color, or Pick up to three fields (street number, year built, units, assessed value, last sale, use), one per line. A fourth replaces the first one picked, but never the street number. Labels start at zoom 17 when every field is short, else 18.
- **Blocks get labels too**, from zoom 14, with the same choices: the block number instead of the street number, the block's total units, and the median of its lots for the rest. A block split by an alley is labeled on each piece.
- **Map shows: By zoom / Blocks only.** Blocks only keeps the assessor blocks on the map when you zoom in, with their hover, click and labels.
- **Show: Colors / Outlines only.** Outlines only turns the colors off and leaves lot or block outlines and labels.
- Land use and Zoning can have labels and outlines too.
- A lot's Copy URL keeps the labels and outlines (`lotl=num,yb`, `lotv=outline`).
- Fixed from v184: the stripes for "no data" weren't drawn, only white.

## v184

- Lots and blocks with no data are white with light diagonal stripes, so they no longer look like water on the white map. The key's "no data" swatch matches.
- With Focus on lots, a lot's hover also shows the building under the pointer, below the lot, instead of two hovers covering each other.
- The folded key says "Coloring lots by year built" or "Coloring blocks by median year built", and the blocks bar has end labels like the lots bar.
- The open key marks which of lots and blocks is on the map now ("On the map now" / "Zoom in to see" / "Zoom out to see") and fades the one that isn't. When the blocks follow the lots' field, the menu says "Color lots and blocks by": one menu for both.
- Lot labels at zoom 18 start with the street number, once sf-blocks' lots tiles carry it (sf-blocks #262 and a new Assessor build).

## v183

- **The 1906 fire.** Layers → History, shoreline and sea level has a new row, **Fire of 1906**: the area that burned after the April 18 earthquake (DataSF's "Areas Damaged by Fire Following 1906 Earthquake", through sf-blocks). Choose one of:
  - **Line**: the outline.
  - **Area**: the outline, lightly filled.
  - **Blocks**: today's assessor blocks colored by how much of each lies inside: all (90%+), most (50–90%) or part (5–50%). Hovering a block gives the share.
  - The map key shows the row, with the three bands in Blocks.
- The Layers section is renamed "History, shoreline and sea level".

## v182

- **Land use and Zoning get the same map key as Assessor.** Choosing Parcels → Land use or Zoning in Layers now shows the Lots key straight away: "Color lots by", the categories with counts for the lots in view, and Filters. The folded key also says "Coloring by Land use" (or Zoning) with its colors, and the toolbar shows "Lots: Land use ▾ ✕".
  - You no longer need to open the Land use row in the key to see the categories.
  - Picking an Assessor field from the key's menu switches the layer to Assessor; picking Land use or Zoning switches back.
- Filters work on Planning's lots too, by land use or zoning. Assessor fields aren't in Planning's tiles, so the filter menu leaves them out there.

## v181

- **＋ Add as a card.** The pinned record for a lot or a block now has an "＋ Add as a card" button. The panel is for looking around, one record at a time; a card is for keeping, since it goes in the link, Copy / Save, the Table and Nearby. Once added, the button reads "✓ On your list" and takes you to the card. On phones it scrolls down to the card.
- Cards hold lots or assessor blocks, not both. Adding a lot when you have block cards, or the other way round, replaces them, and the toast says so. Undo is in Select blocks.

## v180

- **Clicking a block shows its record.** Zoomed out, a click on an assessor block pins its totals and charts (year built, sales, building work) in the record panel and outlines the block in yellow.
- **Records pin on desktop too.** Clicking a lot opens its record in the pinned panel at the side of the map, the way phones already did, instead of a popup that could sit off the edge of the map.
- **The folded map key says what's showing.** Zoomed out it reads "Blocks: …" with the blocks' colors; zoomed in it says what the lots are colored by.
- **Switching between blocks and lots.** When blocks and lots show the same thing in the same colors, they still fade into each other between zoom 14 and 15. When they show different things, the map switches at zoom 14 with no crossfade.
- **One triangle in the map key.** Desktop browsers showed their own triangle next to ours.

## v179

- **Lot links work again.** A copied lot link ("Copy URL" on a lot record) opened on just the street. Two things were wrong:
  - The page rewrote the link's address while starting up and dropped the lot, color and filter before reading them.
  - The link never turned the Lots layer on; that setting was only saved in the browser it was copied from.

  Now the link opens with Parcels on in the right mode (Assessor for assessor fields; Land use or Zoning for those), colored the same way, with the lot's record pinned.

## v178

- **Year built and last sale have their own palettes.** Year built is viridis (dark purple for the oldest, yellow for the newest), and last sale is cividis (navy to yellow). Neither shares colors with the money fields.
- **Zoomed out, blocks show the same thing as the lots.** By default a block now takes the median of whatever the lots are colored by, in the same units and colors: assessed value, land, structure, land $/sq ft, year built, last sale, units, stories, building sq ft, condos on a lot, or most common use. Land use, zoning and kind of property have no block version, so blocks show total assessed value for those. Other choices are still in the "Zoomed out, blocks show" menu.
- **Whole-block totals.** Blocks can be colored by total assessed value, total land or total structures, and hovering a block shows all three ("Whole block: $12.4M ($7.1M land, $5.3M structures)"). These need sf-blocks #257 and a new Assessor build.
- **Block charts on street cards.** A street card's Lots section now lists the assessor blocks its lots are on, each with the year built, sales and building work charts. The first one is open. Before, the charts were only on block cards from Select blocks, which is why they weren't showing on phones.
- **Phones: Start over, Clear selections and Options are under the map,** above the results they act on.
- **Phones: the page no longer runs off the right edge.** One card's sweeping pill ("Sweeping: Tomorrow 12 PM") and the Pick blocks buttons were wider than the screen, which made the whole page 430 px wide on a 390 px phone and cut off Options, the map controls and the cards' right side.

## v177

- **Clicking an assessor block no longer zooms in.**
- **Blocks in the bay sit under the water.** Assessor blocks that are underwater (4591A at India Basin and others) are drawn under the basemap's water, with their outline still showing, the same way census density is.
- **Year built: 1900 is its own color.** Blocks whose median is exactly 1900 get a class of their own, and hovering one says how many of its parcels give 1900, which often just means "old, year not known". The block medians themselves are fixed in sf-blocks #255: they counted each condo unit, so one new condo building made a SoMa block read as built in the 2000s.

## v176

- **Card tiles open what they show.** Tapping a tile on a card (Lots, Trees, Businesses…) now opens its lists too, so one tap is enough.
- **Assessor blocks on the map.** With Parcels → Assessor on, zoomed out (below 14) the map colors whole assessor blocks instead of lots, which tippecanoe thins out at those zooms anyway. They fade into lots between 14 and 15. By default a block takes the median of what the lots are colored by (value, land $/sq ft, year built); the Lots key has a "Zoomed out, blocks show" menu with median value, median land $/sq ft (all or recent sales), median year built, the spread of value or land $/sq ft within the block (highest minus lowest), and the homeowner's share. The spreads and median value need sf-blocks #252 and a new Assessor build; until then those choices stay hidden.
- **Condo and apartment units as a table.** A building's units list is now a table (unit, sq ft, assessed, last sale year) in unit order, scrolling inside the record. The kind is shown once ("mostly Condo") and only noted on units that differ (a store condo, parking). Long event lists show 12 rows, then "Show N more" as a second table.
- **Turning location off.** ◎ again (when the map is on you) turns location off, and the Nearby panel has a "Stop using my location" button. Picking streets while Nearby is set to "near me" switches it to your streets.
- **Thinner multi-unit outlines.** The ring around condo / multi-unit lots is about half as wide.

## v175

- **Assessor charts on block cards:** a picked assessor block's card shows the Assessor's numbers and three charts, from sf-blocks' block summaries:
  - **The numbers:** lots, parcels, units, median year built, land value per sq ft (all, and recent sales) and the homeowner's exemption share.
  - **Year built, by parcel:** Decades by default, with Years beside it (remembered). In Decades, the 1900s are split into three thin bars (1900, 1901–05, 1906–09) under a dashed outline with the decade's total. 1900 is gray, as the roll often uses it for "old". Years has a column for each year and a dashed line at 1906, explained under the chart.
  - **Sales by year, 2007 on.** Each condo unit's sale counts.
  - **Building work by year, 2008 on:** additions, new buildings, condo conversions and splits.
  - **Before the data is rebuilt:** the charts need sf-blocks#248's fields. Until the Assessor build runs again, the card says so.
- **Table: businesses and trees in view.** With Businesses or Street trees on and the map zoomed in (15+), the Table lists them, up to 2,000. They follow the map as it moves and respect the business kind chips. A row's ◎ goes to it on the map, and hovering a row rings it.

## v174

- **Card tiles (#178):** an open street card now sums the street up in tiles, grouped like Layers:
  - **Lots and land:** lots, homes, people
  - **Getting around:** bike, Muni routes, Slow Street
  - **Places & Things:** businesses, street trees, next to
  - **Areas:** supervisor district (with the supervisor's name), neighborhood, neighbor groups
- **Using the tiles:**
  - A tap opens that tile's details under them, and again closes them. "Show everything" opens them all.
  - A tile with nothing is dimmed; one still loading shows "…".
  - The detail you picked last opens on the next card too (localStorage `bp-card-sec`).
- **The top of the card** keeps addresses, length and Street View, slope, street sweeping and the elevation profile.
- **Not changed:** closed (compact) cards and intersection cards.

## v173

- **New intro line:** "Click on a San Francisco street and find out everything about it." (Pathfinder keeps its own.)
- **Nearby table:** the per-place Copy / CSV row now reads "Only what's near <place>:", and it only shows when there's more than one starting place. With one, the buttons in the table's head do the same thing.

## v172

- **A Map menu** replaces the Map · Sat · 3D buttons:
  - **Style:** Light, White, Gray, Dark, Black or Satellite.
  - **On the basemap:** Places, Buildings, Addresses, Highway shields.
  - **Hills:** Hillshade and Contours, either or both.
  - **3D:** Flat, Hills, or Hills + buildings. Flat loads no terrain (lightest on memory). The map's 3D button now only tilts and untilts, in any of the three, and it no longer turns the map flat.
  - **Filter streets** opens the street filters. The ✦ Filter button is gone from the toolbar; the Map button carries its count.
- **Layers, reorganized:**
  - **Tiles on top:** Lots, Areas, Muni, Bike, Shops. A tap turns the layer on (as you last had it) or off, opens its section and flashes its row yellow. A tile that's on names its setting.
  - **Folding sections:** Lots and land, Getting around, Places & Things, Areas (moved in from its own button), History and water, Your files. Each says what's on while folded, and remembers whether you left it open.
  - **Moved out:** Basemap and Terrain went to the Map menu.
- **Table** is an icon on the toolbar.

## v171

- **A narrower Lots key:**
  - **Only lots · Everything** moves up to the key's title row, beside "Map key". Clicking it doesn't fold the key.
  - **The key is set to 272 px while Lots is showing.** Before, the field menus and the basemap row stretched it to the full 330 px.
  - **"Tap any street or corner to add it"** is left out while Lots is showing.

## v170

- **The Lots key, reordered:**
  - **Color lots by** comes first: the field menu, an **Only lots · Everything** switch beside it (two buttons now, not one that flips), then the colors.
  - **Filters** come at the foot: "Filters · 3 of 129 lots", the chips, then **＋ Filter by…**.
- **After filtering the colored field:** the yellow note now points at the menu ("Pick another field above to color them by, e.g. Year built") and outlines it, instead of offering a row of buttons. The example is the first of Assessed value, Year built, Last sale, Land use, Units and Land value per sq ft that isn't in use.
- **The folded key** says what's shown: "Coloring by Assessed value", the bar with its range, and "Filtering by Assessed value, Units" when filters are on.
- **Lot labels at zoom 18** round to whole thousands ($646K, not $646.395K); values from $999,500 up read as millions. MapLibre's `number-format` ignores "no decimals", so these round first.
- **Lot labels sit above the address pin**, so a searched address no longer hides its lot's value.
- **The map's ⓘ credits start folded**; a click opens them.

## v169

- **Filtered-out lots stay quiet:** hovering or clicking a lot that a filter hides no longer shows a card (it used to say "Not on the Assessor's roll"). While a filter is on, lots not on the roll get no card either.
- **Focus on lots → Table shows lots:** opening the Table while focused on lots lists the lots in view (up to 2,000), with or without a filter.
- **The Table says what's filtered:** with Lots showing, a tag beside the count lists the filters, e.g. "Filtered: Year built: 1900".

## v168

- **The folded Map key shows the spread:** the lowest and highest values of the lots shown sit at either end of the color bar, with marks for the median (solid) and mean (dotted). Its tooltip gives all four and how many lots.
- **"Color these lots by:"** once you filter the field the lots are colored by, a row of suggestions (Assessed value, Year built, Last sale, Units, Land value per sq ft, Land use) offers the next field to color them by, one tap each.
- **Lots in the Table:** a **Lots** source:
  - **Your streets' lots:** shown while a card's Land use section colors them.
  - **Filtered lots in view:** with Parcels → Assessor, once a filter is on and up to 2,000 lots pass it. Past that, the menu says how many and to filter or zoom in.
  - **Columns:** address, lot, kind, year built, units, stories, condos, building and lot sq ft, assessed, land and building value, land per sq ft and last sale. Sortable, with CSV like the other tables.
  - **Rows:** hovering one outlines the lot; clicking one opens its record.

## v167

- **Lots mode sets up the map:** Layers → Parcels → **Assessor** switches to the white basemap and turns off Muni, bike lanes, the basemap's places and 3D. It also turns on Focus on lots, so taps go to lots, not streets. Turning Assessor off puts back what was there. A card's lots (from its Land use section) leave the map as it is.
- **Phones:**
  - **Focus works:** its menu no longer closes the moment you tap it. The same fix keeps the Lots menu open.
  - **Records open pinned:** a lot's record opens straight into the bottom panel, which sits above the Map key's bar instead of covering it, and shrinks to fit when the key is open.
- **The folded Map key shows the lots' colors as a bar,** like Joiner, with filtered-out steps faded.

## v166

- **Filter by one field, color by another:**
  - A filter stays when you switch the field the lots are colored by.
  - Filter Year built to 1900, then color by Assessed value: only those lots show, colored by value.
  - Filters on different fields combine (a lot must pass them all).
- **Chips:** each filter shows as a chip above the key, like "Year built: 1900" or "Units: 1". Its name opens that field's rows to change it, and ✕ clears it.
- **＋ Filter by…** opens another field's rows under the key to filter by, without recoloring. Done closes them.
- **Counts follow the filters:** each row counts the lots that pass the other filters.
- **Land use and Zoning** have rows too, so you can filter by them (or color by them and filter by the Assessor's fields). Mixing them with the Assessor's fields needs the next Assessor build (sf-blocks #244); until then the key says so.
- **Links keep filters:** Copy URL carries them (`lotf=yb:3;units:0`), so a shared link opens with the same filters.

## v165

- **Condo buildings stand out:** from zoom 14, lots with more than one unit get an inner ring (dark on pale colors, white on dark ones), hidden along with them when filtered out.
- **Values on the map at zoom 18:** each lot shows its value for the field it's colored by ($1.2M, 1925, 3…), with "12 units" under condo buildings. The basemap's house numbers step aside meanwhile.
- **The clicked lot's outline stands off the palette:** blue-green on the red-yellow money colors, amber on the others.
- **Copy URL** (next to CSV) copies a link that opens on this lot with its record pinned, colored by the same field. The Copy next to the lot number is gone.
- **The map key stays below the map's buttons,** scrolling inside when it's long, and its Lots section only shows while lots are colored.

## v164

- **Pinned record, tidier:** the address moves up into the bar, beside a 📌 (its tooltip has the hint) and the ⛶ and × buttons. The "Pinned…" line is gone, and so is the key at its foot.
- **This year and the chart's year side by side:** the Assessed / Land / Building table has a column for this year and one for the year under the chart's pointer (the first year on record until you point). The readout line below the chart is gone.
- **Numbers:** right-aligned in the table and the sales list; millions with one decimal ($4.0M, not $4M); the exact figure on hover.
- **Copy data / CSV** on a lot's record: its numbers for every year (one row per lot and year; a condo building's units each get their own rows).
- **Source and About on one line;** About opens its notes below.
- **The Lots key is in the map key now,** at the top:
  - a menu to pick the field, which helps once a filter leaves everything one color;
  - the rows with counts;
  - **Only lots / Everything**, the map key's in-between view.

  When lots come on, the map key opens to just their key. The key no longer floats at the lower right, and it stays open when you open a record.

## v163

- **Finer steps at the low end of values,** where Prop 13's long-held places are: assessed value now starts under $50K, then $50–100K, $100–150K, $150–250K. 18% of lots are assessed under $250K and 7.6% under $100K. Land and building values get the same treatment.
- **Counts in the key:** each row says how many lots are in it, for the lots in view (Parcels → Assessor) or your streets' lots (a card's lots), in both the Lots key and the map key.
- **Filtering works for condo buildings:** a condo building's outline is in the tiles once per unit, so its see-through fill stacked up and stayed visible when filtered out. Hidden rows now draw nothing, and shown ones are nearly solid.
- **Outlines that fit the color:** dark around the light end of a palette, light around the dark end. The palest end of each palette was dropped, so the lightest step still shows.
- **The key moved** from under the Lots button to the lower right of the map, and into the foot of a pinned record when one is pinned. It folds with ▴ and has a title.
- **Zoom-in hint:** a message says to zoom in when Assessor colors are on but the map is out past zoom 14.
- **Pinned record:**
  - narrower (260 px);
  - **◎ Back to the lot** when you've panned it out of view;
  - **⛶** for full screen.
- **The record's chart has a y axis** ($0, the middle, and a round top). Until you point at it, it reads out the first year on record rather than repeating this year's numbers. The Assessed / Land / Building table has room for its labels.
- "1 unit · 1 story", not "1 units · 1 stories".

## v162

- **Click the key to filter lots:** the Assessor's keys (under the Lots button, and in the map key with Parcels → Assessor) work like the map key's categories. The first click shows only that row's lots, the same row again shows all but it, other rows toggle.
- **Year built in finer steps before 1906:** before 1880, the 1880s, the 1890s, 1900 on its own, then 1901–1905. Only about 1,700 lots are older than 1900, mostly listed on round years (1880, 1885, 1890), so decades are as fine as the data goes. 1900 alone is 12,850 lots, often the Assessor's stand-in for "old".
- **More steps for condos:** 2, 3, 4, 5–9, 10–24, 25–49, 50–99, 100–199, 200–499 and 500 or more units on one lot.
- **Assessor colors from zoom 14,** both Parcels → Assessor and a card's lots (the tiles hold every lot from 14).
- **The hover gives years their own rows:** Built and Last sale.
- **The pinned record is narrower** (300 px).
- **The key under the Lots button folds** (▴), and gets out of the way while a lot's record is open over it.

## v161

- **The lot you click is outlined in yellow** while its record is open or pinned.
- **Pin a record:** 📌 Pin in a lot's record keeps it in a panel at the lower right of the map (the bottom of the screen on phones). While it's pinned, a click on another lot shows that one there, without a popup. × unpins.
- **Buckets that fit the data:** the steps come from the spread of the 2025 roll's 153,000 lots, with round numbers and meaningful years.
  - **Year built:** before 1900, 1900–1905, 1906–1914 (after the 1906 earthquake), 1915–1929, 1930s, 1940s, 1950–1964, 1965–1989, 1990–2009, 2010 on. 1900 alone is 9% of lots, often the Assessor's stand-in for "old".
  - **Last sale:** 5-year steps from 1990, the last few years on their own; "no sale on record" for the 35% with none.
  - **Values:** nine steps, e.g. under $250K up to $5M and over for assessed value.
  - **Units and stories:** 1, 2, 3–4 and so on, since 71% of lots have one unit and 85% one or two stories.
- **A palette for each kind of field:** money (values, land value per sq ft) runs yellow to red; time (year built, last sale) yellow-green to blue, oldest buildings and most recent sales darkest; size (units, stories, building area, condos) pale to deep purple.
- **The hover table lines up:** amounts in one right-aligned column, shares in their own.

## v160

- **Layers → Parcels → Assessor:** every lot on the map colored by a field of the Assessor's roll, from zoom 15 like the other Parcels modes. The **Lots ▾** button picks the field (assessed value to start), with its key under the button and in the map key.
- **Lots from zoom 15:** a card's lots now show from zoom 15, like the Parcels layer (they started at 13, where the tiles leave many lots out).
- **Percentages:** land and building value show as a share of the total in the hover, the record and the chart's readout.
- **One click to switch records:** with a lot's record open, a click on another lot opens that one at once; a click elsewhere closes it.
- **The Lots ▾ menu closes after a pick**, so the key under it shows.
- **The map key folds itself away** the first time you add a street from the map or open a lot's record. Open it again and it stays open for the rest of the visit.

## v159

- **Lots for all your streets:** opening a card's Land use or Zoning section colors the lots of every checked street, not just that card's, and checking another street adds its lots. It stays on while any of those sections is open; ✕ on the new **Lots** button turns it off.
- **Lots ▾ menu** (at the top of the map while lots are colored): color them by Planning's land use or zoning, or by the Assessor's roll: assessed value, land value, building value, land value per sq ft, year built, last sale, units, stories, building size, condos on the lot, kind of property, or use. The key under the button shows the steps.
- **Hovering a lot** shows a short table: address, what it is, assessed value, land and building, plus whatever the lots are colored by.
- **The lot record is tidier:**
  - assessed, land and building in a table;
  - the value chart also draws land, and marks sales (orange) and building work (green: stories, units or size changed);
  - moving along the chart reads out that year's values;
  - a table lists the sales and building changes. The roll has no sale prices, so the table gives the next year's assessed value, which a sale resets to about the price paid.
  - The Prop 13 notes moved into **About**, next to the source.
- **Fix:** a street's highlighted trees or businesses now go away when you uncheck that street, not only the last one checked.

## v158

- **A card's lots on the map** (#157): opening a card's **Land use / parcels** or **Zoning** section colors the lots it counted, by land use or by zoning, even with the Parcels layer off. Hovering a row in the open section (one land use, one zoning code) fades the other lots. One card at a time; closing the section clears it.
- **A lot's record:** a click on one of those lots opens what the Assessor's roll says about it (sf-blocks #233): what it is, when it was built, units, stories, building and lot size, assessed value with a line from 2007, and the sales recorded. A condo building adds its units up and lists them. Read from sf-blocks' files on Cloudflare, one small file per block, only when you click. Homeowner's exemptions are never shown per lot.

## v157

- **A setting for what a click on the map does** (Options → "A click on the map replaces the selection"), off by default so it can be tried first, in Pathfinder especially (#155). With it on, a click on a street or corner shows that one alone, with Undo in the message; Ctrl-click (⌘-click on a Mac) adds or takes off, as plain clicks do now. Routes and rides keep adding. Saved in this browser.
- **Hints for it:** turning it on says what changed; the message after a click says "Ctrl-click (⌘ on a Mac) to select several" the first three times, and has **Add to the others** next to Undo, which is the way to select several on a phone. While it's on, hovering a street or corner says "Ctrl-click to add".

## v156

- **The Civic Joy Fund application with the map built in:** `sites/cjf-apply/` is the whole 2027 grant application on one page, with Pathfinder's picker inside the Proposed location(s) question, so applicants can change their location any time before they submit. Answers are kept in the browser until then. Submitting goes to a new Cloudflare Worker (`workers/cjf-apply/`), which checks for spam (Turnstile), checks the answers and writes the record and its files to Airtable. It can sit in a Squarespace page in an iframe that sizes itself. See the README.
- **The picker can be embedded** (`?site=cjf-apply&embed=1`): no header or Continue button, and it tells the page around it what's picked.

## v155

- **The Civic Joy Fund picker is simpler still:** the street search is in smaller type; cards show only the street and its cross streets (or the intersection), with ×; popups and labels on the map show names without CNNs; and once something is picked, "Continue to the application" moves above the search and stays at the top of the screen as you scroll. Hovering the map no longer scrolls the list.

## v154

- **The Civic Joy Fund picker is barer:** it shows no files (not Pathfinder's, not a link's `url=`), no map key, toolbar, Nearby, ◎, 2D / 3D or full-screen buttons, and no Options, card view, route or source controls. The map is flat with no terrain (without changing Pathfinder's own 3D setting), and the street search is always open.

## v153

- A location picker for Civic Joy Fund's 2027 grant application: `?site=cjf-apply` (on Pathfinder, https://civic-joy-fund.github.io/pathfinder/?site=cjf-apply). It shows only the search, the map and picking, and "Continue to the application" opens the Airtable form with the picked blocks and corners written into Proposed location(s) and their CNNs in a hidden field. "Skip the map and type your location" opens the form with that field still hidden.
- The Apply button can send each place in words (`location`), join values with something other than ", ", and hide form fields (`hide`). A site with `picker: true` hides everything but what picking needs.

## v152

- **Nearby has a button in the map controls**, under ◎: a little Closest map (spokes out to five dots from a white dot ringed in blue). It turns dark while Nearby is open, like ◎.
- **On phones, the labeled Nearby button moves into the ☰ menu**, so the toolbar folds down to ☰ alone; the map button is the quick way in. On computers the labeled button stays in the toolbar too.

## v151

- **Pathfinder opens with a welcome box:** what Focus is on, with each file's dot and how many rows it has, then "Click a place for more info, or choose Nearby to see what's close to you. To look at other streets and places, click Focus at the top." with a Nearby button. It closes itself after 20 seconds.
- **A site's own files go in links as short names:** `#sources=block_parties,green_infrastructure,cjf_grantees` instead of their full addresses. Links with `sources=` load just those files.
- **Nearby starts from your streets, or else from where you are** (no longer from a file), and asks for your location as it opens. If location is off, it says so and the next click on the map becomes the starting place (that click doesn't bring up the Focus note).
- **Nearby centers on you once**, when you ask. Moving the map yourself stops it from jumping back; ◎ still goes to you. Closest re-fits the map only when what you asked for changes, not on each re-run.
- **◎ is dark while your location is on.**
- **Street sweeping on full cards is folded**, showing the next sweeping when closed. Cards opened for a file's row don't show the "sweeping soon" chip.
- **Hovering a file's row shows only what matters:** project, name, organization, location and CNN (other files: plain fields, without ids, CNN lists and location columns).
- **Clicking a file's line works when you're a few pixels off:** before, the street under it took the click and you got the street's card instead of the project's (or nothing).
- **No cross streets for streets that came from a file's row,** Select blocks or Nearby (only typed streets get them).

## v150

- **Pathfinder's intro:** "Learn more about your city, by street, by block, by neighborhood. Find San Francisco businesses, land use, Muni lines, bike lanes, street slope, and more!"
- **Nearby sits above Copy / Save** in the sidebar.
- **Closest labels its matches** with their name and organization (from a file), or their name (businesses, schools, …), at the end of each line.
- **Places with several parts are measured part by part.** A file row with several streets (Glen Park Association's four) was read as one line running through all of them, so the jumps between parts counted as the place, and Closest's line went to the middle of the first part. Now the distance is to the nearest real part, and the line ends there.
- **Business colors:** food & drink orange, retail blue, services green, everything else violet (red and orange were too alike). Closest's lines to businesses take their kind's color.

## v149

- **Rows at the same place get a count badge**, like Matcher's: a dark circle with how many, beside the point or at the middle of the line or area, when two or more rows in a file have the same location (Civic Center, Grant Ave in Chinatown). It follows the file's on / off.

## v148

- **Closest draws lines on the map:** a dashed line in the list's color from the nearest point of the starting place to each match, with the distance on it, and the map fits them all. Opening one starting place in the table shows only its lines.
- **Find nearby turns dark while its results show**, like Closest; whichever made the results on screen is the dark one.

## v147

- **Closed cards show their file rows too:** one line each under the street, with the row's title, then its name and organization, edged in the file's color.
- **Sidebar order:** Import comes first, then the file buttons (Pathfinder's Show / Showing buttons), then Copy / Save.
- **File buttons have a dot in their file's color** (magenta, aqua and yellow in Pathfinder).

## v146

- **A file's row on a card shows just who it is:** its Name and Organization, by their short names (Pathfinder's files map their long form questions to these). Empty answers like "NA" are left out. The other fields stay in the table and in downloads. Files with no name or organization column still show all their fields, folded, as before.

## v145

- **Opening Nearby folds the street search and moves Nearby to the top of the sidebar.** Closing Nearby puts it back where it was and opens the search again if it was open before.
- **Nearby:** a line between the Find nearby row and the Closest row, and the two buttons are now exactly as tall as the menus.

## v144

- **Your files' points are plain dots when zoomed out**, like lines and areas: stars, triangles and diamonds appear from zoom 13. Format → Show as still picks always shapes or always dots.
- **Shapes get a white edge**, so they stand out on streets and on each other.
- **New files take stars, then triangles, then diamonds** (squares come after).
- **Nearby:** Find nearby and Closest are the same size and color, lined up on the right and about as tall as the menus; Closest's number and a mix / of each kind sit to its left. Closest turns dark while it's on.
- **Pathfinder starts with Focus on its files** (`focus: 'files'` in its site settings).
- **With Focus on files, clicking somewhere else** (a street, a corner) brings up "Focus is on all your files, so streets and corners don't respond to clicks" with a Turn off Focus button. It goes away by itself after a few seconds.

## v143

- **Pathfinder:**
  - No bunting across the top (`bunting: false` in its site settings).
  - White basemap to start (`flavor: 'white'`; any map style someone picks is still remembered).
  - A third file, **CJF Grants 2026** (`sites/pathfinder/cjf-grantees-2026.csv`, from the 2026 grantees export): organization, name, project, a short location, program, and the location columns (type, CNNs, street and cross streets, district, neighborhood, lots, WKT). Lots with no shape are placed at the lot's address point; the one row with no match (Sunset Night Market) has no location. A **Show CJF Grants** button goes with it.
  - File colors: Block Parties magenta, Green Infrastructure aqua, CJF Grants yellow.
- **File buttons** say "Showing …" while their file is on.
- **Lines and areas from files show as dots one zoom level further in** (up to zoom 13, was 12). Format → Show as still switches a file to always shapes or always dots.
- **The table opens on Nearby's results** when there are some, instead of whatever it showed last.
- **Nearby:** the distance and street-or-area menus share a row with Find nearby; Closest, its number and a mix / of each kind are on the row under them, with a narrower number menu.
- **Menus look the same in every browser:** the panel, table, card and Format menus draw their own arrow instead of Chrome's gray buttons on a Mac.

## v142

- **Closest: a mix, or some of each kind.** A menu beside Closest's number picks how:
  - **a mix** (the default): the 5 closest, with different kinds first: the nearest place of each kind, then the rest by distance. Numbers 3, 5, 10, 20.
  - **of each kind:** the 2 closest of every kind. Numbers 1, 2, 3, 5.
- A kind is each ticked list, with businesses split into food, retail, services and other. When there are more kinds than places to show, the nearest kinds win.
- Each list now looks only as far as it needs to, and businesses and trees no more than 2 km, so a sparse list doesn't make Closest read the city's businesses.

## v141

- **How near is two menus side by side** in Nearby: distances (Within 50 m, 100 m, 250 m, ¼ mile, ½ mile, always shortest first whatever the unit) and streets or areas (this street, around the corner, assessor blocks, same neighborhood, …). Picking from one clears the other.
- **Closest:** a new button under them finds the closest places from what's ticked, however far, with a menu for how many (3, 5, 10 or 20; 5 to start). It counts across all the ticked lists together, nearest first. Neighborhood groups and districts, which have no distance, keep all theirs. Changing the number re-runs at once; picking a distance or area turns Closest off. No boundary is drawn on the map while it's on.
- Nearby popups and lists no longer say the distance twice ("59 m · 59 m").

## v140

- **Nearby's "City layers" fold.** The layers under Look for are now their own fold called City layers (it said "Block Party's layers", or "Pathfinder's layers" there). Closed, it lists what's ticked.
- **The map follows Nearby.** After a search, ticking or unticking a file or layer, a business kind, the starting place or How near runs it again, so the map and the list update at once.
- **Picking a Nearby match** (in the panel, the table or on the map) centers the map on it and opens a popup with its name, list, how near, and contact details when we have them. Cards' Nearby lists show contact details too.
- **A single street or corner as the starting place** goes by its name ("Haight St and Cole St") in the table and its menu, not "s:26414000".
- **Business names** show under the dots from zoom 17 (was 18).
- **Zoom level** sits under the zoom buttons and above the locate / ride / full screen / 3D buttons, in the same column, instead of floating over them.
- **Cards: "Land use / parcels"** is one folded row. Closed, it says what the lots mainly are and how many ("Mostly Residential · 24 lots"); open, the full breakdown. The separate Parcels row is gone.

## v139

- **Streets ridden only in part.** A ride now keeps which 10 m stretches of each street you were on. A street you stop on, turn around on, or leave for a path partway shows what you rode, like "Ridden 0–130 m of 208 m", on its card and in the hover tip. On the map the part you didn't ride is washed out, with a dot where you left it, and the map key has a row for it. Stretches within 25 m of a corner count from the corner, so GPS lag at turns doesn't split a street.
- **In for a bit, then onto a path or back.** A street you leave after riding 30 m of it (from a corner), or 50 m in the middle, now goes in even short of half its length.
- **The route follows what you rode.** A street ridden in part ends where you left it. Route gaps start there, and a path within 12 m of that point joins with no gap. Route length, km on the Routes row, and the route's polyline count only the meters ridden.
- **Kept in links and sheets.** `rs=` writes a partial street as `<cnn>:<from>-<to>` (meters from its from-corner, `+` between two stretches). Saved rows get `ride_part` and `ride_m`, and opening a saved route brings them back. Older links open as before.

## v138

- **Zoom out while following:** following you no longer pulls the map back to zoom 17 at every GPS fix. A ride starts at 17, but once you zoom by hand it keeps your zoom, through Follow me too. A two-finger pinch zooms without stopping the follow; dragging with one finger (or the mouse) still stops it. While your fingers are on the map it doesn't move under you, and it catches up when you let go.
- **Heading up:** a new button in the ride bar turns the map so the way you're going is up, with you below the middle (clear of the ride bar) so more of the road ahead shows. It uses the phone's GPS heading while moving, else the last 20 m of your trace, and turns only for changes over 8°. Turning the map by hand is off while it's on; the compass button turns north back up. The choice is remembered.

## v137

- **OpenStreetMap ids:** clicking an OSM path opens a popup with its name and ids (the piece's full id, its way and the two nodes it runs between), each a copy chip with a link to openstreetmap.org. It also says whether the path was added or taken out. An OSM piece's card has the same row, and its hover tip shows the way.
- **Links keep OSM ids:** an OSM piece in `pc6=` is `osm!name!polyline!id`, so the ids (and clicking the path again to take it out) survive a reload. A saved route's tab brings them back from `osm_id`. Older links still open, without ids.
- **A saved route's GPS trace stays through a reload** of the same tab, as long as most of its streets are still in the selection. Start over clears it.

## v136

- **A saved ride's GPS trace shows on top of its streets.** It was a thin blue dotted line down the middle of the ride streets' wide blue casing, so it disappeared. It's now dark dots on a white band, and the map key has a "GPS trace" row (with its number of points) while one is shown. The same goes for the trace during a ride.
- **Adding a ride's own tab from Drive brings its trace and marks.** Since v105 they live on the ride's Routes row, not in "… trace" / "… marks" tabs, so a route opened from its tab ("Open route") had none, and cleared a trace already shown.

## v135

- **Pathfinder has its own tab and home-screen icons:** two map pins with eyes, in `favicons/`. `SITES.pathfinder.icons` points at them, and boot swaps the three icon links in `<head>` when a site sets `icons`. Block Party keeps its icons in `img/`. Brought over as is from Pathfinder (civic-joy-fund/pathfinder#37), so the next sync merges cleanly.

## v134

- **Focus → All your files:** clicks and hover go only to the files you've brought in, all of them at once, so a click near a street picks your row and not the street. It's offered when more than one file is shown; one file still has its own Focus.
- **The closed "Pick a street, intersection or place" fold shows what's picked,** for example "Dolores St between 16th St and 18th St · 1 picked".
- **File colors start with teal, near-black, brown and green.** Blue, violet and aqua moved back, because a typed street's preview is violet-blue with aqua cross streets. Two new swatches: Teal and Brown.
- **A site's files can have a fixed color:** Pathfinder's Block Parties are teal and Green Infrastructure is green.

## v133

- **Nearby:**
  - **Layout:** How near and Find nearby come second, on one line. Look for is third and folds; folded, it names what's ticked ("Schools, Hospitals and clinics").
  - **Changing How near re-runs Nearby** right away when there are results.
  - **Boundaries after Find nearby:** every starting place's boundary (radius, blocks or area) shows on the map, not only when there's one place. Focusing a row shows just its own; unfocusing shows them all again.
- **Site buttons:** a copy's own files can have fixed buttons in Import / show layers. Pathfinder has "Show Block Parties" and "Show Green Infrastructure", pressed while each file is shown.
- **Short names for the main columns of a site's files:** Project, Name, Organization and Location come first in the table and on cards. For Pathfinder:
  - Block Parties: Project = Confirmed Location, Organization = "Are you applying on behalf of…", Location = the matched block. A row is titled by Location.
  - Green Infrastructure: Organization = Organizations (from Project), Location = the matched streets · neighborhood. A row is titled by Project.
- **Show source folds** under the route checkbox, and is left out where there's no Ride (Pathfinder).
- **Cross streets no longer show for streets picked by clicking** (the key's "Cross streets for all" still shows them).
- **Filter → Street sweeping in the next 24 hours:** draws, in the Filter's magenta, every street side swept in the next day (from zoom 13), updated every 5 minutes. Click one to add it.

## v132

- **Street sweeping on cards:** each side of the street with its schedule ("1st and 3rd Tuesday, 12 – 2 PM", "Every Friday, 6 – 8 AM") and when it's next swept: "Sweeping now · until 11 AM", "In 45 min", "Today in 2 hr", "Tomorrow 9 AM", "Thursday · in 2 days", "Next Tuesday · in 7 days", or a date further out. The countdown keeps time while the page is open. From sf-blocks' street sweeping layer (SF Public Works, DataSF).
- **Closed cards always show sweeping that's under way or within 24 hours.**
- **Intersection cards** list every street leading into the corner, folded to start, with the soonest sweeping beside the fold.
- **Intersection cards have a Street View link,** next to the elevation, like streets.
- The countdown doesn't know the city's holidays. A side that isn't swept on holidays says "Not on holidays".

## v131

- **Nearby moved into the sidebar,** as a fold above the cards next to Copy / Save and Import. The ◎ Nearby button on the map opens it there. While the map is full screen and the cards are hidden, Nearby floats on the map as before.
- **Fixed: Nearby's "Your selected streets (n)" kept its old count** when you picked another street. It now updates as streets come and go.
- With no files loaded, Nearby starts from your selected streets when you have some, instead of your location.
- **How near radii:** 50 m, 100 m, 250 m (was 200 m), ¼ mile and ½ mile. A saved 200 m choice becomes 250 m.
- **Pathfinder's Block Parties 2026 file is the new export** (113 rows, with names, organizations, event dates and matched blocks).

## v130

- **A card's Nearby lists what's ticked in the Nearby panel** (step 3 of #117): your files, plus any of schools, health centers, fire and police, and city land, by the same How near. A file counts until you untick it there.
- The card shows the current How near and an **Open in Nearby** button, which opens the panel from that street and runs it.
- **The block's own businesses** (by street address) and **its neighborhood groups** (by Planning neighborhood) are facts about the block, so they stay on the card above Nearby and don't change with How near.

## v129

- **Nearby, less doubled up** (step 2 of #117): How near is set in one place, the Nearby panel. The table shows the current choice with a Change button that opens the panel.
- When the results go to the table, Copy and the downloads are there, and the panel keeps only Clear. For "near you", which stays in the panel, the panel keeps them.

## v128

- Pathfinder has its own intro: "Learn more about your street, your block, your neighborhood and city. Find San Francisco businesses, trees, bike lanes, street slope, land use, parcels and more!" Block Party's stays as it was.

## v127

- **Cross streets show where they help you pick:** at the ends of streets you found by typing (up to three), and for the one street in focus, the card or block you're pointing at or last clicked. Streets you click on the map no longer all draw their cross streets, which got busy fast.
- The map key's box is now **Cross streets for all**: tick it to show them for every picked street, as before.

## v126

- **Nearby gives the same answer everywhere.** A block's card, the ◎ Nearby panel and its table now use one rule for "how near" and the same boundary on the map. Before, the panel tested areas at a single point and used a slightly wider "on this block" distance than the cards.
- **One boundary at a time:** the how-near outline shows for the card, table row or starting place you focus, whenever Nearby is in use: a file is on, or the Nearby panel is open. It goes when Nearby closes.
- **Curbs turn off under a Coast Survey chart,** since they draw road edges the 1850s didn't have. They come back when the chart goes.
- **The map key has the basemap's boxes:** Places, Buildings and Addresses, kept in step with the ones in Layers.
- **Clicking a picked block or corner on the map again removes its card,** instead of leaving an unchecked card and a dashed line.
- **Closed cards keep their ×,** so you can clear one without opening it.

## v125

- Airtable: a link to a view reads only the fields that view shows, the same as the view's Download CSV, so a "minimal" view comes in minimal. Fields that put rows on the map (wkt / geometry, cnn, latitude / longitude) are read even if the view hides them. Linked records come in as their names (and shapes), not all their fields. A link to a table with no view reads everything, as before.

## v124

- The street search is a fold, "Pick a street, intersection or place", like Copy / Save and Import. It starts open and remembers if you close it.
- Files you import take blue, violet, aqua and near-black first. Orange, red, magenta and yellow, which look like a picked street, and green, which looks like a bike lane, come last.
- OSM paths are off to start. In Block Party they show only in Ride mode: on when a ride starts, off when its bar closes. Pathfinder keeps the Layers row, off.
- While Nearby is open, Muni, bike lanes, Slow Streets, OSM paths and land use are hidden, and they come back when it closes.
- Pathfinder leaves out the historic maps: the 1850s shorelines, water and marsh, and the Coast Survey charts (feature `history`). Sea level rise stays.

## v123

- The Coast Survey chart's row in the map key has a 1853 | 1857 switch, so you can flip between the two charts without opening Layers. Only one shows at a time, as before.

## v122

- Shoreline colors: 1850–52 is now violet and 1857 dark red (1853 stays orange), so they can't be confused with a marsh's edges, which are always green (marsh edge) and blue (water's edge).
- Those edge colors come from each line's role in sf-blocks, not from being in Mission Bay, so Crissy Field and the Islais / Du Vrees Creek marsh will color the same way when they're added. In any marsh area, both of its surveys' shores show together.
- The map key's marsh rows say "Marsh", "Marsh edge (earlier survey)" and "Water's edge (later survey)", since they'll cover more than Mission Bay.

## v121

- The 1857 Coast Survey chart uses sf-blocks' new georeference, fitted to 338 street corners (3.7 m), instead of the 3-point one from Allmaps. It also keeps the bay and the shore in view; the old one cut the chart off at the waterline. Needs burritojustice/sf-blocks#81 to be live.

## v120

- The Coast Survey charts as a map layer: Layers → Shoreline and sea level → Coast Survey chart, 1853 or 1857, with an opacity slider (remembered). They're David Rumsey's scans, warped into map tiles by Allmaps. 1853 uses sf-blocks' georeference (146 street corners); 1857 uses one made in Allmaps from 3 points, so it's close but rough until sf-blocks has its own. Credited to the David Rumsey Map Collection and Allmaps in the map's credits.
- Over satellite, Mission Bay's marsh and water are see-through like the rest of the 1850s water. Its three layers were stacked, which came out nearly solid; they now sit side by side, using sf-blocks' water with the bay cut out (until that's live, the bay stays as it was).
- The OSM paths row in Layers has its swatch (it showed "undefined").

## v119

- One-way arrows have a box in the map key, remembered between visits. They turn off by themselves while the historic shoreline or water is on (freeways under the 1850s bay were thick with arrows); tick the box to bring them back.
- Over satellite, the 1850s water and Mission Bay's marsh are a little see-through (75%).
- The salt marsh's grass tufts are back from zoom 17, small and light: 0.5 px at 45%, on every other dash.

## v118

- The marsh's ruled lines are much lighter, so streets and the basemap show through: olive dashes 0.5 px wide at 40% from zoom 15 (they were 1.1 px and solid), drawn over the tint instead of repainting it. Zoomed in close, the brown line between them is 0.4 px at 12% (it was 0.8 px at 22%).

## v117

- In Mission Bay, the 1853 shore is drawn in blue, so Mission Creek's channels stand out, and the 1850–52 shore (the marsh's upland edge) in green. Both have rows in the map key while the shoreline is on.
- No more grass tufts: zoomed in close, the marsh's olive lines get an extremely faint brown line between them instead.

## v116

- Water in the 1850s now shows Mission Bay's marsh: the space between the 1850–52 shore and the 1853 shore, from Steamboat Point to Pt. San Quentin. It's a muddy tint zoomed out, with ruled olive and brown lines from zoom 15 and grass tufts from 17, the way the Coast Survey engraved marsh. The 1853 water is drawn over it, so Mission Creek's channels show winding through to the lagoon.
- In Mission Bay the 1850–52 and 1853 shorelines show together; downtown and out to Fort Mason they still show one survey at a time.
- The marsh shows with the 1850–52 and 1853 water, not 1857, and has its own row in the map key. It comes from sf-blocks' new `shoreline_marsh` layer; until that's live there's no marsh.

## v115

- **Ride moved to the map controls** on the right, as a bike button under ◎. It turns blue while you ride, with a blinking dot (yellow and still while paused). Tap it to show or hide the ride bar. The toolbar on phones is now just ☰ and Nearby.
- **Fixed: removing a street with × left it highlighted** on the map, mostly on phones, where a tap leaves the highlight on. Removing a card, Clear and Start over now clear it.

## v114

- **Water in the 1850s** (was Water in 1850–52) is now a pill: Off · 1850–52 · 1853 · 1857, one at a time. 1853 and 1857 cover the northeast waterfront: piers show as land, and 1857 has its wharves, Crissy Field's marsh and Islais Creek. The map key names the year shown.
- Links that turned it on before (`water1850:close`) open as 1850–52.

## v113

- **Fixed: after picking a map style (Light, White, Gray…), no button in Layers ▾ worked** until a reload. Picking a style marked the whole page in a way that made the Layers menu treat every tap as a style pick. Pathfinder had the same bug.
- **Tap the map to fold the map key.** On phones any tap on the map folds it; on computers a click on empty map does, so picking streets doesn't keep closing it. Its own toggle can end up under the toolbar.

## v112

- **Shoreline is a pill:** Off · 1850–52 · 1853 · 1857 · All.
- **Sea level rise is one row with a pill:** Off · 24″ · 66″ · 108″, one at a time.
- **The map key lists each one on its own line, with its own box:** each shoreline survey, and each sea level rise layer. Unchecking a survey hides just that one. Checking a second sea level rise layer in the key shows both, and the pill then shows neither pressed.
- **Turning on the shoreline or Water in 1850–52 turns off Muni, OSM paths and bike lanes**, so the old shore is easier to see. They stay in the map key, unchecked, and checking them brings them back as they were. A note says so. Links that already have a historic layer on don't change anything.
- Links from v111 (`shoreline:close`) open as All.

## v111

- **Shoreline and sea level**, a new section in Layers ▾, all off at first:
  - **Shoreline 1850–1857**: NOAA's shoreline surveys as lines, blue for 1850–52, orange for 1853, green for 1857.
  - **Water in 1850–52**: the water the 1850–52 survey shows, painted in the map's own water color under the streets, so land made since then (the Marina, the waterfront, Mission Bay, Islais Creek, India Basin) shows as water. Over today's bay it's the same color, so no edge shows. It follows the map style (Light, White, Gray…).
  - **Sea level rise 24″** and **66″**, each with a 100-year storm (BCDC's Adapting to Rising Tides), as shaded areas, and SFPUC's **108″ zone** as a line. They come from sf-blocks.
- Each has a row in the map key, and links keep which ones are on (`layers=`).


## v110

- **Your files draw the way Airmapper does.** Each row now takes its shape column first, then its CNNs, then its latitude and longitude. A row with CNNs and lat/lon but no shape draws as its streets (and corners), not a dot. When there are no CNNs it falls back to the shape or the point. The rule comes from [airmapper-lib](https://github.com/burritojustice/airmapper-lib) (`geometryOf`), the same code Airmapper uses, loaded from jsDelivr with a copy in `vendor/airmapper-lib.js` in case jsDelivr is down.
- **Points stay points.** City files that have lat/lon and one CNN per row that many rows share (street trees, businesses, 311 calls) still draw as points: that CNN is the block a point is on. CNNs come first only when a row lists several, or nearly every row has its own.
- **Location from → CNNs (street lines and corners)** is a new choice in a file's Format when it has a CNN column. Pick latitude / longitude to go back to points.
- **Show as: Auto · Shapes · Dots** in a file's Format, for files with lines or areas. Auto (the default) shows a dot for each line or area when zoomed out past 12, and the shapes from zoom 12 in, like Airmapper. Dots hover and click like the shapes. Points don't change.
- Intersection CNNs now draw as corners alongside the blocks in the same row (before, a row with both drew only the blocks).

## v109

Includes v108 (#97).

- **One page, several sites.** Copies of Block Party on other sites now run this same file unchanged; what differs is set in `SITES` at the top of the script and picked by the page's address. `?site=pathfinder` shows any copy as Pathfinder, for checking.
- **Pathfinder** (Civic Joy Fund's copy, civic-joy-fund.github.io): named Pathfinder with the Civic Joy logo, Ride turned off, and two files on the map when it opens: Block Parties 2026 and Green Infrastructure (`sites/pathfinder/`, people's names left out). Block Party here is unchanged.
- Features can be turned off per site (`FEATURES`; only Ride so far): the button goes, an unfinished ride isn't offered back, and GPX files aren't offered as rides.
- **Files with blocks and intersections in one column** (like the Block Party 2026 export, with LINESTRINGs and POINTs in `wkt`) now draw as lines where they have them, instead of falling back to each row's latitude and longitude.
- Files that come back from a link (or a site) no longer pop up the "what next" note each time the page opens.

## v108

- **Smaller map toolbar.** On computers, the buttons along the top of the map (Map · Sat · 3D, Layers, Areas, Filter, Ride, Focus, Nearby, Table) are about a quarter smaller, so they fit on one row at most window widths instead of wrapping onto a second. Phones keep their larger, finger-sized buttons.

## v107

- **Connect follows your GPS trace.** On a ride (or a saved ride opened with its trace), a gap's Connect button joins it along the trace you rode instead of a straight line. Where the trace runs along an OSM path or an SFMTA bike path for 12 m or more, keeping within 7 m of it and heading its way, that stretch goes in as the path, with its name; the rest goes in as "Along your trace". Short bits like Page St's path across Kezar Dr come in this way, even though they're too short to be added while riding.
- If there's no trace near both ends of a gap, or the trace wanders far off between them, Connect draws a straight line as before. Connect all does the same for every gap.

## v106

- **Rides pick up stretches of long paths.** A bike path or OSM path longer than 150 m used to be added only once you'd ridden half of it, so a block of the Panhandle path (one 754 m line in SFMTA's data) never made it in. Now the stretch you actually rode goes in as a piece once it's 40 m long and you've moved on from the path. Paths you ride most of go in as the part you rode, not the whole line. Streets keep the half rule.
- **Pieces stay in the order ridden.** A path piece that finished loading or was added after you'd moved on could land before an earlier one; each piece now remembers when it was ridden and goes in its place.
- Tested by replaying your Castro St to Oak St ride: the Panhandle stretch from Baker St now shows up (Fell St → Panhandle bike path → Lyon St path → Central Ave), in order.

## v105

- **A saved ride gets its list of streets again:** its own tab, one row per street, each with the `gps_polyline` of the stretch you rode on it, as well as its row on Routes with the whole trace and the marks. v103 dropped the tab along with the separate trace and marks tabs; only those two stay gone.
- Updating a ride saved with v103 or v104 (which have no tab) adds its tab.

## v104

- **OSM paths have a pattern of their own:** a trail's dash-dot (— · — ·), on the map and in the map key and Route panel. SFMTA bike paths keep their long dashes, so the two no longer look alike with only the outline color to tell them apart.

## v103

- **A ride is one row on Routes.** Saving a ride no longer makes a route tab, a marks tab or a trace tab. The Routes row has everything:
  - the link (every street and piece, in order) and `route_polyline` (the matched route);
  - `trace_polyline`: the GPS trace, as a 6-digit polyline with the seconds since `trace_start` as a third value for each point. That's about 4.5 characters a reading, ~22 KB for an 82-minute ride, in one cell. A ride over about 3 hours carries on into `trace_polyline_2` and `_3`.
  - `marks`: every 👍 / 👎 / note with its time, lat/lon and CNN, as JSON;
  - `route_id`, so **Update** finds the row again.
  A selection or a drawn route still gets a tab with one row per street.
- **Open a saved ride from the sheet.** Picking the project sheet in Google Drive lists its saved routes and rides, newest first. Opening one brings back its streets and pieces, draws its trace and marks under them, and makes Save → Update write that row again, keeping the ride's columns when there's no ride on that device.
- **Each street's own GPS:** exports (Copy CSV / JSON, downloads) get `gps_polyline` on every ridden street: the readings taken while on it.
- **Bigger keys in the Route panel:** the line samples are twice the size and longer.
- v100's trace and marks tabs wrote their times as dates in January 1970 (seconds read as milliseconds); fixed where they're still read.

## v102

- **The source key in the Route panel is the right size.** Its line samples took the panel's full width; they're now the same small swatches as in the map key.

## v101

- **Connect all works again.** On a route with one of the streets missing corner ids (fixed in v100), it tried the same gap 50 times, said "Connected 50 gaps" and added nothing. Now it skips a gap it can't join and counts only the ones it connects.
- **Where each part came from, on the map:**
  - Pieces are labelled along the line in their source's color: "SFMTA bike path", "OSM · Page Street", "GPS stretch", or the connector's length.
  - Hovering a piece shows its source, name, cross streets and length.
  - Each Connect button says what it joins ("OSM · Footpath → Ridden street").
- **A key in the Route panel:** under Show source, the same rows as the map key (each source, how many, how far), so SFMTA bike paths and OSM paths can be told apart without opening the map key. They're named "SFMTA bike paths" and "OpenStreetMap paths".
- **Focus → Route / ride:** only the route's own parts take clicks and hovers. Streets, corners and the OSM and bike layers pause, so you can look around without adding or dropping streets.
- **The Ride bar says what you're on**, in a colored chip: City street, a bike lane along it (SFMTA's class in words: bike path, bike lane, bike route, separated bikeway), an SFMTA bike path with no street, or an OSM footpath, alley or service road.
- The map key's OSM row is brown, to match the map.

## v100

- **Save again updates the same route.** After a save, Copy / Save and the Ride bar show **Update “<tab>”**. It writes over that route's tab, its marks and trace tabs, and its row on Routes, instead of adding new ones. That covers connecting gaps after a ride, on the phone or later on a computer: a route opened from a Google Sheet updates the tab it came from. Its ride columns (time, km, climb, thumbs) are kept when the computer has no ride of its own.
- **The GPS trace is saved.** A ride's save adds a "<route> trace" tab: every reading, with time, lat/lon, accuracy and elevation (a file Block Party can replay), and `trace_tab_link` on Routes. Opening the route from that sheet draws the trace (dotted blue) and the 👍 / 👎 / notes under the route.
- **A ride's marks go only with its own streets.** Before, any save made while a ride was still kept in the browser got that ride's marks and totals, even with nothing selected ("Blank route test"). A save with nothing selected now says so and saves nothing.
- **Close clears the ride from the map.** The trace stayed drawn after Close.
- **Opening a route from a file turns the file's own drawing off,** so it no longer covers the route. Its box in the map key brings it back. A saved route's trace and marks tabs aren't offered on their own in the tab picker; they come along with the route.
- **OSM paths are brown,** so they don't look like SFMTA's green bike lanes, on the map and in Show source.
- **Streets with no corner ids:** 781 streets in the data (Presidio, Treasure Island, a few downtown, like McAllister between Laguna and Webster) have 0 at both ends. They were all treated as meeting at one corner, which made a 0 m gap with hundreds of streets in your ride and could upset between-streets lookups and dead ends. Each such end now takes the real corner within 15 m, or one of its own.

## v99

- **Between two cross streets stops at them:** picking a street "between" two cross streets added blocks past both ends on long runs. Divisadero between Haight and Clay gave Duboce to Pacific; Fillmore between Eddy and Broadway gave Golden Gate to Green; Mission between 16th and 24th gave 15th to 25th. The room left for divided streets and alley-split blocks grew with the length of the run; it's now a fixed amount, and no counted block may reach past either end. Both halves of divided streets (Dolores, Van Ness, Park Presidio, 19th Ave) still come in.
- **Supervisor districts start off.** Turn them on in Areas ▾. Links that turn them on (`areas=sup:borders`) still do.

## v98

- **Import / show layers is always there:** the panel (renamed from Import, since what you bring in is now a layer) sits right under the search, whether or not anything is selected. Before, it only showed after you picked something, even with files loaded.
- **Copy / Save and Select blocks show greyed** when nothing is selected, with a note ("pick streets first"), so you can see they're there. They come alive once you pick a street.
- **Highway shields are hidden** (#76), as in Selecter and Joiner. A new "Highway shields" box among the basemap checkboxes in Layers ▾ brings them back. Reset the map hides them again.

## v97

OpenStreetMap paths (#69).

- **OSM paths layer:** in Layers ▾, with Muni, bike lanes and Slow Streets. It's from sf-blocks' OSM run of 2026-11-10 and shows from zoom 15.
  - It shows only paths that run along no city street: footpaths, bike paths, alleys, service roads and the like. Steps show as short dashes.
  - **Paths** (the default) leaves out sidewalks and crosswalks; **All** includes them.
  - Credited "© OpenStreetMap contributors".
- **Click an OSM path** to add it to the selection as an **OSM path** piece. It gets its name, or its kind ("Footpath"), its whole line (not just the part on screen) and its OSM id. Exports get an `osm_id` column, and Show source draws it with a teal edge and long dashes.
- **Ride uses OSM paths:** when you're on no street and no bike path, Ride matches the OSM paths around you (sidewalks, crosswalks and steps aren't used). A covered path goes in the route where you rode it. An off-street stretch is now only for places with no street, bike path or OSM path.

## v96

Ride follows the SF bike network (#64).

- **No more freeway ramps:** Ride never matches a freeway or a ramp. At Cesar Chavez and 101, the bike path under the freeway used to land on "Hwy 101 S On Ramp".
- **Bike lines first:** Ride matches the bike network's own lines as well as streets, and the nearer one wins (a bike line by up to 2 m).
  - A bike lane on a street (its CNN, running along it) credits that street, as before.
  - A path with no CNN, or one whose CNN street is somewhere else (the path under 101 is 96 m from its Bay Shore Blvd line), is added as a **Bike path** piece. It uses the bike network's line, not your GPS trace, so it's clean and joins the streets at its corners.
  - Off-street stretches are left for places with no street and no bike path.
- **Replay a ride:** open a GPX file, or a CSV with lat, lon and time columns, and Block Party offers **Replay it as a ride**. It plays the readings through the same matching and turns the file's own markers off so you can see the result. Three sample rides are in `tests/rides/`.
- **GPX files** open like any other file: their track points become rows with lat, lon, time and elevation.

## v95

- **Show source:** a switch under "This is a route" (None, By color, By pattern, Color & pattern) shows how each part of the selection got there.
  - **Color** is a thin edge saying whose data it is: yellow for streets you picked, blue for streets from a ride and GPS stretches, green for bike paths, purple for connectors, orange for lines from your files.
  - **Pattern** is the line itself, saying how it matched: solid for a city street with a CNN, long dashes for a path with its own id, short dashes for something placed by hand, dots for GPS only.
  - A white line under each part keeps it off the map's own colors.
  - With nothing chosen, a selection with more than one source shows color and pattern, and a plain list of picked streets looks as before. Your choice is remembered.
  - The map key lists each source in the selection, with how many parts and how far.
- **While riding:** the street you're on fills in pink as you cover it, so you can see when it's about to be added (at half).
- **Saved routes keep their sources:** export rows get a `route_source` column (ride, picked, bike, hand, trace, file), and links keep which streets came from a ride (`rs=`).
- **Open a saved route as your route:** opening a CSV or sheet saved from Block Party now offers "Open it as your route". It brings back the streets and pieces in order, with their sources, and turns on "This is a route" when the rows join end to end.
- **A spinner while Google is slow:** opening a sheet from Google Drive shows each step (signing in, opening Drive, reading the file, finding places) with a spinner, and so does loading a link.

## v94

Steps 1 and 2 of the plan (#70), and route lines saved as polylines.

- **Connect a gap with one click:** each dashed red gap on the map has a red "Connect · 67 m" button. It puts a connector there: a straight line between the two loose ends, in the route right after the street it leaves from. A "Connect all gaps" button sits above the cards. A connector is a piece like any other: dashed on the map with its length, its own card, counted in the route's length, and removed with its ✕.
- **Bike paths with no CNN:** click one of the bike network's 166 paths that has no city street (park paths and the like) to add it to the selection as a "Bike path" piece. Click it again to take it off. A street under the click still wins.
- **Polylines (6 digits):** every row in CSV, downloads and Sheets now has a `polyline` column: its line as an encoded polyline at 6 digits (polyline6, as Valhalla and OSRM use). For a route, each row's line runs the way the route goes and starts where the row before ended, so the rows join up end to end. The Routes tab in Sheets gets `route_polyline`, the whole route as one line.
- **Links:** a connector between two corners goes in the link as `x:<corner>-<corner>`, in its place along the route. Other pieces go in `pc6=` at 6 digits; links from v91–v93 (`pc=`, 5 digits) still open. Links now follow the order of the cards.

## v93

- **Layers works again during and after a ride:** the Ride bar was drawn over the open Layers menu, so clicks on most of its buttons went to the bar instead. It stays up after Stop until you press Close. An open menu (Layers, Areas, Filter) now sits above the Ride bar, Nearby and the tips.
- **Fewer redraws at load:** the cards were redrawn about 45 times in the first seconds after opening a link with streets. Each loader (Muni and bike, Next to, groups, districts) redrew once for every draw that had happened while it loaded. Now each redraws once, about 8 redraws in all.

## v92

- **Softer corners:** buttons ("Reset the map" was nearly a circle), toasts ("Found you") and the "Not following you" pill have 12 px corners instead of fully round ends.
- **Ride notes stay open:** the note box no longer closes while you type and keep moving. The bar updates only its numbers until you save the note (or press Esc).
- **A flag for notes:** ride notes show as a yellow flag on the map; 👍 and 👎 stay green and red dots.

## v91

Step 1 of the plan for gaps and paths: **pieces**, parts of a selection that aren't city streets.

- **What a piece is:** a line in your selection that isn't a city street: a park path, a plaza, a stretch ridden off the street grid, or a line from one of your files. It gets a card with a dashed edge, a kind tag, where its ends are (at a corner, or "near" one), its length, slope and elevation profile, and a Street View link. On the map it's a dashed line, and clicking it opens its card.
- **In a route:** pieces are checked, numbered and counted in the route's length like streets. An end at a street corner joins the streets there, so a path between two streets closes the gap instead of showing one.
- **Where pieces come from (for now):**
  - **Riding:** a stretch of 40 m or more off every street (cutting through a park, say) becomes an "Off-street stretch" between the streets on either side. It reaches to the corner it left from and the one it rejoins.
  - **Your files:** picking a line that has no CNNs adds it as a piece (lines with CNNs still go on their street's card). Picking it again takes it off.
- **Links, exports, Sheets:** links keep pieces in their place along the route (`cnn=…,p0,…&pc=…`). CSV, downloads and Sheets get a `piece` row with its kind, ends, length, slope and line, in route order. The Routes row in Sheets counts them.
- **Ride bar on phones:** 👎 is on the left, 👍 on the right.

Next: one-click connectors from gaps, then saving routes in order, drawn lines and OSM paths, all as pieces.

## v90

Ride, after the first real rides:

- **Ride stats:** the Ride bar shows ride time (stops over 30 seconds and pauses don't count), distance, average speed, and climb and descent. When you stop, it also shows the elevation along the ride.
- **Per street, in saved files:** each street gets when you got there (`ride_at`), how long you were on it (`ride_seconds`), your speed (`ride_kmh`) and how much it climbed the way you went (`ride_rise_ft`), plus 👍 / 👎 counts and notes. This goes into CSV, downloads and Sheets.
- **👍 and 👎:** two big buttons on the Ride bar mark the street you're on. Each mark and note keeps its time, lat/lon and street (CNN). They show as green, red and yellow dots on the map, on the street's card, and in a "marks" tab when saved to Sheets. The Routes row gets the ride's time, distance, speed, climb, descent and mark counts.
- **Stop asks to save:** the bar stays open with the totals, a name made from the first and last streets ("Valencia St to 21st St"), and Save to your last project, a new project sheet, another project, or Download CSV. Close puts it away, and it's still there after a reload until you close it.
- **Follow is obvious:** once you pan, an orange "Not following you · tap to follow" pill shows over the map, the bar gets a big Follow me button, and your dot goes hollow. While following, the ◎ button is blue.
- **Phones:** Ride and Nearby are their own buttons next to ☰. While riding, Ride turns blue ("● Riding"); tapping it shows or hides the bar.

## v89

- **🚲 Ride:** turn it on (toolbar, or ☰ on a phone) and the streets you ride along go into a route, in the order you ride them.
  - It follows your location and keeps the screen awake. On a phone the map goes full screen and zooms in.
  - A street is added once you've covered about half of it, moving along it (within 15 m, heading within 35°). Crossing streets at corners don't count, so they aren't added.
  - The street you're on is lit in yellow, and your track is a dotted blue line.
  - The bar over the map shows the count and distance, and the street you're on. It has **＋ Add this street** / **− Take it off**, **✎ Note**, **Pause**, **Stop**, and **◎ Follow me** after you pan the map.
  - **Notes** go on the street's card and into Copy / Save, downloads and sheets (a `note` column). Adding a note also adds that street.
  - The ride is kept in this browser: after a reload or a crash, you're asked whether to carry on.
  - A web page can't follow you with the screen off, so keep the phone mounted and the page open.

## v88

- **Closed cards read better:** under the street name, the cross streets are in bold with the address range in front ("600–649 · 18th St to Hancock St"), and the street type tag sits below them.
- **A bigger ▸** on closed cards.
- **More numbers when they fit:** Compact cards show allows up to six. New choices are Supervisor district (D8), ZIP code and neighborhood (from the set chosen on cards). The numbers wrap onto more lines, and phones still show the first two. Muni stays blank until the Muni routes have loaded, instead of saying "no Muni".
- **Copy / Save, Import and Select blocks sit above "Your selection"**, so the list starts right under its heading.

## v87

- **Compact cards, one open at a time:** with more than one street, closed cards are one line: the street, its type and cross streets, and a few numbers.
  - Clicking a card opens it, zooms the map to it and folds the one that was open. Clicking the open card's top line folds it too.
  - A street you add from the map opens, so collecting streets on a ride keeps the newest one in view.
  - **Open all** shows every card in full, as before; the choice is remembered.
  - **↑ / ↓** move between cards and **Enter** opens one.
- **Compact cards show ▾:** pick up to three numbers for closed cards: slope, homes and businesses to start, or trees, length, Muni, people or zoning. Phones show the first two.
- **Street type under every name:** the city's class (Residential, Collector, Arterial, Major street, Freeway, Freeway ramp). When the city gives none, a dashed tag says what kind of street it is instead: Private, Not city maintained, Paper street, Pedestrian or Retired. That covers every current street.
- **Routes number their cards** (1, 2, 3…) in route order.

## v86

- **Projects in Google Sheets:** a project is one sheet with a **Routes** tab and a tab for each route or list you save.
  - **New project sheet** (name it, or it's dated) starts one. **Add to “…”** puts the next route in the last project you used, and **Add to a project…** picks any other.
  - Each save adds a row to Routes: the name, route or list, street count, gaps, length, date, the tab's name, a link to the tab, and the Block Party link.
  - The tab link uses the tab's id, so it still works after you rename the tab. The Routes tab is found by its id too, then by its name.
  - Name boxes: one for the route or list, one for a new project.
- **Saving says where it went:** "Saved 16 streets to “Mission rides”, tab “Valencia ride”." shows as a message and under the buttons, with a link to open the tab.
- **Gaps in a route are rows** in Copy CSV / JSON, downloads and sheets. Each gap sits right after the street it leaves from, with its length, its two corners and a line between them. A route's `order` counts the gaps too, so the rows read along the route.
- **Street View:** each card's length line has a **Street View ↗** link that opens Google Street View in a new window, standing mid-block and looking along the street. The table and exports have a `street_view` column with the same link.
- **Filter → Alleys:** streets named as an alley (ALY).
- **How near:** "This street and the streets at its ends" is now **Around the corner(s)**.
- **Import under Copy / Save:** the sidebar has its own Import panel, the same as the one in Layers, listing the files you've brought in (with ×). The count shows on the folded panel.
- **Business kinds note:** the business map key and Nearby's kind chips say the kinds come from self-reported NAICS codes, which are sometimes wrong.

## v85

- **A business from search shows its whole registration:** the place card now has the owner, mailing address, license, industry and start date. Clicking the pink pin on the map opens the same record.
- **"Here since" stands out:** every business record (on the map, on cards and in search) shows its start date in a yellow badge near the top, with how long ago that was ("Here since 2019-06-28 · 7 years").
- **Where am I, on any screen:** a new ◎ button with the map controls finds you (computers use Wi-Fi location) and shows the blue dot. Nearby can then start from "Near me".
- **How near, in plain words:** streets are streets and blocks are assessor blocks now.
  - This street (both sides) · This street and the streets at its ends · Two streets out
  - **New:** The assessor blocks it touches (a street: the blocks on both sides; a corner: the four blocks around it; a place: the block it's on), and Those assessor blocks and the ones around them (about nine for a place mid-block).
  - Cards say "on this street", "at the end of this street", "2 streets out" and "assessor block 3608".
  - The streets counted are drawn a little stronger on the map.
- **Nearby businesses by kind:** checking Businesses in Nearby shows Food & drink, Retail, Services and Everything else, so you can look for just one or two kinds.
- **Nearby table and map, linked:** clicking a match in the table (or the Nearby list) rings it on the map, and the ring stays, panning there if it's off screen. Clicking a match on the map opens its row in the table and marks it.

## v84

- **Phones: one ☰ button** at the top left, with no word next to it. Nearby moved into the ☰ menu with the rest.
- **Full screen and 3D sit under the zoom buttons**, the same size as ☰ on phones (bigger for fingers). Full screen uses corner-arrow icons: pointing out to fill the window, pointing in to leave.
- **3D in one tap:** the new **3D / 2D** button tilts the map over the hills, or lays it flat and seen from above (with the hills turned off, which is lighter). 3D is on by default on phones again.
- **Routes:** with **This is a route** checked, each street's end dots shrink to small dots, tiny when zoomed out, so the line reads as one route. The page link keeps `route=1`.
- **Filter → angles:** each street's direction now runs from the corner to the block's other end, so the curve where a divided street splits around an island no longer sets the angle. The drawn legs follow the same directions. The intersection's popup sits beside the corner, in the widest gap between the streets, so it doesn't cover the legs or the angle.
- **Save to Google Sheets** (Copy / Save → Save to): **New Google Sheet** makes a sheet in your Drive; **Add to a sheet…** adds tabs to one you pick. You get a Streets tab (the same columns as Copy CSV) and an About tab (name, whether it's a route, counts, link, date). For a route, an `order` column gives each street's place along it, and About has the length and the number of gaps. The name box is optional.
- **Save to Airtable is wired in but off.** It turns on when `CONFIG.AIRTABLE_SAVE` names a table and which of its fields get which columns, and it writes one record per street.

## v83

- **Cards fill in at once** from sf-blocks' new street facts (`data/facts/streets.json`, 0.47 MB gzipped, worked out ahead of time with the same rules as the cards): lots, homes, zoning and land use, street trees by name, how many businesses and at how many addresses, and people and homes from the census. Before, every card read its own parcel and point tiles first.
- **Tiles only when needed:** opening a card's business list reads the tiles for the names (and rings them on the map, as before). Lot outlines, intersections (half of each street) and saving an area's outline still read the tiles.
- **Growing the selection** ("Add the streets around") uses each street's lot ids from `data/facts/lots.json`, loaded the first time you grow, instead of reading the parcel tiles for every street nearby. It's about twice as fast in testing.
- **Lots with a letter** (like 4207014B) now count toward their assessor block when growing the selection; before, they were put on the wrong block.
- **Phones:** the census estimate shows on cards without loading the census blocks. **Show the census blocks and corners** (under the estimate) loads them for the full breakdown.
- Backup copies of the facts files are here too, from sf-blocks 2026.11.11.7, so this works before sf-blocks #38 is merged.

## v82

- **Filters no longer turn themselves on after a reload.** The browser was restoring checkboxes from before the reload, sometimes onto the wrong ones. Now Filter only follows the link.
- **One row of buttons on phones:** **☰ Settings**, **◎ Nearby** and full screen. Settings opens the rest (Map / Sat / 3D, Layers, Areas, Filter, Focus, Table); picking one folds them away again so its panel has room. A small badge on Settings counts the Filters that are on, and Focus stays in sight while it's on.
- **Full-screen map** (⛶, phones and computers): the map fills the window. Tap ✕ or press Esc to leave.
- **Nearby shares the screen on phones:** the map gets the top half and the list the bottom half, so you can see what it found. Before, the list covered the map.
- **Streets first, facts as you scroll:** the streets show on the map and as cards right away. Lots, businesses and trees are read for the first few cards and then for each card as it comes on screen, so a long route doesn't read 80 cards' worth of tiles at once.
- **Lighter on phones** (to stop the page reloading itself):
  - The map starts flat; 3D is still a tap away and remembered once you choose it.
  - Census blocks and tracts load only when asked for: a card shows **Count people and homes**, and picking census blocks or Density in Areas loads them too.

## v81

- **Routes vs. sets of streets:** a **This is a route** checkbox under the list's title. Off (the default), the streets are just a set: no gaps, no length. On, Block Party adds up the length ("9.03 km") and shows gaps, and the page link carries `route=1` so whoever opens it sees it as a route. Start over turns it off.
- **Gaps only up to 150 m** (was 2 km), and only for routes.
- **Loading says what it's doing:** loading the city's streets, drawing the map, reading districts and layers, opening the streets in the link. After that, a small pill over the map says what the cards are still reading ("Reading lots 12 / 81 · businesses and trees 30 / 81 · census blocks") and goes away when they're done.

## v80

- **Gaps in a route:** when the streets you've picked don't all touch, Block Party draws a dashed red line across each gap (the shortest hop between loose ends, up to 2 km) with its length, and the count line says so: "80 streets · 1 intersection · 1 gap (45 m)". In your Lake Merced route that's the 45 m between Sloat Blvd (11960101) and Lancaster Ln (8080000).
- **No cross streets for long lists:** with more than 3 streets picked, cross streets stay off. Check "Cross streets" in the map key to bring them back for that list.
- **Loading:** a spinner and "Opening 81 streets…" over the map until a long link has drawn (at most 6 seconds).
- **A long link that includes a corner** now opens as a list ("Your selection") instead of as that intersection with 3rd St in the street box.

## v79

- **Your files say where they came from** (File, Google Drive, Google Sheets link, DataSF, Link, Airtable, From search), and a file's Focus and × stay on one line.
- **Shapes instead of midpoints:** when a table has a geometry column (`outline_wkt`, `elements_wkt`, `geometry`, "Street WKT"…) as well as latitude / longitude, the shapes win (an outline first). **Format → Location from** switches between them, or back to the points. `GEOMETRYCOLLECTION` reads too (blocks, corners and lots together).
- **Airtable, two links deep:** linked records' own links come in by name, so the Green Infrastructure geo table now has **Project: Organizations** and **Project: Lead Advocates**, and Projects has the organization of each advocate. A link that only points back to the same table is left out.
- **Contact fields, when you want them:** **Format → Fields left out** lists the contact fields that weren't loaded (Lead Advocates: Email, Organizations: Contact Email…). Check the ones you need and **Reload with these**. The field names (never the values) are kept in the page link so it reloads the same way; the token still never is.
- **Top row:** Map | Sat | 3D are one control, and the buttons are a little tighter.
- **The How near outline goes with its card:** unchecking or removing a street now takes its dashed blue outline off the map.

## v78

- **Address / Places** (the Address button's new name). In this mode the first box finds more than streets:
  - **Addresses:** "2900 24th St" goes straight to the spot: a **pin**, its **lot** in yellow, and **the street it's on** in your list (like the Address mode). If the number isn't in the city's address list, the closest numbers are offered.
  - **Lots** by number ("4207-014B").
  - **Businesses by name** ("taqueria"), storefronts first, with their industry. **All N as a file** adds every match as one of your files, so they're on the map, in the table, and ready for Nearby.
  - **Industries by NAICS code or name:** "722511" or "restaurants" offers NAICS 722511 Full-Service Restaurants (1,822 businesses), 7225 and so on; picking one adds those businesses as a file.
  - **Landmarks** (San Francisco City Hall), **schools, clinics, fire and police, city land**, and **your files' rows** by name.
  - Streets still work: pick one and the Street number box opens as before.
- A **place card** under the search box: the address or name, lot, land use and homes, zoning, the street it's on, businesses registered there (for a business: owner, industry, and whether it's not a storefront), and **Pick the lot**, **Nearby** and **Copy**. Clear selections and Start over clear it.
- The address list, business names and NAICS titles come from sf-blocks' new search index (burritojustice/sf-blocks#35), loaded only when you type in Address / Places. Until that's merged the box searches streets only.

## v77

- **Filter draws the angle:** hovering a magenta ring draws each street leaving the corner (the first 25 m, which is what's measured), shades the sharpest corner between two different streets and labels it in degrees, with a dashed 90° to compare. Mission & Valencia reads 30°.
- **Filter speaks in corners:** the slider is now **A corner sharper than …°** (20° to 80°, 50° to start), and the hover says "sharpest corner 30°" instead of degrees off square. The angle is now the corner you'd see standing there (between two streets' legs), so a Y where streets meet at a wide angle no longer counts as sharp.
- **Nearby starts with only your files checked.** Neighborhood groups, Community Benefit Districts and Cultural Districts are no longer checked to start.
- **Nearby table:** the first column says what it is ("Painted Safety Zones (starting places)"); count columns have the list's color and a name that wraps, so they're narrow; hovering a header says what the number means ("How many Businesses each starting place has (Within 200 m)"); a **Total found** column.
- **Hover to find it on the map:** hovering a starting place or a match in the Nearby table, or a match in the Nearby panel's list, rings it on the map.

## v76

- **Clearing Nearby:** a **Clear** button in the Nearby panel's results and in the table's top row. It takes the rings off the map, the How near area, and the table's Nearby rows, and stops following Near me.
- **Removing a file asks first** and says what goes with it: the file comes off the map, key and table; how many of its rows you picked onto cards; Nearby results that use it; Focus on it. Removing it now also clears those Nearby results (before, the rings and neighborhood area stayed on the map).
- **What the buttons do** (also written out under Options):
  - **Clear selections:** unpicks the streets, intersections, blocks and file rows you picked, and clears Nearby results. Your search, files and map stay.
  - **Start over:** does that, and also empties the search, turns off Filter and Focus, and zooms back out. Your files and map layers stay.
  - **Reset the map** (Options, and the old Reset view button in Layers): layers, areas, border styles, basemap, 3D, Filter and How near back to how they start. Border styles were the part that used to come back after a reload; now they don't. Your files and picks stay.
- On the Nearby map, a place found from several starting places is drawn once (in one test, 120,548 rings became 28,135).

## v75

- **Airtable** in Import (the button was a placeholder). It opens a box with:
  - **Personal access token**: on its own, Open lists the bases the token can read; open a base and pick a table, or one of its views.
  - **Table or view (optional)**: paste an Airtable link, or just a path like `app…/tbl…/viw…`, to open that one directly.
- The table comes in as one of your files. Linked records come along as "Link: Field"; when linked records have WKT or CNNs (like the Block Party geo tables), the row is placed by them.
- Contact fields (email, phone, addresses, attachments, Airtable users) are never requested; a toast says which were left out.
- The token stays in this tab only, goes only to Airtable, and never goes in the page link. The page link carries the table (`url=airtable:app…/tbl…/viw…`): in a tab that has the token it reloads the table; in a new tab it asks for the token.

## v74

- **Filter → Intersections** (new):
  - **T intersections:** where only three streets meet, like Clarion Alley at Mission or Valencia (about 3,400 in the city; "Residential streets only" narrows them).
  - **Streets meeting at an angle:** intersections where two streets cross at least so many degrees off square, with a slider from 10° to 70° (40° to start). San Jose & Guerrero (79°), Tiffany & Duncan (68°), Mission & Valencia (60°) and Market & Church (62°) all show up; ordinary grid corners don't.
  - Matches are magenta rings. Hover one for how many streets meet and how far off square it is; click to add the intersection to your list.
- **Focus is always there:** the Focus button opens a menu of what clicks and hover go to: Everything, Streets, Intersections, Businesses, Street trees, Schools/clinics/stations (when shown), Lots, or one of your files. While focused the button turns black with a ✕; Esc also ends it. Focusing on lots turns Parcels on, and off again after.

## v73

- **Select blocks:** picking parcels turns on the Parcels layer; picking another kind of block, or turning picking off, now turns it back off (if picking turned it on).
- **Nearby table:**
  - Opening a starting place shows one folded line per list, with a count. Open a list's line to see its matches.
  - Your files come first, then Block Party's layers.
  - The table's top row has the **How near** menu and **Copy / CSV / JSON / GeoJSON view** for the whole table. Each opened place also has **Just this one: Copy / CSV**.
- **The "how near" area shows on the map** for the place you opened (or Near me): the blocks, the neighborhood, or the circle.
- **Same or touching neighborhood:** a new How near choice that also counts the neighborhoods sharing a border with yours.
- **Community Benefit Districts and Cultural Districts** are lists in Nearby, like neighborhood groups, checked by default: a place matches the district it's in, with any public contacts from sf-blocks' Cultural Districts list. In the How near menu they (and historic districts) are now last.
- **Map button:** clicking Map when it's already on opens a list of basemap styles.
- **Focus:** the bar is gone. Starting focus shows a toast, and a black **Focus: file name ✕** button sits at the top of the map while you're focused. Click it, or press Esc, to go back to streets.
- **Smaller fixes:** bigger fold triangles; business hover shows the business name first, then its owner, then the address; a file's Focus and × buttons stay on one line; smaller import buttons; the first file's stars are orange.

## v72

- **◎ Nearby** (new button on the map): match one list against others.
  1. **Start from** one of your files, your selected streets, a layer (schools, clinics, fire and police, city land), or **Near me** (your location).
  2. **Look for** any of your other files plus businesses, street trees, schools, clinics, fire and police, city-owned land and neighborhood groups. Your files and neighborhood groups start checked.
  3. **How near:** this block, around the corner, 2 blocks, the same neighborhood (or district, tract…), or within 50, 100 or 200 m. It's the same setting as on cards, and here it applies to businesses too.
- **Results** open in the table as "Nearby: …": one row per starting place, with a count from each list. Open a row (▸) for its matches, nearest first, with **contacts on screen** (a file's name, email, phone, organizer or similar columns; a business's owner; a neighborhood group's people and emails). Clicking a row zooms to it. On the map, starting places are ringed dark and matches are dots in each list's color; hover one for its name, how near it is and its contact.
- **Exports:**
  - **Copy** (tab-separated) and **CSV**: one row per match, with the starting place repeated, which list the match came from, how near (in words and meters), its contact, and every column of the matched row. Starting places with nothing nearby get a row saying so.
  - **JSON**: grouped by starting place.
  - **GeoJSON view**: the starting places and their matches, each with a `role` and `list`, for a map of its own.
- **Near me:** your location is the starting place, and the list shows right in the panel, nearest first. It follows you as you walk (a new search every 30 m). Your location is never saved or put in a link. On a phone the panel is a bottom sheet.
- **When a file loads,** a note says what came in and offers **Focus on this file** or **◎ Nearby**.
- **Focus:** a button on each file's row in Layers. While a file is focused, only its points respond to hover and click; streets and corners fade and pause. The dark bar at the top says so, with **Back to streets**.

## v71

- **Cards and the map:**
  - Hovering a card no longer moves the map; it just highlights the street.
  - Clicking a card goes to it on the map. Only the checkbox checks or unchecks it now.
  - Clicking a table row scrolls to its card and flashes it. A file's row goes on the card of the street or intersection it's at.
- **A Nearby section at the bottom of each card,** under a divider: businesses, your files and neighborhood groups.
  - Its header has a menu for what "nearby" means for your files: this block, around the corner, 2 blocks, the same neighborhood (or district, tract…), or within 50, 100 or 200 m. This is the same setting as "Nearby on cards" in Layers.
  - The area it covers is drawn on the map (dashed blue) for the card you're hovering, or the last one you clicked.
- **Businesses:** the list puts each business's name first, with its address under it. With the list open, the ringed points on the map are labeled with the first name at each address. Hovering one lists the names, and clicking opens their records.
- **Menus over the table:** with the table open, Layers and Areas sit above it and stop short of it.

## v70

- **Your files on cards: Copy list and CSV.** Under a file's rows on a street or intersection card, **Copy list** copies them as tab-separated rows (paste straight into a spreadsheet) and **CSV** downloads them, like the neighborhood groups and businesses lists. Every column of the file comes along, plus `where` (on this block, on the next street, or how far away).

## v69

- **Words:** a CNN segment is a **street**, an intersection is an **intersection**, and **block** only means an assessor block, census block or tract.
  - A selection made on the map is **Your selection**, with what's in it underneath ("3 streets · 1 intersection · 2 assessor blocks", or "3 of 4 streets checked").
  - A street and cross street is just their names ("Valencia St and 14th St"); a range stays "Valencia St between 14th St and Duboce Ave".
  - Copy and Download call streets `street` (not "block") in the `kind` column.
- **Copy / Save** is one folded row, closed to start. Copy and Download now include your **picked blocks and parcels**: number, the streets around it, size, people and homes, lots, homes, zoning, land use, businesses and trees, with outlines in GeoJSON. Rows are sorted by kind, streets first. Copy link keeps them too.
- **Select blocks** (was "Selection: grow, trim, save as an area"):
  - **Pick** comes first and adds **Parcels**. A parcel card shows its address, land use, zoning and homes. One kind at a time.
  - **＋ Blocks along selected streets** says which streets ("Fillmore St, Pacific Ave – Clay St"). With Parcels picked, it adds the lots along them.
  - **Grow** is now **Extend street selections**.
- **Block and parcel cards** add **people and homes** (a census block or tract's own counts; for assessor blocks and parcels, estimated from the census blocks under them), **street trees** around them and **businesses** inside them, with the same list, Copy and CSV as street cards.
- **Intersections** no longer list "Blocks leading into it", until that's redesigned.
- **Areas:** when Borders shows, each section (Elected, Special, Neighborhoods) gets a style row: thin, medium or thick; its own color, dark, gray or orange; solid or dashed; labels on or off. Administrative borders can be dashed too. Remembered in this browser.
- **Hillshade** has its own On/Off under Contours in Layers (on by default, as before).
- **Import:** **GeoJSON/CSV**, **Google** and **Airtable** fit on one row, with "or drag & drop. Files stay in this tab; nothing is uploaded" under them. In a Google Sheet's tab list, only the biggest tab with places starts checked, and there's **Select all** / **Select none**.

## v68

- **Blocks are cards now,** in the same list as your streets (the chips are gone).
  - An **assessor block card** shows the streets around it, with **＋ Add** for the ones not in your list yet; its size in acres; the district it's in; and, from every lot on the block, zoning, the number of lots, homes and land use. Census block and tract cards show their own fields.
  - The checkbox or × takes a block off. Clicking the card goes to it on the map, and hovering it outlines the block.
  - The count at the top says how many blocks, and the link keeps them (`pick=ablk:0588;0587`).
- **No separate picking mode:** choose Assessor blocks, Census blocks or Tracts under Pick, then click inside a block to add it. A click on a street, corner, point or file still does what it always did. Off (or Esc) stops adding blocks; the ones you have stay.

## v67

- **Google Sheets with many tabs:** every tab is read, and a list asks which to add. Tabs with places are checked, and each one you add becomes its own file. Before, only the first tab was tried, and when it had no places the message was hidden behind another.
- **Column names don't have to be on the top row:** titles and notes above them are skipped, in Sheets and CSV files alike.
- **Intersections as text:** rows with no coordinates or CNNs are placed at the corner when a column reads like "Mission St & 16th St" ("and", "/" and "@" work too), or when there's a street column and a cross street column. A column called "Location" that holds text instead of coordinates no longer gets in the way.
- **Shapes:** a new file starts as stars, and each file after that takes the next shape (square, triangle, diamond, circle). A point you've put on a card is highlighted in its own shape.

## v66

- **＋ Blocks along these streets** (under Pick): picks the assessor blocks on both sides of the checked streets (or census blocks or tracts, if you're picking those). Divisadero from Sacramento to Haight picks 38 blocks.
- **Hovering while picking** shows the block's number and fields, outlines it (picked or not), and highlights its chip and its table row. Hovering a chip or a table row outlines the block on the map.
- **The middle-of-the-street outline** now keeps blocks whole when a street runs through them (Wilmot St, Orben Pl).
- **Start over and Clear selections** also clear picked blocks and stop picking, so streets can be clicked again. The Selection panel stays open while you're picking or have picks, even with no streets, and you can save an area from picks alone.
- **Undo** brings back picks too.
- **↑ Top and Selection** buttons follow you down a long list of cards.
- **Shapes** in your files draw 1.8× bigger, so stars, triangles and the rest read like circles of the same size.

## v65

- **Shapes for your files:** Format has a **Shape** row: circle, star, square, triangle or diamond, in the file's color (or its "Color by" colors), with Fill, Ring and Ghost. The map key shows the shape.
- **Picked areas:**
  - They're listed under Pick as chips: click one to go to it, × to drop it. The table has them too ("Picked assessor blocks"), with their fields.
  - **Off** (or Esc) now stops picking but keeps your picks, so you can click streets again. A line under Pick says when clicks are picking. Switching to another kind of area starts over.
  - **Outline** when saving: **to the middle of the streets around them** (new, the default), **the blocks, streets between them filled**, or **the blocks as they are**. A dashed line on the map previews it. The middle-of-the-street outline uses the street centerlines: each block takes the space inside the streets around it. A block with no street on one side (a park or the bay) is grown about half a street there instead. The saved area records which outline it used.

## v64

- **Table** (new button on the map): your streets and intersections, or any file you've added, as a table under the map, like Joiner's.
  - Pick which rows at the left. Click a header to sort (again to reverse), search across the columns, and tick **All columns** for everything the CSV download has.
  - Streets: the checkbox checks or unchecks the street; clicking a row goes to it on the map and scrolls to its card; hovering previews it.
  - Files: clicking a row goes to it; **Card** puts it on its block's card (or a card of its own).
  - Drag the bar at the top to resize; the size is remembered in this browser.
- **Business dots follow the category filter:** with per-category counts from sf-blocks (2026.11.08.1, once the businesses tiles are rebuilt), a dot's size, number and color count only the categories you've picked. Two restaurants at an address with 50 offices make a small food dot under Food & drink, and that address now shows under Food & drink at all (before, it went by the address's one main category). With the current tiles, dots work as before.

## v63

- **Selection panel:**
  - **↶ Undo** goes back to the streets you had before "＋ Cross streets", "＋ Around the blocks", "＋ Streets around them" or opening an area.
  - **Show the assessor blocks along these streets** shades the assessor blocks your checked streets' lots are on.
  - **Pick** assessor blocks, census blocks or tracts by clicking them on the map (yellow); click again to drop one. **＋ Streets around them** adds every street that borders or runs through them. While picking, clicks on the map pick areas instead of streets.
  - **Save area** uses the picked areas' outline when there are some (else the lots along the streets, as before) and adds `area_set` and `areas` (their numbers) next to the CNNs. Opening that file brings the picks back.
- **Assessor blocks in Areas** (Administrative: Assessor), loaded only when shown.
- **Downloads:** pick what goes in with checkboxes (streets, businesses, parcels, census blocks, assessor blocks); a `kind` column says which is which.
- **Map key:**
  - Click a category (business kind, tree, city-owned land) to show only that one; click it again to show all but it; click others to add or remove them. The Layers chips follow.
  - Long file names wrap instead of widening the key.
- **Import:** files, links and **Google Drive** (the same picker as Matcher; a Sheet comes in under its own name) are folded into an Import row; "Airtable (coming soon)" holds its place. Format has a **Name** box to rename a file.
- **Cards:**
  - The checkboxes inside cards (the neighborhood "Map" box, "Show all registrations") no longer sit on top of the card's own checkbox, which was catching their clicks.
  - Neighborhood groups copy as tab-separated rows, like businesses, and both lists have a CSV button.
- **Layers:** Street trees moved below Hospitals / clinics.

## v62

- **`scripts/match_blocks.py`** (copied from sf-blocks 2026.11.07.3): "Mt", "Ft" and "Pt" at the start of a street name mean Mount, Fort and Point ("Cayuga and Mt Vernon" was matching Vernon St). "Embarcadero" finds The Embarcadero without a note. A misspelled cross street is looked for among the streets that cross the other one ("Hayes & Octavai"). `--suggest` no longer takes a notes column ("busy", "near school") for locations. Nothing on the page changes.

## v61

- **Selection panel** (under Download): grow, trim and save a set of streets as an area, such as a merchant corridor.
  - **Grow:** "＋ Cross streets" (as in v60), and "＋ Around the blocks", which adds every street around the city (assessor) blocks your streets face. That gets the backs and corners of the blocks.
  - **Trim:** click a street on the map, or uncheck its card.
  - **Save:** name it and save. You get a GeoJSON with the name, its streets' CNNs, and an outline: the lots along the streets joined with the streets themselves.
  - **Edit:** open a file of saved areas (such as a future sf-blocks merchant_corridors.geojson), pick one, and its streets come back as the selection. Grow or trim, then Save area: it's replaced in the same file, the others kept.
  - The CNN list is the area, so changing a border is just changing streets.
- **Downloads:** "Blocks" is now "Streets" (assessor and census blocks are coming), and "All of these" puts streets, businesses, parcels and census blocks in one file with a `kind` column.
- **Fixes:**
  - Hovering a category in the map key hid everything; now the hovered category stays and the rest fade.
  - The key's checkboxes now follow the Layers and Areas menus. A layer or area turned on anywhere is checked, and a row turned off from the key leaves once it's back on.

## v60

- **Map key checkboxes:** every layer, area set and file in the key has a checkbox to hide or show it. A row turned off from the key stays there, unchecked, so it's one click back (layers return to their last setting).
- **Hover a category to find it:** with a key list open (business colors, tree kinds, land use, zoning, city-owned land), hovering a row fades everything else in that layer.
- **Downloads next to Copy:** pick what, then CSV or GeoJSON.
  - **Blocks:** the checked blocks and intersections, with the same columns as Copy.
  - **Businesses, parcels or census blocks along them:** one row each, with a `cnns` column listing the blocks it's along.
    - Businesses include owner, industry, license and mailing address, from the city's registry.
    - Parcels include lot, address, land use, zoning, homes and outline.
    - Census blocks include 2020 people and homes, with outlines.
- **＋ Cross streets:** adds the first block of every street that crosses the checked blocks, or that meets a checked corner. On a corridor like Fillmore, the businesses around the corners come along.
- **Census blocks and tracts can Shade:** Off, Borders, Shade or Density. Shade marks the census blocks along your blocks (the ones the census estimate counts), or the tracts they're in, plus any holding your files' rows.

## v59

- **Map style (Layers › Basemap):** Light (as before), White, Gray, Dark or Black, from Protomaps' styles. The quieter ones let your files' colors stand out. The switch keeps everything on the map, the creek fix included. Saved in the browser, and Reset view goes back to Light. Satellite is unchanged.
- **New color swatches for your files:** red, orange, yellow, green, blue, indigo and violet, plus aqua and magenta for contrast, and near-black and white (for the dark styles). New files take them in a contrasting order (blue, orange, magenta, green, aqua…).
- **The Layers menu no longer scrolls sideways:** long column names in Format's menus are cut to fit, Size and Style keep their natural width, and rows with four choices (Parcels) put them on their own line. The map key lists color-by classes as compact dots that wrap. The basemap's Addresses checkbox reads "Addresses (house numbers)".

## v58

- **Your files' rows open full cards:**
  - Clicking a point or line from your files adds the card for the block or intersection it's on, checked, with the row at the top and a yellow mark. That card has everything any block or intersection card has.
  - It finds the place by the row's CNN, which can be a block or an intersection (as in Matcher output); otherwise an intersection within 15 m, else the nearest block within 40 m.
  - Polygons, and points far from any street, keep a card of their own.
  - Click the row again, or remove the card, to clear it.
- **Every file lists on every card,** whatever it came from: an intersection-of-interest file and a block-party file now show each other's rows on the cards (e.g. "at this corner", "at Valencia St and 20th St", "on Valencia St"). Rows with an intersection's CNN now count for that intersection and for the blocks that meet there; before, they matched nothing.
- **"Details"** replaces "Its row". The file's own columns show first. Matcher columns (source_row, matched_text, cnn, wkt, confidence and the rest) and lat/lon columns fold away under their own line. Matcher files without a name column use matched_text as the name.
- Long values wrap inside the card instead of running onto the map.

## v57

- **`scripts/match_blocks.py`** (copied from sf-blocks 2026.11.05.3) gains `--suggest`: it looks through a CSV's columns and says which hold street names, pairs of streets, or locations, and which options to run with. Matching is unchanged. Nothing on the page changes.

## v56

- **`scripts/match_blocks.py`** (copied from sf-blocks 2026.11.05.1): about 4 times faster with the same answers, and it writes each row as it's matched, so long files don't have to fit in memory. Nothing on the page changes.

## v55

- **A card for your files' rows:** click a point or line from your files (or inside one of their polygons, away from streets) for a card like a block's:
  - which block it's on, by its CNN or the nearest block within 40 m, with a link to add that block's card;
  - its elected and special districts, ZIP and neighborhood;
  - Within a block: the census blocks around it;
  - its elevation, and its whole row folded underneath.
  - The pick is ringed in yellow on the map. Click it again or × to drop the card; click the card's top to go to it.
- **Your files stay clickable close in:** their points and lines are bigger and drawn above the selected blocks and corners, and win the hover and click over an intersection.
- **Format, per file** (Layers › Your files › Format), from Joiner's "Format features":
  - color, or color by a column (the most common values, or five classes for numbers), shown in the map key;
  - size, and size by a number;
  - style: Fill, Ring or Ghost;
  - labels from any columns, one line each, from zoom 13, 15 or 17. The name column is labelled until you choose others.
- **File names wrap** in Layers and on cards, with _ and - shown as spaces, so they don't squeeze the Off/On buttons.
- **Reset view** at the bottom of Layers puts layers, chips, areas, the basemap checkboxes, 3D and the nearby setting back to how they start, and turns the map north-up and flat. Your files, their formats and your cards stay.

## v54

- **Nearby on cards, one setting for all your files** (Layers › Your files › Nearby on cards):
  - **Blocks** (the default): rows on this block, or out to "Around the corner" (every block touching its ends) or "2 blocks". A row is on a block by its CNN when the file has a CNN column; otherwise when it's within 30 m of the block's centerline, or its polygon covers the block.
  - **Area:** rows in the same neighborhood (the set picked on cards), supervisor district, census tract or block, or special district.
  - **Radius:** 50, 100 or 200 m, for places without a regular street grid.
  - Each row says where it is: "on this block", "20th St, around the corner", "Mission", "36 m".
- **Shaded areas follow your files:** with an area set on Shade, the areas holding your files' rows are shaded too, along with the ones your blocks are in.
- **Links:** paste a link under "Add a CSV or GeoJSON…": a Google Sheet shared "Anyone with the link" (or published), a DataSF dataset, or any CSV/GeoJSON a page may read. Links go in the address as `url=`, so a shared link opens with the same data. An Airtable shared link explains that it can't be read from here.
- **Neighborhoods on the map (Areas › Neighborhoods):** Off, Borders or Shade, for the set picked on cards (Analysis, SF Find, Planning, Realtor, Who's on First). Changing the set in either place changes both. Cards have a "Map" checkbox next to the neighborhood list to show or hide them.
- **Intersection cards get the block rows:** census estimates, Within a block, zoning, parcels, homes, land use, street trees, businesses and your files.
  - Census estimates count halfway down each street from the corner.
  - Within a block counts the census blocks touching the corner in full (four, usually).
  - The other rows use the same half blocks: the half of each street nearest the corner.
- Long file names on cards wrap instead of running over the list.

## v53

- **`scripts/match_blocks.py`** (copied from sf-blocks 2026.11.05) reads street and cross street from separate columns: `--street Street --cross Cross`. One cross street is matched as an intersection, two ("Bush and Sutter") as the block between them. The free-text mode is unchanged. Nothing on the page changes.
- **Your files:** drop a CSV or GeoJSON anywhere on the page, or use "Add a CSV or GeoJSON…" at the top of Layers, and it shows as a layer in its own color. A CSV can locate rows by latitude/longitude columns, a WKT or "(lat, lon)" column, or a CNN column (one or more CNNs per row, drawn as those blocks). Hover for a row's name and a few fields; click a point or line for the whole row. Each file has Off/On and × in Layers and a line in the map key. Cards get a row per file listing what's within 50 m of the block, nearest first ("on the block" for its CNN or a polygon around it), and Copy includes them. Files stay in the tab: nothing is uploaded, and they're gone on reload.
- **3D on or off (Layers › Basemap):** On is the default (tilt, terrain, 3D buildings). Off makes a flat map for older devices: no tilting, no terrain loaded, and the 3D button becomes Contours. Saved in the browser. This replaces v52's "Only when tilted", which jumped when tilting.
- **Basemap addresses:** the basemap's house numbers have their own checkbox. Unchecking Buildings unchecks them too; check Addresses again to keep them for cross-referencing.

## v52

- **Businesses at the same spot:** the city puts many addresses on one point: 1601 Church (Sun Valley Market) and 1603 Church, every suite in an office building, mailbox stores like 548 Market. About half of all business addresses shared a point with another, so one dot hid the others and a click picked one at random. sf-blocks #17 stacks them into one dot (its size and color cover all of them, labelled with the first storefront); hovering and clicking list every address there ("1601 Church St & 1603 Church St · 7 businesses"), storefronts first, and cards still list each business under its own address. Before #17 is merged, hover and click already gather the dots drawn at the same spot.
- Parcel and card text say "1 home", not "1 homes".
- **Parcel hover shows the lot's street addresses** from the parcels file ("301–401 Van Ness Ave", or one number), with the lot number under it.
- **Map key:** the size-and-color note under Businesses wraps instead of widening the key, and Businesses and Street trees show the month of their data ("Data from Nov 2026").
- **Terrain in 3D (Layers › Basemap):** "Always" (as before) or "Only when tilted", which turns terrain off looking straight down and raises it over the first 20° of tilt so nothing jumps. Saved in the browser, to try out.

## v51
Includes v48–v50 (#15–#17). The business colors and records need sf-blocks #15.

- **Boundary streets show both districts.** A block was checked at three points on its centerline; when a district line runs down the middle of the street those can all land on one side. Now each point is also checked 12 m to either side, so Waller St (Shrader–Stanyan) shows Supervisor D5 | D8, Guerrero (16th–Camp) D9 | D8, Ocean Ave (Granada–Miramar) D11 | D7, 19th Ave (Taraval–Ulloa) D7 | D4. The same goes for Assembly, Senate, House, BART and special districts. 778 of 17,176 blocks are on a supervisor border.
- **Shorter card rows:** Elected districts shows the Supervisor chip, with the others folded; Zoning shows the codes ("NCT (22), NCT|RTO-M (1)"), with the names folded.
- **Land use "Vacant (unverified)":** the 2023 land use marks some lots vacant that aren't, so treat it with caution.
- **Businesses in four colors:** food & drink, retail, services (hair, nails, repair, laundry…) and everything else, from each business's industry code (sf-blocks #15). Chips and the map key have all four. Landlords registering rentals are hidden with the other non-storefronts until "Show all registrations".
- **Click a tree or a business** for its full record: a tree's species, trunk, status, planted date, site, caretaker, address and CNN; every business at an address with its owner, mailing address (with city and ZIP), license, industry, and start date. Clicking a point no longer picks the block under it.
- **Opening a card's tree or business list rings them on the map** (in yellow, with a dot when the layer is off); closing the list clears them.
- **Layers ▾ → Basemap:** checkboxes for the basemap's places (shops, restaurants, landmarks) and buildings, remembered in this browser.
- **Map key:** City-owned land opens to list its categories, like Land use, Street trees and Businesses.
- **"Quiet streets" is now "Filter"**, for more kinds of filters to come.

## v50
Includes v48 (#15) and v49 (#16).

- **Shorter cards:** rows are one line with a count or summary, and a ▸ to open the details:
  - **Census estimates** and **Within a block** show just "180 people, 70 homes"; the note and the tables of census blocks are folded underneath (the i button is gone; its table is in the fold).
  - **Street trees** show "38 (12 kinds)"; the kinds and their counts are folded.
  - **Next to** shows how many places when there are several.
  - Open folds stay open when the card redraws. The label column is narrower, so values wrap less.
- **Layers ▾ is shorter:** the chips for city-owned land, street trees and businesses fold under a line with counts ("11 of 11 kinds · 138,778 trees", "2 of 2 kinds · 100,913 at 69,727 addresses"); the Off / Close up / Always pills stay in view.
- **Map key:** Street trees and Businesses open like Land use, with each genus or color and how many there are, and what the dot size means.

## v49
Includes v48 (#15).

- **One drawing order**, bottom to top: the basemap and satellite; shading (population density, shaded districts, land use, city-owned land, building footprints); edges (contours, curbs, lot lines, district and census borders); the Muni band, the street lines, and bike lanes and Slow Streets on them; points (trees, businesses, schools, stations, clinics); your selection (the street, previews, cross streets, chosen blocks, corners); 3D buildings; and every label on top.
- **Street names above everything else:** the basemap's street and place names used to sit under the density colors, shaded districts, bike lanes and the selection on the map style. Now all labels (street names, business names, Muni route numbers, district names, your blocks' labels) are above the Muni band and bike lanes, on both Map and Satellite.
- **Your chosen blocks above trees and businesses**, so a row of trees doesn't hide the block.
- **Layers ▾ in sections:** Getting around (Muni, bike, Slow Streets), On the street (trees, businesses, schools, fire and police, hospitals and clinics), Land and buildings (parcels, city-owned land, buildings, curbs), Terrain (contours).

## v48
Business names on the map need sf-blocks #15; until then the dots show without names.

- **Hover order:** corners, then points (schools, stations, clinics, trees, businesses), then buildings, then parcels and city-owned land, then street blocks. A tree or business on a parcel or building now shows its own popup; the shapes under it no longer take over. Popups no longer close when they open under the pointer (near the map's edges, or on small dots).
- **Buildings rise as you tilt:** they start to stand up as soon as the map tilts and reach full height at 45°, in six steps, and they're much more see-through (40%).
- **Census estimates** note: "2020 census, extrapolated from edges of blocks along street".
- **Within a block:** a new card row with everyone in the census blocks touching either end of the block, in full: in a plain grid, the two along the block and two more at each corner (six). "About 1,620 people and 800 homes", the neighbors who could see a block party and walk over. The i table lists those blocks too, and exports get `census_within_block_people`, `census_within_block_homes` and `census_within_block_blocks`.
- **Business names** under the dots from zoom 18 (a person's own name is left off the map).
- **Zoom level** under the zoom buttons ("z16.4").

## v47
- **Curbs on by default** from zoom 15 (Always: from 13), in a lighter grey so they don't compete with the streets.
- **Buildings stand up when the map tilts** (3D, or tilting past the label angle): each footprint rises to its median roof height from the 2010 LiDAR, and lies flat again when you tilt back.
- **Building height** on hover in feet and metres ("about 39 ft (12 m) tall"), with the data's years.

## v46
Needs sf-blocks #14 (map layers in `data/tiles/`); until it's merged these layers and rows don't appear.

- **Four new layers** in Layers ▾, read live from sf-blocks' tiles, off at first:
  - **Street trees** (DPW inventory, current): a dot per tree, sized by trunk diameter, colored by genus (the ten most common, plus Other), with a dark ring for Significant Trees. Chips turn genera on and off. Close up from zoom 15; Always shows a thinned overview from zoom 10. Hover: common and Latin name, trunk, year planted.
  - **Businesses** (Active Business Locations, current): one dot per address, sized and numbered by how many businesses are there, raspberry for food & drink and violet for everything else (chips for each). Contractors at client sites, parking operators, antennas, ATMs and landlords (sf-blocks' reviewed list) are hidden unless **Show all registrations** is checked. Hover: the address and its first few businesses.
  - **Curbs and islands** (2016), from zoom 15 (Always: 13).
  - **Buildings** (2016 footprints), from zoom 15. Hover: height in metres and feet (2010 LiDAR).
- **Street trees** on cards: "38 (15 Brisbane Box, 12 Sycamore, London Plane, 11 California Sycamore)", the trees the inventory lists for this block's CNN.
- **Businesses facing this block** on cards: how many, at how many addresses, and how many aren't shown (and of what kinds). Open it for each address and its businesses, with the owner when it's different. **Copy list** copies a tab-separated table (address, business, owner, mailing address, license, since) for a spreadsheet or mail merge; the mailing address is the business's own unless the registry gives another. Businesses count when their address is on this street and inside the block's address range.
- Copied card text and CSV/JSON exports get `street_trees`, `street_tree_kinds`, `businesses` and `business_addresses`.

## v45
- **Census estimates** (was "Population"): "2020 Census, extrapolated from the edges of census blocks on both sides of this street". A circled **i** opens how it's worked out: each census block used, how much of its edge this block makes up (in feet), its full people and homes and the share given to this street, with totals for both, and a link to the Census Bureau's statistical safeguards (block counts have noise added for privacy).
- **Homes on the facing lots** is its own card row: "16 (SF Planning, 2023)". Parcels now just counts the lots. Copied text follows.
- **Muni route numbers** from zoom 16 again (the bands still start at 15). The checkbox is now in the Muni row of the map key: "Muni routes, [14] numbers". Zoomed out, it's unchecked and greyed until the numbers can show.
- **One-way** is in the map key only once the arrows are on the map (zoom 16).

## v44
- **Density in Magma, flipped:** more people is darker, so the lightest class (a pale yellow) sits next to the clear blocks where no one lives instead of jumping out. Viridis and the others are still in the Colors menu, and Flip turns it back.
- **Hide parks and places on the map:** a checkbox under Density, on by default. While density shows, the basemap's colored land (parks, schools, hospitals) and its places (shops, theatres) are hidden. Piers, runways and plazas stay.
- **Muni:** the route bands show a zoom sooner (15) in Close up, and the route numbers a zoom later (17). A **Route numbers** checkbox in the map key, under Muni routes, hides them; it's remembered in this browser.

## v43
Uses the density breaks in sf-blocks #12; until it's merged the same breaks are built in.

- **Density reads more clearly:** the census borders no longer have a white casing (block edges run down the middle of streets, so they looked like doubled roads). The bay and lakes draw over the colors, and blocks where no one lives (parks, water) are left clear instead of the darkest color. The colors are a little stronger (60%).
- **Same scale as Joiner:** 7 classes, each break double the last (5k, 10k, 20k, 40k, 80k, 160k people per sq mi: a log scale), read from sf-blocks, so the Mission and the Tenderloin no longer share a color.
- **Population settings** in Areas ▾, under Density: **Colors**, a menu of the Viridis family (Viridis, Magma, Inferno, Plasma, Cividis, Mako, Rocket, Turbo), and **Flip** to run them the other way; **Borders**: Black · Grey · White and None · Thin · Thick, wider as you zoom in (None only with Density). All of them go in the link.
- **Parcels: Borders**, lot lines without the land use colors. While population density shows, Land use and Zoning turn to lot lines too, over the density colors (hovering a lot still names its use).
- **Map buttons:** black when on or open, white when off. 3D and Quiet streets are no longer yellow; yellow is for what you pick on the map.

## v42
Needs sf-blocks #11 (census blocks, and population on the tracts) merged first; until then the Population row and card line don't appear.

- **Population on the Areas menu:** under Administrative, Population (2020 Census): Blocks or Tracts, Off · Borders · Density. Off at first. Density colors every block or tract by people per square mile in Viridis (under 5k to 120k+), with the scale in the map key. It counts as the one shaded set: shading another set turns it back to borders, and the other way round.
- **Population on cards:** "About 75 people and 25 homes" for each block: the census blocks on both sides of the street, each counted by the share of its outline the block runs along. Rounded, and marked as an estimate. Exports get `census_people_est`, `census_homes_est`, and `census_block` / `census_tract` listing the blocks and tracts on both sides.
- **Smaller special-district chips:** one line each, a little smaller; a long name ends in "…" with the full name on hover.
- **One-way arrows** start a zoom level later (16).

## v41
Includes v40 (#6).

- **Areas ▾ menu**, next to Layers, in three groups:
  - **Elected districts:** Supervisor, State Assembly, State Senate, US House and BART board, each Off, Borders or Shade. Supervisor borders are on at first. Borders carry both districts' names, one on each side of the line (D8 above, D9 below), so you can read which side is which.
  - **Special districts (not elected):** Community Benefit, Cultural and Historic Districts. One shows at a time (Off · CBD · Cultural · Historic), as Borders or Shade, with names inside.
  - **Administrative:** ZIP codes, neighborhoods and census tracts stay on the cards; map layers later.
- **Shade** tints only the area your checked blocks are in; the rest of that set shows as borders. One set is shaded at a time: shading another turns the first back to borders.
- **Cards** list every set, whatever the map shows: "Elected districts" chips (Supervisor D8 · Mandelman, Assembly 17, State Senate 11, US House CA-11, BART District 9; a block on a border gets "D8 | D9"), "Special districts" chips (names shortened, the full name on hover), then ZIP code and neighborhood under "Administrative". The copied text and the CSV/JSON exports have every set, in full: `supervisor`, `assembly_district`, `state_senate_district`, `us_house_district`, `bart_district`, `community_benefit_district`, `cultural_district`, `historic_district`.
- The map key lists each set that's on. Area settings go in the link (`&areas=special:cbd,asm:borders`).
- Replaces v39's one-set `AREA_LAYERS` (the Community Benefit Districts row in Layers is now under Areas). Backup copies include all eight sets.

## v40
- **Links with blocks (`#cnn=…`) show all of them:** the map fits the blocks before the terrain under them has loaded, and on hills that left them zoomed in too far, running off screen. Once the terrain is in, the map now measures again and zooms out just enough (moving the map yourself first cancels it).
- **New sf-blocks data shows up on the next load:** GitHub Pages lets browsers keep files for 10 minutes, so a new boundary set could take that long to appear. `region.json` and `VERSION` are now checked with the server every time, and every other sf-blocks file is asked for with the version in its address (`…?v=2026.10.30`).
- **Community Benefit Districts in place of Historic Districts** in `AREA_LAYERS` (from `area-test`): a Layers menu row, map key line, card row and export column for sf-blocks' `community_benefit_district` set. The backup copies are now sf-blocks 2026.10.30 and include it.
- **Favicon:** block-c, a chosen block between two cross streets with a flag on it.
- The Refresh sf-blocks copies Action uses `actions/checkout@v5` (Node 24).

## v39
Includes v38 (#3): merging this brings both to `main`.

- **Cross streets can be turned off:** "Cross streets" in the map key is now a checkbox. Unticked, the cyan cross streets and their names hide once a block is checked; while you're still choosing they always show. Remembered in this browser.
- **Area layers from sf-blocks:** `AREA_LAYERS` (next to the `Areas` module) lists boundary sets in sf-blocks by id. Each one sf-blocks has gets a Layers menu row (off at first), a map key line, a card row when the block or corner is inside one ("Historic district: …", checked at 25/50/75% along the block), and a column in the CSV/JSON exports. Historic Districts is listed and appears once sf-blocks has `historic_districts`. Adding another set is one line.
- **Favicon:** a chosen block (pink, with the yellow glow) between two corners, with its cross streets, on the ink tile; plus 32 px and Apple touch icons.
- **Backup copies:** `copy_sf_blocks.py` takes wildcards in `data/sf-blocks.json`, and also copies `data/boundaries/index.json` (needed for area layers offline). The new **Refresh sf-blocks copies** Action opens a PR each Monday when sf-blocks changed (needs Actions allowed to create pull requests in Settings → Actions → General).

## v38
Builds on v37 (#1): merge that first.

- **"Apply for a Block Party" is off here:** `CONFIG.APPLY.show` turns the button on, for a copy run by a block party fund (civic-joy-fund's). `?apply=1` shows it anyway, for testing.
- **Where it goes:** `CONFIG.APPLY.url` is the application form, opened in a new tab with the checked blocks filled in: CNNs, street, cross streets, district, ZIP, neighborhood and a Block Party link, as set in `CONFIG.APPLY.params` (Airtable's `prefill_<Field name>` style; the field names are placeholders until the form exists). With no URL, the button shows "Applications open soon" as before.

## v37
Block Party moves to burritojustice and reads its data from sf-blocks.

- **Data from sf-blocks, live:** streets, map layers, boundaries, parcels and the neighborhood groups list load from https://burritojustice.github.io/sf-blocks/, using the paths in its `region.json`. If the site can't be reached (or a file is missing there), the page uses the copies in this repo, which are sf-blocks 2026.10.27 (`data/sf-blocks.json`). Hovering the title shows the version and whether it's live. `?sfblocks=local` forces the copies.
- **One list of aliases:** `build_neighborhood_groups.py` is now sf-blocks' copy and reads `data/aliases.json`, so "South Bayshore" and the rest are kept in one place for every app.
- **Files moved to match sf-blocks:** `layers/` is now `data/uploads/`, and `data/neighborhood_groups.json` is now `reference/neighborhood-groups/neighborhood_groups.json`. `build_layers.py` is sf-blocks' copy; the rebuilt layers are byte-identical.
- **New intro** listing what the cards tell you, the burritojustice avatar in place of the Civic Joy Fund logo, and the burritojustice.github.io Protomaps key.
- `scripts/copy_sf_blocks.py` refreshes the copies from a checkout of sf-blocks.

## v36
- **Pick the neighborhood set:** in the opened Neighborhood list, click a set (Analysis, SF Find, Planning, Realtor, Who's on First, Streets file) to show that one when the list is closed, with the set's name beside it. Analysis stays the default; the choice is remembered in this browser and applies to every card.

## v35
- **Neighborhoods on cards:** one Neighborhood row shows the Analysis neighborhood; click it for every set the block falls in: Analysis, SF Find, Planning, Realtor, Who's on First, and the streets file's own (DPW) neighborhood. A block on a boundary lists both sides. Replaces the separate Neighborhood (which was the streets file's DPW/realtor-style name) and Analysis neighborhood rows. Exports add `hood_analysis`, `hood_sffind`, `hood_planning`, `hood_realtor`, `hood_wof`.
- `data/streets.json` gains those `hood_*` fields (`build_data.py --areas`, from sf-blocks 2026.10.23), from boundary files in the new `data/boundaries/` (copied from civic-joy-fund/joiner). `planning_neighborhoods.geojson` moved there from `data/layers/`. Neighborhood groups use the block's `hood_planning`.
- Lot outlines on checked blocks only show while the Parcels layer is on (Land use or Zoning).

## v34
- **Neighborhood groups** on block and intersection cards: the groups on SF Planning's notification list for the block's Planning Neighborhood, behind a link that expands (organization, contacts, emails), with citywide groups in their own expandable list and a "Copy list" button. A block on a boundary lists both neighborhoods. Data: `data/neighborhood_groups.json`, built by `scripts/build_neighborhood_groups.py` from the copy in the new `reference/neighborhood-groups/` folder (list of September 25, 2026); boundaries `data/boundaries/planning_neighborhoods.geojson` (DataSF `mw29-m2za`, copied from civic-joy-fund/joiner). Exports add `planning_neighborhood` and `neighborhood_groups` (count).
- **Zoning colors are now SF Planning's own**, from the Zoning Map's Zoning Districts layer (`PlanningData/MapServer/3`), matched by zoning code; the map key lists the families with one of their colors each.

## v33
- **Parcels** layer (was "Land use and zoning") is now **Off / Land use / Zoning**. Zoning colors parcels by zoning code family: houses (RH) yellow, apartments (RM, RTO, RC) orange, neighborhood commercial (NC, NCT, NCD) pink, downtown and community business (C-2, C-3, Chinatown) red, industrial (PDR, M) purple, mixed use (UMU, MUG, MUO, MUR, SoMa) orchid, public (P) blue, special plan areas grey. Provisional palette until we have SF Planning's. Links from v32 with `landuse:on` open in Land use.
- Parcel labels from zoom 16: one label per run of same-kind lots on an assessor block (land use name, or zoning code), placed in the middle of the run, so a block of 30 RH-2 houses gets one "RH-2" instead of 30.
- Map key: the land use / zoning row expands (click) into a color table for the current mode.
- Checking a block outlines the lots counted on its card in white (from zoom 15, whether or not the Parcels layer is on). Zoning on the card gets a color swatch.
- Hovering the "Block Party" title shows the build number.

## v32
- **Land use and zoning** layer from `data/Land_Use_with_Active_Parcel_Information.pmtiles` (SF Planning land use 2023 joined to active parcels, DataSF `h5vv-2u24`): parcels tinted by land use with faint outlines, off by default (Off / On in the Layers menu, with a color key), drawn from zoom 15. Hovering a parcel shows its lot, land use, homes, and zoning. Loaded with the PMTiles library (4.5.0), which needs a server with range requests (GitHub Pages; `npx http-server` locally, not `python3 -m http.server`).
- Block cards add **Zoning** (districts with lot counts), **Parcels** (lots and homes), and a **Land use** table, read from the same file for the lots beside the block, whether or not the layer is on. Lots count when they're within 14 m of the middle 70% of the block's centerline, or 25 m when their address is on the block's street; lots are counted once per map block-lot, since condos repeat. Copy-card text and exports add `lots`, `homes`, `land_use_2023`, and `zoning`.

## v31
- Basemap: hides Mission Creek and other creeks OSM tags as rivers (some run underground), ported from Selecter. Streams are hidden, and river lines and waterway labels named "Creek" or "Arroyo" are filtered out. The style's own river/stream filter is kept and added to rather than replaced.

## v30
- **Next to** on block cards: the city-owned land the block runs alongside (Mission Dolores Park, Parks), plus schools, fire and police stations, and health facilities from the point layers within 35 m, which adds private schools and clinics City Lands leaves out. A parcel counts when at least 2 points sampled every ~10 m along the block (ignoring the last 10% at each end) are inside it or within 20 m of its edge, so parcels across a cross street don't count. Intersection cards list what's within 20 m of the corner. Lists every category, whatever the map's checkboxes say. Copy-card text and exports add `next_to`.

## v29
- **City-owned land** layer (DataSF City Lands, `gtnh-hgvs`): parcel polygons with a faint tint and thin outline, under the basemap labels, with Off / Close up / Always. Category checkboxes under it in the Layers menu; Schools, Parks, Fire, Police, Health, and Open space are on by default, and Port, Library, MTA, Public Works, Water and sewer, Housing Authority, Real Estate, Former Redevelopment, and Other can be turned on. Parks get a dashed outline only. Hovering a parcel (away from streets and icons) shows its name, category, department, and address. Links keep non-default categories as `&lands=…`.
- `build_layers.py` builds `data/layers/lands.geojson` (downloaded automatically when missing), keeping name, category, department, and address, and simplifying outlines by 0.5 m.

## v28
- `build_layers.py` downloads any missing dataset from DataSF's API before building (like `build_data.py` does for the street CSVs); `--download` refreshes all of them except schools. CSV columns are read case-insensitively, so API downloads and site Exports both work.
- **Slow Streets** layer (DataSF `hkz3-itiu`): dotted blue line, planned blocks fainter, in the Layers menu with Off / Close up / Always like the others. Blocks on a Slow Street get a "Slow Street" card row and popup line with the corridor; exports add `slow_street`. Intersection cards list it when any block meeting there is on one.
- `build_layers.py` builds `data/layers/slow.geojson` from a "Slow Streets" download in `layers/`, leaving out blocks marked as removed (`slw_st = 0`). Until that file exists, the layer and rows just stay empty.

## v27
- **Dead ends:** an end that touches another street's line (within 1.5 m) counts as open even when the city data has no intersection there. Comerford St now reads "Church St to Sanchez St" and isn't a dead end; Gaiser Ct reads "Guerrero St to dead end". 36 block ends in all, mostly private streets around Stonestown, Sunnyside, and Mission Terrace. Freeways and ramps don't count, since they pass over or under streets. The quiet-streets dead-end count drops from about 1,040 to 1,020.
- Where the city names such an end "START: 1-99 BLOCK" or "END: …", the card, popup, and exports use the street it touches instead.
- Hover popup shows the block's slope and tier ("Slope 22.7% average, steepest 25.9% · Extremely steep"), from the slopes in `streets.json`.
- Bike info on cards and the popup labels the barrier: "Separated bikeway · barrier: curb, posts".
- School, station, and health care icons are about 25% larger; Muni shield numbers one size up.

## v26
- **Muni and bike on cards:** block cards list the Muni routes running along the block, grouped by service type (14, 49 Frequent Local · 14R Rapid Bus …), and the block's bike facility. Intersection cards list the routes through the corner and the bike facilities on the streets meeting there. Shown whether or not the map layers are on; "Checking…" until the files load.
- Hover popup shows each route's service type: "Muni 14, 49 (Frequent Local) · 14R (Rapid Bus) · 714 (Specialized)".
- **Route shields list every route on a block** ("14 · 14R · 49 · 714") instead of one per route line, where overlapping shields hid all but one. Busier blocks win when shields collide.
- Muni routes are matched to blocks in the browser: a route counts when it's within 15 m of the block at 25%, 50%, and 75% along and heading the same way, so routes crossing at a corner don't count. Bike facilities use the CNN already in the bike data.
- The copy-card text and CSV/JSON exports add `muni_routes` and `bike_facility`.
- `data/streets.json` rebuilt from DataSF on 2026-10-11 with slopes (6 new blocks).

## v25
- **Map layers:** Muni routes, bike network, schools, fire and police stations, hospitals and clinics. New **Layers** menu on the map: Off / Close up (zoom 16 and in, the default) / Always for each. Contours moved into the same menu (Off / On). Links keep non-default settings as `&layers=muni:always,contours:on`.
- Muni is a pale orange band with route-number shields; bike lanes dark green (solid for separated bikeways, lanes, and paths; dashed for shared routes); schools, stations, and health care as small icons with names close up. Map key rows appear while a layer shows.
- Hovering a street also lists the Muni routes there and the block's bike facility ("Separated bikeway · parking, posts"). Hovering a school, station, or clinic shows its name and type.
- **Quiet streets** moved from the header onto the map toolbar as a yellow "✦ Quiet streets ▾" button with a match count; its panel drops down over the map. Matches are now magenta (#B5179E) instead of green, which was hard to tell from parks and now the bike lanes.
- New `scripts/build_layers.py` builds `data/layers/*.geojson` from the raw downloads in `layers/`.
- `scripts/build_data.py` updated from sf-blocks 2026.10.11: downloads `data/sf_streets.csv` and `data/sf_intersections.csv` from DataSF when missing (`--download` to refresh), with the dataset pages listed in the script. Dates are stored as YYYY-MM-DD, so a retired block reads "Retired 2013-11-07" whichever way the CSV was downloaded.
- `.gitignore` also covers `.DS_Store`, `__pycache__/`, `*.pyc`, and partial downloads.
- `build_layers.py` lists each layer's DataSF dataset (title, id, URL) and finds downloads by dataset title with DataSF's date stamp, so new downloads don't need renaming. Built files record their source dataset, file, and "as of" date. Map credits DataSF for the layers.

## v24
- Fixed: the map hover popup and the "Blocks leading into it" rows under intersection cards now say "Myra Way to dead end" like the cards do, instead of naming the street itself as the cross street.

## v23
- **One-way streets:** cards show "One-way ↑ northbound, 18th St → 17th St" (from the `oneway` field: F = from street to to street, T = the reverse). Arrows along one-way streets on the map from zoom 15; new "One-way" row in the map key.
- **Dead ends:** a block end with no other drivable street (paper streets and stairs don't count) reads "Church St to dead end", with a green "Dead end" pill.
- **Road class** pill: Residential, Collector, Arterial, Major street, Freeway, Freeway ramp (none for class 0, which already has a private / paper / pedestrian pill).
- **Copying text:** dragging to select text no longer checks or unchecks a card, and clicks in the details, chart, or pills don't toggle it. New ⧉ button copies the whole card as plain text.
- **Find quiet streets** (under the intro): show any of dead ends, pedestrian streets, streets the city doesn't maintain; narrow to residential only (leaves out collectors, arterials, and bigger) and flat to moderate (under 10%). Matches light up green on the map with a count; tap one to add it. Links keep it as `&quiet=dead,res`. Matches stay clickable even when the Options hide minor streets.
- The "flat to moderate" filter only appears when `streets.json` has slopes (`build_data.py --slopes`).
- Exports add `road_class`, `oneway`, `oneway_direction`, and `dead_end` (the cross street at the dead end, or "both ends").
- `scripts/build_data.py` updated from sf-blocks 2026.10.08 (optional `--slopes`).

## v22 (housekeeping)
- The striping diagram map moved to its own repo, [burritojustice/sf-striping](https://github.com/burritojustice/sf-striping) (https://burritojustice.github.io/sf-striping/). Removed `striping/`, its data files, scripts, and workflows from this repo.
- The street data and matching scripts now have a master copy in [burritojustice/sf-blocks](https://github.com/burritojustice/sf-blocks). This repo keeps its own copies (`data/streets.json`, `scripts/build_data.py`, `scripts/match_blocks.py`), marked with the version they came from, so Block Party still stands alone.
- Removed `.github/workflows/` (only the striping jobs used it).

## v21
- **Intersection mode.** The mode switch is now Cross streets / Intersection / Address. Pick a street and a cross street to select the intersection itself (its CNN is the city's intersection CNN). Streets that meet more than once get one card per intersection, tagged by side.
- Intersection cards show the streets that meet there, supervisor district, ZIP, neighborhoods (both values when the corner sits on a boundary), and elevation.
- Blocks leading into a selected intersection appear as compact rows under "Blocks leading into it," with a direction tag; checking one turns it into a full block card.
- Map: selected intersections are pink with a yellow ring and a name/CNN label; unchecked ones are a dashed purple ring; hovering a cross street in the list previews the corner in purple. Every corner is a clickable dot from zoom 16.
- Cross street lists now include every street that meets at an intersection, not just the one named on each block (for example Mullen Ave at Montcalm St).
- `#cnn=` accepts intersection CNNs; `#street=dolores,27th` opens that intersection, picking 27th St or 27th Ave by which one actually meets Dolores.
- CSV/JSON exports add `type` (block or intersection) and `wkt` (LINESTRING or POINT).
- Map key uses the combined layout: Your blocks / intersections, Matches, Preview, Cross streets, Your whole street, Corners, Other streets, and "20 ft contours."
- Only checked blocks get the large stacked map label once anything is checked.

## Matcher
- `scripts/match_blocks.py` (new): matches free-text block descriptions in a CSV to CNNs, with street, cross streets, address ranges, WKT, confidence, method, and notes.
- Intersections ("Haight and Masonic") return the intersection CNN and a POINT, marked high when the streets meet once; the touching blocks go in `nearby_cnns`. New `type` column.
- Streets with gaps in the city data (15th St between Florida and Alabama) match by position along the street; directional names ("South Van Ness", "West Portal") and exact names like "Front St" resolve; intersection points a few meters apart are treated as one.


## v20
- Fixed: the Options panel ignored its toggle and was always open. Elements with display rules (Options panel, legend contours row, bottom Clear selections) now respect `hidden`.

## v19
- Civic Joy Fund logo next to the "Block Party" title (`img/civic-joy.png`, new file).
- Start over and Clear selections are small buttons, on one line with an **Options** toggle on the right. Options opens two checkboxes:
  - "Include pedestrian paths and streets the city doesn't maintain" (new, checked by default). Unchecked, it hides pedestrian paths, private streets, and segments the city data marks as not accepted. Presidio and Fort Mason roads always stay visible. URL: `&minor=0`.
  - "Include retired, freeway, and paper streets" (moved here).
- Results: a full-width "Apply for a Block Party" button (placeholder; shows a "coming soon" note), with small CSV / JSON / Link copy buttons under it. The bottom Clear selections is a small button too.
- Map key shows a contours row ("Contours, every 20 ft") while contours are on and visible, with the interval for the current zoom and a swatch that matches map or satellite mode.

## v18
- "The other cross street" list shows the direct matches (the other end of each block touching the first cross street) first, then a "Further along" separator, then the remaining cross streets in italics.

## v17
- Contours at 80% opacity.
- In satellite mode, the basemap's labels (street names, neighborhoods, places) move above the imagery so people don't get disoriented, and drop back under it on the map view.
- Contours also draw above the satellite imagery, just under the labels. They turn pale yellow on satellite so they stay distinct from the white clickable streets, and are white on the map view.

## v16
- Contour lines back to their original width (0.6–0.9 px), at 70% opacity.
- Contours now sit under the basemap's labels.

## v15
- Contours changed to white so they stand apart from the blue-gray clickable streets; elevation labels warm gray with a white halo.

## v14
- Clearing "Your street" with the × keeps the current map view. Only "Start over" zooms back to the whole city.

## v13
- **Memory:** the elevation tile cache is capped at the 48 most recent tiles, stores elevation at half the size (Int16 decimeters instead of RGBA), and reuses one canvas. MapLibre's tile cache is capped at 150 tiles per source.
- "Clear selections" also appears at the bottom of the card list, shown only when there are cards.
- Cross streets on the map show one block on each side of the selection instead of two.

## v12
- Contour spacing restored to 40 / 20 / 10 ft at zoom 13 / 14 / 15, labeled every 200 / 100 / 50 ft.
- Contours only appear from zoom 13 in (`CONTOUR_MINZOOM`).

## v11
- Selected-block map labels read "2–79 Duncan St" on the first line (lowest and highest address on the block) with the CNN below. Separate even/odd ranges stay in the hover popup.
- Contours: all lines drawn the same (no major lines), denser spacing, elevation labels on every fifth line.
- Hillshading turns off while contours are on.

## v10
- Hovering a card highlights its block on the map and pans to it if it's out of view.
- Hovering a block on the map outlines its card and scrolls the list to it after a short pause if it's off screen.
- Selected-block labels are stacked (street, CNN, address ranges) at the block's midpoint and rotated to run along the street.
- Hover popup shows address ranges, even range first ("900–988, 901–989").

## v9
- 3D terrain stays on at every tilt, so tilting no longer jumps.
- Street-following labels (basemap, ours, contours) are printed on the ground instead of standing up, which keeps them from twisting on terrain.
- Past 30° of tilt, labels switch to flat-on-screen labels at each block's midpoint.
- Test switches in the query string: `?labelalign=viewport` and `?label3d=45`.
- Legend reordered and shortened: Your blocks, Cross streets, Block matches, Block preview, Your whole street, Block ends, Other streets, plus a "Tap any street to add it" hint.

## v8
- Terrain only while tilted, with midpoint labels at any tilt (replaced in v9).
- Dashed "block matches" line has visible gaps on the map and in the legend.
- Legend splits "Your whole street" and "Block preview" into separate entries.
- **Contours toggle**, ported from Selecter: maplibre-contour v0.1.0 on the Terrarium tiles, feet, including Selecter's Safari ArrayBuffer workaround.

## v7
- When the map is tilted past 15°, street-following labels are hidden and replaced with flat-on-screen labels at each block's midpoint (threshold changed in v8 and v9).
- × on each card removes it from the list and the map.
- Map legend ("Map key") replaces the "tap a street" tip; collapsed by default on phones.

## v6
- Elevation chart width depends on block length: under 400 ft = 62% of the card, 400–600 ft = 81%, 600 ft and up = full width (`PROFILE_BUCKETS`).
- The same grade draws at the same angle in every bucket, so short charts have headroom for steeper grades before squeezing.
- Quarter labels drop the decimal at 10% and up.

## v5
- "Clear selections" below "Start over": empties the list and the cross street / number fields, keeps the street and the map view.
- Hovering a cross street in either dropdown previews the matching blocks on the map (purple) and the cross street (teal).
- Clicking a block on the map scrolls to its card and flashes it.

## v4
- Elevation chart uses one scale for every block: a 30% climb fills the chart height (`PROFILE_MAX_GRADE`).
- Dashed reference lines at 5%, 10%, 20%, and 30%, fanning out from the block's low end.
- Blocks too steep to fit are squeezed and get a zigzag break mark on the left edge plus a "Not to scale" caption.
- Eight slope tiers: Flat (<2%), Gentle (2–5%), Moderate (5–10%), Steep (10–15%), Very steep (15–20%), Extremely steep (20–25%), Ridiculously steep (25–30%), Ludicrously steep (30%+).

## v3
- Street labels stay upright facing the screen when the map is tilted, using Selecter's approach (replaced in v9 because they twisted on terrain).

## v2
- Hillshade and 3D terrain from AWS Terrarium tiles, with a 3D button to tilt the map.
- Cards show block length, average and steepest slope with uphill direction, and a five-point (four-part) elevation profile chart.
- CSV/JSON exports add `length_ft`, `elev_from_ft`, `elev_to_ft`, `slope_pct`, `steepest_pct`, and `profile_ft`.

## v1
- Initial build: street autocomplete, cross street and street address lookups, result cards with CNN, address ranges, supervisor district, ZIP, and neighborhoods.
- Handles alley-split blocks and both sides of divided streets.
- MapLibre + Protomaps light basemap with Esri satellite toggle; click streets on the map to add them.
- Copy as CSV / JSON / link; `#cnn=`, `#street=`, `&all=1`, and `&lang=` URL hashes.
- `scripts/build_data.py` builds the compact `data/streets.json` from the DataSF CSVs.
