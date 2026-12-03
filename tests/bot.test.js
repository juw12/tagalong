/* The link of a Telegram holiday bot (bot.js): what is a link, where it talks to, and what a round with the bot does.
   node tests/bot.test.js (or bun). No network: the bot is a stand-in. */
const assert = require("node:assert");
const BotLink = require("../bot.js");

let passed = 0;
const check = (name, run) => Promise.resolve().then(run).then(() => {
  passed += 1;
  console.log("ok " + name);
});
const KEY = "k".repeat(43);

(async () => {
  await check("a link is host/path~key, with a trip behind it or without", () => {
    assert.deepStrictEqual(BotLink.parseLink("bots.example.workers.dev/holiday~" + KEY + "~ab12"), { host: "bots.example.workers.dev", path: "/holiday", key: KEY, trip: "ab12" });
    assert.deepStrictEqual(BotLink.parseLink("bots.example.workers.dev/holiday~" + KEY), { host: "bots.example.workers.dev", path: "/holiday", key: KEY, trip: "" });
  });
  await check("the whole link as it is copied from the chat is read too, and the link is written back the same way", () => {
    const whole = "https://juw12.github.io/tagalong/#bot=bots.example.workers.dev/holiday~" + KEY + "~ab12";
    assert.deepStrictEqual(BotLink.parseLink("  " + whole + "\n"), { host: "bots.example.workers.dev", path: "/holiday", key: KEY, trip: "ab12" });
    assert.strictEqual(BotLink.linkText("https://juw12.github.io/tagalong/", BotLink.parseLink(whole), "ab12"), whole);
    assert.strictEqual(BotLink.parseLink("https://evil.example/#bot=evil.example"), null);
  });
  await check("a file of the bot (the photo of a place) is only ever under the bot's own address", () => {
    const link = BotLink.parseLink("bots.example.workers.dev/holiday~" + KEY);
    assert.strictEqual(BotLink.fileOf(link, "/places/penang.jpg"), "https://bots.example.workers.dev/places/penang.jpg");
    for (const bad of ["", "https://evil.example/x.jpg", "//evil.example/x.jpg", "/places/../secret", "places/penang.jpg", "/a b.jpg"]) assert.strictEqual(BotLink.fileOf(link, bad), "", bad);
  });
  await check("anything else is no link: a short key, an address with a scheme, a path that leaves the host, a bare number", () => {
    for (const bad of ["", "bots.example.dev/holiday~short", "https://bots.example.dev/holiday~" + KEY, "bots.example.dev//evil.com~" + KEY, "bots.example.dev/holiday?x=1~" + KEY,
      "user@evil.com/holiday~" + KEY, "10.0.0.8/holiday~" + KEY, ".dev/holiday~" + KEY, "bots.example.dev/holiday~" + KEY + "~<script>"]) {
      assert.strictEqual(BotLink.parseLink(bad), null, bad);
    }
  });
  await check("the bot is reached over https; only this computer itself without", () => {
    assert.strictEqual(BotLink.addressOf(BotLink.parseLink("bots.example.workers.dev/holiday~" + KEY)), "https://bots.example.workers.dev/holiday/app");
    assert.strictEqual(BotLink.addressOf(BotLink.parseLink("127.0.0.1:8124/holiday~" + KEY)), "http://127.0.0.1:8124/holiday/app");
    assert.strictEqual(BotLink.isLocal("localhost.evil.com"), false);
  });
  await check("reading sends the key as a header and nothing else; changes are posted as JSON", async () => {
    const calls = [];
    const fetcher = async (address, options) => {
      calls.push({ address, options });
      return { ok: true, status: 200, json: async () => ({ ok: true, trips: [], done: [] }) };
    };
    const link = BotLink.parseLink("bots.example.workers.dev/holiday~" + KEY);
    assert.strictEqual((await BotLink.ask(link, [], fetcher)).ok, true);
    assert.strictEqual((await BotLink.ask(link, [{ op: "saved", id: "t1", add: 5 }], fetcher)).ok, true);
    assert.deepStrictEqual(calls.map((call) => [call.address, call.options.method, call.options.headers["X-App-Key"], call.options.body]),
      [["https://bots.example.workers.dev/holiday/app", "GET", KEY, undefined], ["https://bots.example.workers.dev/holiday/app", "POST", KEY, "{\"changes\":[{\"op\":\"saved\",\"id\":\"t1\",\"add\":5}]}"]]);
    assert.ok(!calls[0].address.includes(KEY), "the key is never part of the address");
  });
  await check("a bot that refuses, answers with something else, or cannot be reached is a problem in words, never an error", async () => {
    const link = BotLink.parseLink("bots.example.workers.dev/holiday~" + KEY);
    assert.deepStrictEqual(await BotLink.ask(link, [], async () => ({ ok: false, status: 403, json: async () => ({ problem: "not the app's key" }) })), { ok: false, status: 403, problem: "not the app's key" });
    assert.strictEqual((await BotLink.ask(link, [], async () => ({ ok: true, status: 200, json: async () => { throw new Error("html"); } }))).ok, false);
    assert.deepStrictEqual(await BotLink.ask(link, [], async () => { throw new Error("offline"); }), { ok: false, status: 0, problem: "No connection to the bot." });
  });
  await check("amounts are read the way they are typed in the chat", () => {
    assert.deepStrictEqual(["2,5jt", "2.5jt", "750rb", "Rp 2.500.000", "2500000", "3 juta", "0", "abc", "-5", ""].map(BotLink.readAmount), [2500000, 2500000, 750000, 2500000, 2500000, 3000000, 0, null, null, null]);
    assert.strictEqual(BotLink.money(7140000), "Rp 7.140.000");
    assert.strictEqual(BotLink.monthLabel("2027-02"), "Feb 2027");
    assert.strictEqual(BotLink.monthLabel(""), "Some day");
  });
  console.log("\n" + passed + " checks passed.");
})().catch((error) => {
  console.error("FAILED: " + (error && error.message));
  process.exitCode = 1;
});
