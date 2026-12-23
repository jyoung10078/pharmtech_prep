import { publishedLessons } from "@/lib/published-lessons";
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { configured, cookieOptions, key, url } from "@/lib/account-config";

export async function proxy(request: NextRequest) {
  // A streamed notFound() can arrive after the server commits a 200 status.
  const topic = /^\/study\/math\/([^/]+)\/?$/.exec(request.nextUrl.pathname)?.[1];
  if (topic && !publishedLessons.some(lesson => lesson.slug === topic)) {
    return new NextResponse("Math lesson unavailable.", { status: 404 });
  }

  if (!configured || !request.cookies.getAll().some(c => c.name.startsWith("sb-")))
    return NextResponse.next();
  let response = NextResponse.next({request});
  const db = createServerClient(url!, key!, {
    cookieOptions,
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(changes) {
        for (const {name,value} of changes) request.cookies.set(name,value);
        response = NextResponse.next({request});
        for (const {name,value,options} of changes) response.cookies.set(name,value,options);
        response.headers.set("Cache-Control", "private, no-store");
      },
    },
  });
  await db.auth.getClaims();
  return response;
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico|auth/callback).*)"] };
