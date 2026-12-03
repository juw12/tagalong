/* Tagalong and a Telegram holiday bot.
   A bot that keeps a group's trips can hand out a link: <this page>#bot=HOST/PATH~KEY (and ~TRIP to open one trip).
   Opening it shows the bot's trips here, and what changes here goes back to the chat: what is saved, how many people,
   how many days, how the trip is done, and the whole day plan. The key stays behind the # (browsers never send that
   part anywhere) and is sent only to the bot's own address, as the header X-App-Key.
   The bot answers GET and POST at https://HOST/PATH/app; docs/bot-link.md says what is read and written. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.BotLink = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  /* "bots.example.workers.dev/holiday~KEY~TRIP" -> { host, path, key, trip }, or null for anything else. */
  function parseLink(payload) {
    /* The whole link as it is copied from the chat works too: what counts is behind "#bot=". */
    const typed = String(payload || "").trim();
    const behind = typed.includes("#bot=") ? typed.slice(typed.indexOf("#bot=") + 5) : typed;
    const read = /^([a-z0-9.-]+(?::\d{2,5})?)(\/[a-z0-9/-]{1,40})~([A-Za-z0-9_-]{32,90})(?:~([A-Za-z0-9_-]{1,40}))?$/.exec(behind);
    if (!read || read[2].includes("//") || read[1].startsWith(".") || (!/[a-z]/.test(read[1]) && !isLocal(read[1]))) return null;
    return { host: read[1], path: read[2].replace(/\/+$/, ""), key: read[3], trip: read[4] || "" };
  }
  /* Only a computer talking to itself may be reached without https (the tests do that). */
  function isLocal(host) {
    return /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host);
  }
  /* The link as the bot gives it, to copy into the home-screen app or another phone. */
  const linkText = (page, link, trip) => page + "#bot=" + link.host + link.path + "~" + link.key + (trip ? "~" + trip : "");
  /* Where a file of the bot is (the photo of a place): under the bot's own address, never anywhere else. */
  const fileOf = (link, path) => (/^\/[a-z0-9/._-]{1,80}$/.test(String(path || "")) && !String(path).includes("..") && !String(path).includes("//") ? (isLocal(link.host) ? "http://" : "https://") + link.host + path : "");
  const addressOf = (link) => (isLocal(link.host) ? "http://" : "https://") + link.host + link.path + "/app";

  /* Reads the trips, or brings changes and reads. Never throws: -> the bot's answer, or { ok: false, status, problem }. */
  async function ask(link, changes, fetcher) {
    const send = fetcher || ((address, options) => fetch(address, options));
    const posting = Array.isArray(changes) && changes.length > 0;
    try {
      const got = await send(addressOf(link), {
        method: posting ? "POST" : "GET",
        headers: posting ? { "X-App-Key": link.key, "Content-Type": "application/json" } : { "X-App-Key": link.key },
        body: posting ? JSON.stringify({ changes }) : undefined,
        cache: "no-store",
      });
      let body = null;
      try {
        body = await got.json();
      } catch (error) {
        body = null;
      }
      if (got.ok && body && body.ok && Array.isArray(body.trips)) return body;
      return { ok: false, status: got.status, problem: (body && body.problem) || "The bot answered with something else (" + got.status + ")." };
    } catch (error) {
      return { ok: false, status: 0, problem: "No connection to the bot." };
    }
  }

  /* Rupiah the way the bot's chat writes whole amounts: Rp 7.140.000. Other money: the plain number with its code. */
  function money(amount, currency) {
    const whole = Math.round(Number(amount) || 0);
    const digits = String(Math.abs(whole)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return (whole < 0 ? "-" : "") + (!currency || currency === "IDR" ? "Rp " + digits : digits + " " + currency);
  }
  /* "2,5jt", "2.500.000", "750rb", "2500000" -> 2500000; null for what is no amount. */
  function readAmount(typed) {
    const text = String(typed || "").trim().toLowerCase().replace(/^rp\.?\s*/, "").replace(/\s+/g, "");
    const unit = /(jt|juta|m)$/.test(text) ? 1000000 : /(rb|ribu|k)$/.test(text) ? 1000 : 1;
    const digits = text.replace(/(jt|juta|m|rb|ribu|k)$/, "");
    if (!/^\d[\d.,]*$/.test(digits)) return null;
    const number = unit === 1 ? Number(digits.replace(/[.,]/g, "")) : Number(digits.replace(/\.(?=\d{3}\b)/g, "").replace(",", "."));
    return Number.isFinite(number) && number >= 0 ? Math.round(number * unit) : null;
  }
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthLabel = (month) => (/^\d{4}-\d{2}$/.test(month || "") ? MONTHS[Number(month.slice(5)) - 1] + " " + month.slice(0, 4) : "Some day");

  return { parseLink, addressOf, linkText, fileOf, isLocal, ask, money, readAmount, monthLabel, MONTHS };
});
