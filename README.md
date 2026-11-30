# Nicholas Woyak | ADS-B and Flight Data Portfolio

**Live (after publishing):** https://woyakn77-create.github.io/Portfolio_ADSB/

Public ADS-B tracks lined up against the charts, procedures and reports they should match, with the error on every number stated. Built with Claude as a development partner.

| Project | What it shows | Page | Demo |
|---|---|---|---|
| Taxi Path Replay | Taxi replay on the FAA diagram, ATC steps, readback checks | `projects/taxi-path-replay.html` | `demos/taxi-path-replay/` |
| NAT Tracks 3D | North Atlantic tracks in 3D from the published messages | `projects/nat-tracks-3d.html` | `demos/nat-tracks-3d/` |
| KMIA Runway 30 Excursion | Energy on final vs a normal landing, checked against the NTSB prelim | `projects/kmia-rwy30-excursion.html` | Chart on the page |
| FDX910 at Miami | Two landings: threshold height, touchdown bracket, runway-end speed | `projects/fdx910-kmia.html` | `demos/fdx910-26r/` |
| Procedure Audits | SID and STAR checks at KSEA, KORD and KENW with a written match rule | `projects/procedure-audits.html` | None |

## Folder layout

```
index.html              Home page
projects/               One write-up page per project
demos/                  Working copies of each live tool
downloads/              KMZ and KML files for Google Earth Pro
assets/                 Shared stylesheet, scripts and chart data
.nojekyll               Tells GitHub Pages to serve files as they are
```

## Publish to GitHub Pages (web browser, no command line)

1. Sign in at github.com as woyakn77-CREATE.
2. Click **New repository**. Name it `Portfolio_ADSB`. Set it to **Public**. Leave "Add a README" unticked. Click **Create repository**.
3. On the new repository page, click **uploading an existing file**.
4. Unzip `Portfolio_ADSB.zip`. Open the `Portfolio_ADSB` folder, select everything inside it, and drag it into the upload box. Drag the contents, not the folder itself, so `index.html` lands at the top level.
5. Click **Commit changes**.
6. Go to **Settings**, then **Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, Branch to **main**, folder **/ (root)**. Click **Save**.
7. Wait about two minutes, then open https://woyakn77-create.github.io/Portfolio_ADSB/

On a Mac, `.nojekyll` is hidden in Finder and may not upload by drag. The site works without it.

## Publish with git (command line)

```
cd Portfolio_ADSB
git init -b main
git add .
git commit -m "ADS-B portfolio site"
git remote add origin https://github.com/woyakn77-CREATE/Portfolio_ADSB.git
git push -u origin main
```

Then do step 6 above to turn on Pages.

## Preview locally

```
cd Portfolio_ADSB
python3 -m http.server
```

Then open http://localhost:8000. Opening `index.html` by double-click also works: the taxi replay samples are stored in `samples/samples.js` so they load without a server, and the 3D globe switches to a simpler globe when opened from a file.

## Notes

- The demos load Leaflet and PDF.js from cdnjs and CesiumJS from jsDelivr, so viewers need an internet connection.
- The KMIA files in `downloads/` come from the private GEP_ADSB_Vis repository. Publishing this site makes those KMZ and KML files public.
- SKW3401 and the AAL1154 at MIA example in the taxi replay are made-up test data and are labeled that way.
- Not for navigation or operational use. Independent analyses of public data, not official findings.
