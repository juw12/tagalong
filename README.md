# Tagalong

Plan a trip with your group, vote on ideas, split every bill to the cent, and keep a private travel history.
No account, no server, works offline. Free. Since 2.1 it can also follow the trips a Telegram holiday bot keeps for a group.

Live: https://juw12.github.io/tagalong/ (add `?demo=1` to open it with sample trips)

- **iPhone:** open the live page in Safari, tap Share, then *Add to Home Screen*; or sideload the IPA from https://github.com/juw12/tagalong/releases/latest (free; see [docs/install.md](docs/install.md))
- **Android:** the APK from https://github.com/juw12/tagalong/releases/latest (free; see [docs/install.md](docs/install.md))
- **Windows:** [`Tagalong-Windows-Setup.exe`](https://github.com/juw12/tagalong/releases/download/desktop/Tagalong-Windows-Setup.exe) (no admin needed) or [`Tagalong-Windows-Portable.zip`](https://github.com/juw12/tagalong/releases/download/desktop/Tagalong-Windows-Portable.zip)
- **Mac:** [`Tagalong-macOS-AppleSilicon.dmg`](https://github.com/juw12/tagalong/releases/download/desktop/Tagalong-macOS-AppleSilicon.dmg) (M1 and newer) or [`Tagalong-macOS-Intel.dmg`](https://github.com/juw12/tagalong/releases/download/desktop/Tagalong-macOS-Intel.dmg)

The Windows and Mac apps are the web app in its own window ([`desktop/`](desktop/README.md)); your trips stay on the computer. They are not code-signed: Windows asks *More info → Run anyway*, a Mac asks **System Settings → Privacy & Security → Open Anyway**.

![Tagalong on a phone: first run, a day plan, settle-up, passport](hone/judge/v1-phone.png)

## What it does

**Plan together**
- Trips with one or more stops, and a day-by-day itinerary. Each day is either loose (Morning / Afternoon / Evening) or on the clock, your choice per day.
- Clock days show the free gaps between events, and one tap fills a gap.
- Drag an event to another day or block, or use the edit sheet (works with keyboard and touch).
- Ideas shortlist with votes. The most wanted idea floats to the top; one tap schedules it.
- Saved places in collections (Food, Sights, a friend's tips). One tap turns a place into an idea.
- Organizers and members. Organizers edit the trip and the people and can lock the plan, so only they move
  days and times while everyone still adds ideas, votes and logs expenses. Roles are kept by the app on every
  copy; they are not a password.
- Every delete has Undo.
- On a phone the day strip fades at the edge and has an arrow button, so later days are never hidden.
- The first screen shows a sample trip as a luggage tag (stops, people, next event, who owes whom),
  so you see what a planned trip looks like before you make one.

**Split the money**
- Even split, split by shares, or itemised with tax and tip spread in proportion.
- Scan a receipt with the camera, or paste its text, and it becomes line items with tax pulled out.
  The reading (Tesseract OCR, bundled with the app) happens on the phone; the photo is never uploaded.
- Any currency per expense, with the rate you actually paid.
- Balances per person and the fewest transfers that settle everyone.
- All sums run in integer minor units, so the parts always add up to the bill exactly.

**Share without accounts**
- "Invite", on every tab, makes a link that carries the whole trip. Whoever opens it gets the trip on their device.
- Live sync, free and without accounts: changes reach everyone within seconds. Each trip gets a random 256-bit key
  that only travels inside invite links (after the `#`, which browsers never send anywhere). Every change is
  encrypted with AES-GCM and passed through three free public MQTT relays (broker.emqx.io, broker.hivemq.com, test.mosquitto.org, on three different ports) as a
  retained message, so someone who was offline catches up when they open the app. The relays only see ciphertext
  on a topic made from a hash of the key.
- Without live sync, opening someone's link merges both copies: the newest edit of each item wins, votes add up.
- Export the whole plan to any calendar app (.ics).

**With a Telegram holiday bot** (new in 2.1)
- A Telegram bot that keeps a group's trips can hand out a link to Tagalong. Opening it asks once, then shows the bot's
  trips here with its day plan, and keeps both sides in step: money saved, people, days, how the trip is done and the
  whole plan change here or in the chat, and each shows in the other. Everyone who opens the link plans the same trip.
- "Ask the bot for a trip" takes any place; one the bot has not planned before it looks up first.
- The key travels behind the `#` of the link and is sent only to the bot's own address. Your other trips never leave the
  device. What is sent, and how to unlink: [docs/bot-link.md](docs/bot-link.md).

**Passport**
- Finished trips turn into a travel history by themselves: countries, cities, return visits, flights,
  road trips, days away, who you travel with most, and a world map you can drag, pinch and zoom. On a phone it
  opens zoomed to the countries you have been to, with a "Whole world" switch.
- Backup and restore as one JSON file.

## How it compares

Compared with the public App Store listing of "Otw: Group Trip Planner" (v1.2.0) and the trytraveler.com pitch,
read on 2026-11-13. Only listed features are compared; neither app was installed.

| | Tagalong | Otw | Traveler |
|---|---|---|---|
| Clock or Morning/Afternoon/Evening days, free gaps, drag and drop | yes | yes | not listed |
| Shortlist of ideas | yes, with votes | yes | not listed |
| Expenses: even, by item, tax + tip, currencies, settle up | yes | yes | not listed |
| Receipt | camera scan (on the phone) or paste | camera scan | not listed |
| Invite by link | yes, no account | yes, sign-in needed | not listed |
| Live sync between phones | yes, end-to-end encrypted, no account | yes | not listed |
| Organizer and member roles | yes | yes | not listed |
| Saved-place collections | yes | yes | not listed |
| Travel history: countries, cities, return visits, flights, road trips | yes | not listed | yes |
| Photos in history | one cover photo per trip | not listed | yes |
| Platforms | any browser, Windows, Mac, Android APK, iPhone by sideload or home screen | iPhone | iPhone |
| Works offline | yes, fully | viewing | not listed |
| Price | free | not checked | not checked |

Where Tagalong is still weaker: it is not in any app store. That is a decision, not a gap in the build: it ships
only by the free local installs in [docs/install.md](docs/install.md) (web app, home screen, APK, iPhone
sideload), and the App Store and Google Play both charge to publish. Live sync depends on free public relays
with no uptime promise (invite links still work without them), roles are enforced by the app rather than by a
server, and the photo side of the travel history is one cover photo per trip. The Android and iPhone builds are
checked on emulators and a simulator, not yet on a physical phone (results in [docs/release-notes.md](docs/release-notes.md)).

## Run it

It is a static site with zero dependencies.

```
python -m http.server 8080
```

Open http://localhost:8080/ . On a phone, use the browser's "Add to Home Screen" to install it.

## Test it

```
node --test tests/
python tests/e2e.py          # layout, contrast, tap targets, offline, the whole flow
python tests/features.py     # roles, lock, places, map gestures, receipt OCR, live sync between two browsers
python tests/live_public.py  # live sync over the real public relays (needs internet)
python tests/safe_area.py    # the header and tab bar stay clear of a notch and a home bar
```

The first runs the unit tests for the money maths, merge and share link. The second drives a real browser
(Playwright) through the whole flow and checks layout, contrast, tap targets and offline start.

The phone builds have their own check, `.github/workflows/device-check.yml`. It installs the released APK on
Android 11, 14, 15 and 16 emulators and a simulator build on an iPhone simulator, then checks that the app starts,
the header sits below the status bar, a trip can be made and live sync connects. Start it from the Actions tab.

## Files

- `index.html`, `styles.css`, `app.js`: the app
- `core.js`: pure logic (splits, balances, settle-up, merge, share link, history, calendar export, roles)
- `live.js`: live sync (AES-GCM, a minimal MQTT-over-WebSocket client)
- `vendor/ocr/`: Tesseract.js 5.1.1 and its English model (Apache-2.0), loaded only when you scan a receipt
- `native/`, `.github/workflows/native.yml`: the Android and iOS builds, made on GitHub's free runners
- `tests/device/`, `.github/workflows/device-check.yml`: the emulator and simulator check of a release
- `docs/`: install guide, release notes, device-check screenshots and a parked Microsoft Store listing kit
- `privacy.html`: the privacy policy page
- `world.js`: world map shapes, built by `tools/build_world.py` from Natural Earth (public domain)
- `sw.js`, `manifest.webmanifest`: offline shell and install metadata
- `design.md`: the visual identity and its rules
- `hone/refine_log.md`: the rubric, the scores and every round of the improvement loop

## Privacy

Everything stays in this browser's storage. Data leaves the device only as a link or backup file you choose to
send, or, if you turn live sync on, as encrypted snapshots that the relays cannot read. An invite link contains the
trip and (with live sync) its key, so treat it like the trip.

The full policy is at https://juw12.github.io/tagalong/privacy.html.

## License

MIT. Map data from Natural Earth. OCR by Tesseract.js (Apache-2.0).
