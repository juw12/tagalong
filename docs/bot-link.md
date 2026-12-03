# A Telegram bot's trips in Tagalong

A Telegram bot that keeps a group's trips can hand out a link to Tagalong:

    https://juw12.github.io/tagalong/#bot=HOST/PATH~KEY          every trip of the group
    https://juw12.github.io/tagalong/#bot=HOST/PATH~KEY~TRIP     and open this one

**The app on the home screen** keeps its own storage: a link opened in the browser does not reach it. There, tap
*Link a Telegram bot* and paste the link (in Telegram: type `/app`, hold the button, copy the link). A browser that is
linked has *Copy bot link* for the same purpose.

Opening it asks once ("Link the holiday bot", with the host it will talk to and your name). After that the bot's trips
are on the Trips page, marked *Telegram*, and they stay in step with the chat:

- **Money saved, people, days, how the trip is done (saver, usual, comfort), what it is for (food, nature, ...)**:
  changed under the trip's head in Tagalong, or typed in the chat. Each shows in the other.
- **The day plan**: the bot's plan comes as events by the clock. Move them, change them, add your own, vote on ideas,
  log expenses. Everyone who opened the link sees the same trip. An event the bot planned and nobody touched is planned
  again when the trip changes; one somebody changed stays.
- **A new trip**: *Ask the bot for a trip*, with any place. A place the bot has not planned before it looks up first.
- **Unlink** (Trips page) takes the bot's trips off the device. They stay in the chat.

Tagalong looks for changes every 20 seconds while it is in front, when it comes back to the front, and after every change
made here.

## What is sent, and to whom

Only to `https://HOST/PATH/app`, the bot's own address from the link, and only for the bot's trips:

| | |
|---|---|
| `GET` with the header `X-App-Key: KEY` | reads the trips |
| `POST` `{ "changes": [...] }` with the same header | brings changes, then reads |

The changes: `{op:"saved", id, add|set}`, `{op:"trip", id, month, people, days, style, kind, name}`, `{op:"add", words}`,
`{op:"drop", id}`, and `{op:"room", id, trip}`: this device's copy of the trip, which the bot merges with the rule of
[`core.js`](../core.js) (`mergeTrip`: the newest edit of each record wins, votes add up) and hands back.

The key is the part of the link after `~`. It sits behind the `#`, which browsers send to no server, and Tagalong takes
it out of the address bar when it has read it. It is kept in this browser's storage with your trips. Whoever has the
link can read and change the group's trips, so it is for the people of the group; the bot can end a link and give a new
one. Your other trips, your passport and your name in them never go to the bot. Plain `http` is used only when the host
is this computer itself (the tests).

The bot this was built with is private (a Cloudflare Worker); any server that answers the same two requests works.
