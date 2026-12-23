import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import {
  configured,
  cookieOptions,
  key,
  site,
  url,
} from "@/lib/account-config";
import { channels, pages, screens, uuid, validEvent, visitSeconds } from "@/lib/traffic";

const lifetime = 90 * 86400;

export async function POST(request: NextRequest) {
  const fail = (status: number) => new Response(null, { status });
  if (
    !configured ||
    request.headers.get("origin") !== site ||
    request.headers.get("content-type") !== "application/json"
  )
    return fail(403);
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return fail(400);

  // Do not forward an account session to the analytics database client.
  const db = createClient(url!, key!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const visitor = request.cookies.get("traffic-id")?.value;
  const result = new NextResponse(null, {
    status: 204,
    headers: { "Cache-Control": "no-store" },
  });
  function cookie(name: string, value: string, maxAge: number) {
    result.cookies.set(name, value, {
      ...cookieOptions,
      httpOnly: name !== "traffic-choice",
      path: "/",
      maxAge,
    });
  }

  if (body.action === "decline") {
    if (visitor && uuid.test(visitor)) {
      const { error } = await db.rpc("forget_browser", { browser_id: visitor });
      if (error) return fail(503);
    }
    cookie("traffic-id", "", 0);
    cookie("traffic-visit", "", 0);
    cookie("traffic-choice", "no", lifetime);
    return result;
  }
  if (
    request.headers.get("sec-gpc") === "1" ||
    request.headers.get("dnt") === "1"
  )
    return fail(403);
  if (body.action === "allow") {
    cookie(
      "traffic-id",
      visitor && uuid.test(visitor) ? visitor : crypto.randomUUID(),
      lifetime,
    );
    cookie("traffic-choice", "yes", lifetime);
    return result;
  }
  if (
    !visitor ||
    !uuid.test(visitor) ||
    request.cookies.get("traffic-choice")?.value !== "yes"
  )
    return fail(403);
  const current = request.cookies.get("traffic-visit")?.value;
  const visit = current && uuid.test(current) ? current : crypto.randomUUID();
  if (body.action === "plan") {
    if (process.env.STUDY_PLAN_PILOT !== "enabled") return fail(403);
    if (
      Object.keys(body).length !== 3 ||
      typeof body.id !== "string" ||
      !uuid.test(body.id) ||
      !["impression", "interest", "started"].includes(body.stage)
    )
      return fail(400);
    const { error } = await db.rpc("record_plan_event", {
      browser_id: visitor,
      preview_id: body.id,
      milestone: body.stage,
    });
    return error ? fail(503) : result;
  }
  if (body.action === "practice") {
    if (!validEvent(body)) return fail(400);
    const { error } = await db.rpc("record_practice", {
      browser_id: visitor,
      visit_id: visit,
      run_id: body.id,
      subject: body.mode,
      milestone: body.stage,
    });
    if (error) return fail(503);
    cookie("traffic-visit", visit, visitSeconds);
    return result;
  }
  const { id, page, source, screen, seconds, depth } = body;
  if (
    body.action !== "view" ||
    typeof id !== "string" ||
    !uuid.test(id) ||
    !pages.includes(page) ||
    !channels.includes(source) ||
    !screens.includes(screen) ||
    !Number.isInteger(seconds) ||
    seconds < 0 ||
    seconds > 86400 ||
    !Number.isInteger(depth) ||
    depth < 0 ||
    depth > 100
  )
    return fail(400);
  const { error } = await db.rpc("record_view", {
    browser_id: visitor,
    event_id: id,
    visit_id: visit,
    route: page,
    channel: source,
    viewport: screen,
    seconds_visible: seconds,
    depth,
  });
  if (error) return fail(503);
  cookie("traffic-visit", visit, visitSeconds);
  return result;
}
