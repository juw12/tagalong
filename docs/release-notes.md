Tagalong 2.3.2: buttons no longer glued together on Android 11.

- On a WebView from before 2020 (Android 11 ships Chrome 83) the buttons of the first page and of the Trips page stood side by side with no space between them. The space is now margin, which every engine knows.
- **Device check of 2.3.2** (run 47487735671, the released APK and a simulator build on GitHub's runners): Android 11, 14, 15 and 16 emulators and the iPhone simulator, all green. An emulator check, not a phone in a hand.
- The device check reads a header line that holds several words ("Trips Passport") and taps the first match again (2.3.1's "shortest match" broke the tap where the screen is read by OCR).

Tagalong 2.3.1: Menu also at the top, and the check on Android 11.

- The header has **Menu** on a phone too (2.3.0 had it only in the bar at the bottom).
- The device check of 2.3.0 passed on Android 14, 15 and 16 and on the iPhone simulator, and failed 3 of 11 on Android 11 (WebView 83): the check looked for the theme button that 2.3.0 moved into the menu, and tapped the middle of the box around the three first-page buttons instead of the button. The app itself drew and ran there (seen in the run's pictures). The check now knows Menu and taps the button. Result of the run for 2.3.1: see the Device check workflow.

Tagalong 2.3.0: a menu, things to tap, and text that is easier to see.

**New**
- **A bar at the bottom of a phone**: Trips, Next trip, Add, Passport, Menu. Next trip opens the plan of the trip that comes first.
- **Menu**: every place to go (the trip's Plan, Ideas, Places, Money, Group; Passport), the Telegram bot (link, sync, ask for a trip, copy link, unlink), the theme (light, dark, auto) and the text size (normal, large, largest).
- **Add**: one sheet for something to do on the day that is open, an idea, an expense, money saved, a trip from the bot, a trip of your own.
- **Tick things off**: every event has a circle. A tap marks it done; the day shows how many of its plans are done, with a bar. Everyone on the trip sees it.
- **A bot's trip**: people, days and the three ways (with their prices) are on the page, not behind a button. The saving bar is a button that adds money saved. The trip's card on the Trips page shows how far the saving is.

**Easier to see**
- On a phone the text is a size larger, small print is no longer small (0.81 to 1.0 rem), and grey text is darker (light theme) or lighter (dark theme).
- Buttons are 46 to 48 px high on a phone; cards stand out from the page with a soft shadow; the five tabs of a trip fit a 390 px screen.

**How this was checked**
- A separate model looked at 2.2.0 and 2.3.0 side by side with the complaint "not interactive, hard to see, very little menu": 3.5 against 7.0 of 10 (interactive 3 to 7, easy to see 5 to 7, menu 2 to 8, craft 4 to 6), and took 2.3.0. After that the text on a phone was made a size larger and what scrolls under the bar fades out; that round was not judged again.
- Started as from the home-screen icon, as iPhone 15, iPhone SE, Pixel 7 and Galaxy S24, light and dark, with a finger: Menu, link by paste, the trip, tick an event, change the way, the Add sheet. No fault found (Tilik). On the way it found a saving bar too thin to hit, a page 2 px too wide on the Galaxy S24, and steppers under 44 px: all three fixed.
- `tests/e2e.py` 9 of 9 (it caught a tab under 44 px at 320 px, fixed), `tests/smoke.py` 0 errors, `tests/bot.test.js` 8; against the bot's own code 14 of 14 and 11 of 11 steps.
- Not checked: the Android APK and the iPhone IPA of 2.3.0 on an emulator or a phone.

Tagalong 2.2.0: the bot is linked from inside the app, and a bot's trip comes complete.

**Fixed**
- The app on a phone's home screen could not be linked to a Telegram bot. A home-screen app keeps its own storage, so the link that was opened in the browser never reached it, and there was no place to enter one. Now: **Link a Telegram bot** on the first page and on the Trips page takes the pasted link (the whole link as copied from the chat, with a *Paste from the clipboard* button). Started from the home screen with nothing in it, the app puts this first.
- A linked browser has **Copy bot link**, to carry the link into the home-screen app or to another phone.

- The app on the home screen takes a new version by itself when it finds one (it has no reload button); while something is being typed it says to close and open the app instead.

**New**
- A bot's trip has the photo of its place as its cover, on the Trips page and on the trip.
- Ideas is not empty: the bot brings up to eight things the place has that the plan has no room for, each with about what it costs. Vote, or schedule one with a tap.
- Places holds the food the place is known for, as the list *Food to try*.
- The budget names the best months to go and why, and whose the photo is.

**How this was checked**
- `tests/bot.test.js`: 8 checks (2 new: the whole link is read and written back; a photo is only ever fetched from the bot's own address).
- Against the bot's own code on the same computer, at phone size: the new way (start with nothing, Link a Telegram bot, paste, name, trip with photo, ideas, food, best months) 10 of 10 steps in WebKit and 11 of 11 in Chromium (with the clipboard); the way of 2.1.0, 14 of 14.
- Started as from the home-screen icon, as iPhone 15, iPhone SE, Pixel 7 and Galaxy S24, light and dark, with a finger through paste, link and the trip: no fault found (Tilik; an engine check, not a phone in a hand).
- A separate model looked at 2.1.0 and 2.2.0 side by side (the first page, the Trips page, a trip, Ideas): 4.25 against 7.75 of 10, and took 2.2.0. Its first wish, the link first on the home-screen app's first page, is in.
- `tests/smoke.py` 0 errors, `tests/e2e.py` 9 of 9.
- Not checked: the Android APK and the iPhone IPA of 2.2.0 on an emulator or a phone.

Tagalong 2.1.0: the trips of a Telegram holiday bot, in step with the chat.

**New**
- Open the link a holiday bot gives in its Telegram group (`#bot=...`) and its trips are on the Trips page, marked *Telegram*, each with the bot's day plan by the clock.
- Under the head of such a trip: what is saved of what it costs, a bar, what a month has to bring; buttons for money saved, people, days, the way to do it (saver, usual, comfort, each with its price) and what the trip is for; the cost line by line.
- Both ways: what is changed here shows in the chat, what is typed there shows here (every 20 seconds while the app is in front, and after each change). New dates or a new name given here are the trip's in the chat.
- Everyone who opened the link plans the same trip: events, ideas with votes, expenses. An event the bot planned and nobody touched is planned again when the trip changes; one somebody changed stays.
- "Ask the bot for a trip" with any place. Unlink takes the bot's trips off the device, with Undo.
- Nothing changes for trips without a bot: no account, no server, nothing sent. [docs/bot-link.md](bot-link.md) says what is sent to a bot, and to whom.

**How this was checked**
- `tests/bot.test.js`: 6 checks of the link (what is one and what is not, https only, the key as a header and never in the address, a bot that refuses or cannot be reached).
- The whole way, in WebKit and in Chromium at phone size, against the bot's own code running on the same computer: 14 of 14 steps in each (link, saved both ways, a person more, a trip for the food, an event of one's own, a place the bot did not know, a trip added and one dropped in the chat, a link that was ended, unlink).
- As iPhone 15, iPhone SE, Pixel 7 and Galaxy S24, light and dark, with a finger through link, budget and options: no fault found (Tilik; an engine check, not a phone in a hand).
- The gates that were there: `tests/smoke.py` 0 errors, `tests/e2e.py` 9 of 9.
- Not checked: the Android APK and the iPhone IPA of 2.1.0 on an emulator or a phone.

Tagalong 2.0.1: the app no longer sits under the clock and battery.

**Fixed**
- On phones where the app fills the whole screen (iPhones with a notch or Dynamic Island, and Android 15 and newer), the top bar was drawn underneath the status bar. The header, the sticky trip tabs, sheets and toasts now keep clear of the status bar, the notch and the home bar.
- Android 15 and newer: the status bar stays a separate bar above the app.

**How this was checked**
- A new layout test tells a desktop browser the screen has a 59 px notch and a 34 px home bar and checks 18 things in light and dark. The same test fails against the 2.0.0 stylesheet, so it does catch the bug.
- The Device check workflow now fails if the header starts inside the status bar zone. It installs the released `Tagalong.apk` on Android emulators and a simulator build on an iPhone simulator.
- Result for 2.0.1 on Android 11, 14, 15 and 16 emulators: 11 of 11 checks on each, in two separate runs. The header starts 21 px below the status bar (149 px against 128 px; 84 px against 63 px on Android 11), and live sync connected to 3 of 3 relays.
- Result on an iPhone 16 Pro Max simulator (iOS 26.2): 6 of 6 checks. The header starts at 253 px and the status bar zone ends at 158 px.
- The same check run against 2.0.0 showed the bug on Android 15 and 16: the header started at 21 px, inside a status bar that ends at 63 px.
- Runs: [43549797022](https://github.com/juw12/tagalong/actions/runs/43549797022) is green on all five jobs. [43548443072](https://github.com/juw12/tagalong/actions/runs/43548443072) shows red only because the iPhone test script misread a running app as stopped; the script was fixed and the app was not changed.
- Screenshots from the green run: [Android 16](https://github.com/juw12/tagalong/blob/main/docs/device-check/android-16-home.png), [Android 15 with live sync](https://github.com/juw12/tagalong/blob/main/docs/device-check/android-15-live.png), [Android 11](https://github.com/juw12/tagalong/blob/main/docs/device-check/android-11-home.png), [iPhone simulator](https://github.com/juw12/tagalong/blob/main/docs/device-check/ios-26-home.png).
- Limits: these are emulators and a simulator, not physical phones. The simulator build comes from the same source as `Tagalong-unsigned.ipa` but is not the same file.

Everything from 2.0 is unchanged:

Tagalong 2: everything the first version was missing, and free ways onto every phone.

**New**
- Live sync: turn it on and every change reaches the group within seconds. No account. End-to-end encrypted with a key that only travels inside your invite links; the free public relays in between only see scrambled bytes.
- Roles: organizers and members. Organizers edit the trip and the people, and can lock the plan so only they change days and times. Everyone can still add ideas, vote and log expenses.
- Places: save places as you find them, sort them into collections, turn one into an idea with a tap.
- Scan a receipt: take a photo and it becomes line items with tax pulled out. The reading happens on your phone; the photo is never uploaded.
- The world map in Passport now drags, pinches and zooms.
- Invite from every tab, with your phone's own share sheet where it has one.
- The sample trip on the first screen opens when you tap it.

**Install for free**
- `Tagalong.apk`: Android. Open it to install, or track this repository with Obtainium for updates.
- `Tagalong-unsigned.ipa`: iPhone and iPad, for sideloading with AltStore or Sideloadly and a free Apple ID (Apple limits these to 7 days and 3 apps).
- Or skip both and add https://juw12.github.io/tagalong/ to your home screen.

Step-by-step: https://github.com/juw12/tagalong/blob/main/docs/install.md
