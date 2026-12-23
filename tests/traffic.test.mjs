import test from "node:test";
import assert from "node:assert/strict";
import { source, pages } from "../src/lib/traffic.ts";

test("source classification keeps no URL details", () => {
  const origin = "https://example.org";
  for (const [value, expected] of [
    ["", "direct"],
    ["invalid", "direct"],
    [origin + "/profile?secret=123", "internal"],
    ["https://www.google.com/search?q=secret", "search"],
    ["https://www.reddit.com/r/example", "social"],
    ["https://someone.example/?email=private", "external"],
  ])
    assert.equal(source(value, origin), expected);
});

test("traffic paths exclude account recovery, operations, and arbitrary values", () => {
  for (const path of [
    "/admin",
    "/auth/callback",
    "/forgot-password",
    "/reset-password",
    "/study?email=private",
    "/unknown",
  ]) {
    assert.equal(pages.includes(path), false);
  }
  assert(pages.includes("/study/pharmacology"));
});

import { createRun, validEvent } from "../src/lib/traffic.ts";
import { track, decideTraffic } from "../src/lib/traffic-client.ts";
import { readFileSync } from "node:fs";

test("milestones are ordered and idempotent across repeated answers", () => {
  const sent = [];
  const run = createRun((stage) => sent.push(stage));
  for (const stage of [
    "complete",
    "start",
    "start",
    "answer",
    "answer",
    "complete",
    "complete",
  ])
    run(stage);
  assert.deepEqual(sent, ["start", "answer", "complete"]);
});

test("practice accepts only an anonymous run and enumerated dimensions", () => {
  const event = {
    action: "practice",
    mode: "math",
    stage: "start",
    id: crypto.randomUUID(),
  };
  assert(validEvent(event));
  for (const change of [
    { id: "bad" },
    { mode: "math?item=x" },
    { mode: ["math"] },
    { stage: "grade" },
    { answer: 1 },
    { owner: "x" },
  ]) {
    assert(!validEvent({ ...event, ...change }));
  }
});

test("blocked consent and withdrawal suppress queued and future milestones", async (t) => {
  const doc = { cookie: "traffic-choice=yes" };
  Object.defineProperty(globalThis, "document", {
    value: doc,
    configurable: true,
  });
  t.after(() => {
    delete globalThis.document;
    delete navigator.doNotTrack;
  });
  const calls = [];
  t.mock.method(globalThis, "fetch", async (_, init) => {
    calls.push(JSON.parse(init.body));
    doc.cookie = "traffic-choice=no";
    return { ok: true };
  });
  navigator.doNotTrack = "1";
  track({ action: "practice" });
  await new Promise((resolve) => setImmediate(resolve));
  delete navigator.doNotTrack;
  track({ action: "practice" });
  await decideTraffic(false);
  track({ action: "practice" });
  await new Promise((resolve) => setImmediate(resolve));
  assert.deepEqual(calls, [{ action: "decline" }]);
});

test("anonymous reports are revoked and authenticated reports require an operator", () => {
  const sql = readFileSync(
    "supabase/migrations/20261223000100_practice_events.sql",
    "utf8",
  );
  assert.match(
    sql,
    /revoke all on function public.search_practice_report from public,anon/,
  );
  assert.match(
    sql,
    /if not exists\(select from reporting.operators where id=auth.uid\(\)\) then return null/,
  );
  assert.match(
    sql,
    /delete from reporting.practice_events where visitor=browser_id/,
  );
});

import {
  followRecommendation,
  recommendedStart,
} from "../src/lib/traffic-client.ts";
test("refusing analytics blocks plan interest and recommended starts", async (t) => {
  Object.defineProperty(globalThis, "document", {
    value: { cookie: "traffic-choice=no" },
    configurable: true,
  });
  t.after(() => delete globalThis.document);
  const request = t.mock.method(globalThis, "fetch", async () => ({
    ok: true,
  }));
  track({ action: "plan", stage: "interest", id: crypto.randomUUID() });
  followRecommendation("sig", crypto.randomUUID());
  recommendedStart("sig");
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(request.mock.calls.length, 0);
});

import { landingSource, newView, resumeView } from "../src/lib/traffic.ts";

test("late consent after internal navigation cannot credit math as a search landing", () => {
  const origin = "https://example.org";
  const referrer = "https://www.google.com/search?q=test";
  assert.equal(landingSource("/study/math", origin + "/", referrer, origin), "unknown");
  assert.equal(landingSource("/study/math", undefined, referrer, origin), "unknown");
  assert.equal(landingSource("/", origin + "/?x=y", referrer, origin), "search");
});

test("returning to a hidden tab after visit expiry starts a distinct view", () => {
  const view = { ...newView("search"), visible: 12345, depth: 90 };
  const expiry = view.lastSave + 30 * 60 * 1000;
  assert.equal(resumeView(view, expiry - 1), view);
  const next = resumeView(view, expiry + 1);
  assert.notEqual(next.id, view.id);
  assert.equal(next.visible, 0);
  assert.equal(next.depth, 0);
  assert.equal(next.channel, "unknown");
});

test("only known math lesson paths can be search landings", () => {
  const origin = "https://example.org";
  for (const slug of ["days-supply", "mg-to-mcg", "iv-flow-rate"]) {
    const path = "/study/math/" + slug;
    assert.ok(pages.includes(path));
    assert.equal(landingSource(path, origin + path, "https://www.google.com", origin), "search");
  }
  assert.ok(!pages.includes("/study/math/other"));
});

test("mixed traffic migration retains all tracked pages", () => {
  const sql = readFileSync(
    new URL("../supabase/migrations/20261223000300_mixed_traffic.sql", import.meta.url),
    "utf8",
  );
  for (const page of pages) assert.ok(sql.includes("'" + page + "'"), page);
});
