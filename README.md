# DEVPOOL: Sound of Combat — Official Website

Frontend-only React/Vite game hub. Local review is ready at http://127.0.0.1:8001. Source is prepared for GitHub; the website has not been deployed.

## Run locally

Requires Node.js 22.12 or newer and npm.

```powershell
npm ci
npm run dev
```

Open http://127.0.0.1:8001. Stop the server with Ctrl+C. START-LOCAL.cmd runs this command from the correct directory. If port 8001 is already serving the site, use that existing preview.

```powershell
npm run build
npm test
npm run preview
```

Stop the development server before using preview on the same port. The production files are in dist; serve them over HTTP rather than opening index.html directly. Build pre-renders React content for search engines, then hydrates it for interaction.

## Page structure

Home `/`, The Game `/game/`, Fighters `/fighters/`, The Worlds `/worlds/`, Watch `/watch/`, PC Demo `/demo/`. Each route is a real pre-rendered HTML page with its own title, description, canonical URL and social metadata. Standard navigation supports browser Back/Forward and direct links. The build also emits 404.html and a six-page sitemap. Render serves these static folders directly; no SPA catch-all rewrite is needed.

## Included

- Cinematic landing page, 16-character interactive roster with actual idle clips and search.
- Nine real arena backdrops, supplied gameplay preview and two official YouTube films.
- Nightfall demo download, studio section, FAQ and privacy information.
- Responsive navigation, keyboard-accessible dialogs, reduced-motion support and locally hosted fonts.
- Canonical URL, metadata, social image, structured data, sitemap and robots.txt for https://www.devpoolsoundofcombat.com.

No backend, account system, email collection, analytics or checkout is configured. YouTube embeds connect to YouTube only after a viewer opens a film; thumbnails are local. Internet access is required to watch the YouTube films. Local gameplay and character videos work without third-party media hosting.

## Demo download

public/downloads/DEVPOOL-Demo-Setup-1.0.0-demo1.exe is the actual 3,109,295,652-byte Windows demo installer. It is deliberately Git-ignored. It has been copied locally without changing the original game build. public/demo-checksums.txt contains its SHA-256 checksum. The local production build includes this installer.

The download button is enabled for recognized Windows desktop browsers. Phones/tablets and other operating systems see a disabled button with an explanation. This is frontend device guidance, not server-side access control. Physical phone testing has not been performed.

The default demo button opens the official Microsoft Store listing (product 9P47RS347K3R), configured in src/download.js. It opens in a new tab so the website stays open. Microsoft handles installation. VITE_DEMO_DOWNLOAD_URL can override the host; rebuild after changing it. Do not add the installer to the source repository. A cross-origin download host must send an appropriate Content-Disposition header if a forced file download is required.

## Content maintenance

- src/content.js: fighter identities, descriptions, arenas and supplied YouTube IDs.
- src/App.jsx: layout, interactions, players and download UI.
- src/platform.js: device classification and download availability.
- src/styles.css: responsive visual design.
- public/characters and public/media/characters: portraits and prepared idle clips.
- public/worlds: approved enhanced arena backdrops.
- public/media/official-gameplay-trailer.mp4 and gameplay-mobile.mp4: H.264/AAC web copies of the supplied gameplay master.
- public/fonts: Rajdhani fonts and their OFL license.

Original game assets and the supplied gameplay master remain unchanged. Character clips were cropped from the game's packed color/mask media; mask panels are excluded. Their visual motion is retained from the original loops. No new characters or gameplay assets were generated.

## Hosting handoff

Source repository: https://github.com/DEVmusic404/DPSOC.git

Planned flow: GitHub → Render static site → IONOS-managed domain. render.yaml is supplied. Use build command `npm ci && npm run build` and publish directory `dist`. The Microsoft Store link works without additional environment configuration. Optionally set VITE_DEMO_DOWNLOAD_URL to use another host. The installer is not included in Git. The website source is versioned in this repository. Deployment and DNS configuration remain separate steps.

Add www.devpoolsoundofcombat.com and devpoolsoundofcombat.com in Render, then use the DNS records Render provides in IONOS. No DNS destination is guessed here. The existing .openai metadata is inherited from an earlier project and is not required by Render.

Hosting references: https://render.com/docs/static-sites and https://render.com/docs/custom-domains

## Validation

`npm test` covers 20 checks: device gates, corrected roster identities, media presence, nine backdrops, supplied film IDs and production SEO. Browser review covered desktop and a 390px phone viewport, roster selection/search, video readiness, mobile navigation, dialogs and overflow. Installer checksum and HTTP range transfers were verified separately. Embedded YouTube playback depends on YouTube/browser/network availability; complete film playback and physical-device compatibility are not certified by these checks.

Pre-change source backup and validation evidence: D:/devpool/Saved/OfficialSite-20261203.

## Store privacy and support links

Public Privacy Policy: https://www.devpoolsoundofcombat.com/privacy/
Public Support: https://www.devpoolsoundofcombat.com/support/
Public support/privacy email supplied by the owner: DEVMUSIC404@GMAIL.COM

These pages cover the current website and Windows Nightfall demo. Keep their data-handling disclosures current when adding analytics, accounts, Xbox services or online functionality. Check the URLs after the Render deployment before submitting them in Partner Center.

## PC and Android hardware targets

Current full-game release messaging targets Microsoft Store and Steam on Windows PC, plus Android mobile. `src/SystemRequirements.jsx` displays minimum and recommended targets on `/game/#system-requirements` and `/demo/#system-requirements`. Footer links make them accessible from every page. SEO identifies Windows and Android. The public Android link remains the Controller 19 demo; the private full-game APK is not published here.

All hardware figures are explicitly provisional engineering targets. The 8 GB RAM / 2 GB dedicated VRAM PC minimum goal and stronger recommended profile still need low-end PC qualification. The full ARM64 APK installed on the REVVL TMAF035G running Android 13; user playtesting is ongoing. Sustained campaign performance and Bluetooth controller combinations remain unverified. Current Windows rc6 staged content measures about 11.94 GB, and the private full Android APK is about 3.75 GB; free-space targets include installation/update room.

Chip identity references: [MediaTek Dimensity 700](https://www.mediatek.com/products/laptops-and-tablets/tablets/mediatek-dimensity-700), [Qualcomm Snapdragon 778G](https://www.qualcomm.com/smartphones/products/7-series/snapdragon-778g-5g-mobile-platform). These sources describe hardware, not DEVPOOL benchmarks. Public compatibility notes are in `public/system-requirements.txt` and `public/android-demo-compatibility.txt`.

## Android demo test download

Android browsers on `/demo/` receive the Controller 19 APK download; Windows browsers keep the Microsoft Store button and iPhone/iPad browsers cannot download an incompatible installer. `src/download.js` holds the GitHub Release asset URL. The APK is hosted as a release asset rather than committed into website source. `public/android-demo-checksums.txt` contains its SHA-256 and size. Controller 19 increases right-touch camera response by55percent, widens invisible stick capture radii without changing joystick graphics, adds a Controls pause panel, enables Android Bluetooth gamepads explicitly and routes gamepad input through screen-relative duel axes. The physical right stick can override the touch camera idle hold. Controller main-menu/pause navigation is supported. Real Bluetooth pairing needs a phone test. Moves 18 adds a Special Moves pause panel: four verified combos, damage values, side-relative Back guidance and return-to-pause controls. Controls 17 unifies joystick and touch D-pad fight axes, clears axes across release/reset/mode changes, makes the left-stick gain15percent stronger, and disables backward flip activation/playback in the Android player Blueprint. Three-frame neutral flushing prevents latched synthetic axes. Duel horizontal movement uses the verified world-X lane; vertical input stays available for combos. All13packaged emulator checks passed. Textures16visuals retained. Existing render scale, 30 FPS target and texture-pool budget are retained. Camera and audio behavior are retained; touch input routing is updated. Fixed fight cameras, the full opening film and transparent controls are retained. It retains Test 12 structural fallback geometry, restored surface normals and fluid motion. The scenery increase still needs physical-phone performance comparison. Install as an update to retain progress. `public/android-demo-compatibility.txt` lists provisional compatibility targets; these are not certified phone requirements.

## Official music album

The official album appears on Home and the Watch page at `/watch/#album`. The exact supplied playlist is `OLAK5uy_lqnkgUyGcXayOaoijr_nG6g6W0iuTOqu0`. Its published YouTube cover art is stored locally in public/assets/official-album-cover.png. A privacy-enhanced playlist player loads only after a play click; a normal YouTube link remains available for sign-in or embed restrictions. No audio autoplays on page load. Album details live in src/content.js and presentation in src/AlbumFeature.jsx.

## Cross-site SEO connections

src/seo.js builds route-specific JSON-LD. The VideoGame entity identifies https://dev-404.com/game as another representation of the same game; DEV Studios links to its official YouTube channel. The Watch page describes the two official films as VideoObjects using publication timestamps verified from YouTube public metadata on December 4, 2026, and describes the supplied playlist as the official MusicAlbum. Film and album links are relationships, not claims that they are the same entity as the game. No unverified artist, track count, release date, rating or sales data is added.

Every page keeps its own official-domain canonical. Visible links to the DEV 404 game page appear in the footer and the studio sections on Home/The Game. Search indexing and rich-result eligibility are controlled by search engines; this markup does not guarantee rankings. Reciprocal links from the DEV 404 page and official YouTube descriptions can reinforce the connection, but those external pages/accounts were not modified in this update.
