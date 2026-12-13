import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { configured, cookieOptions, key, url } from "./account-config";

export async function accounts(writable = false) {
  if (!configured) redirect("/sign-in");
  const jar = await cookies();
  return createServerClient(url!, key!, {
    cookieOptions,
    cookies: {
      getAll: () => jar.getAll(),
      setAll(changes) {
        // Proxy handles refresh during read-only Server Component renders.
        if (writable) for (const {name,value,options} of changes) jar.set(name,value,options);
      },
    },
  });
}

export async function requireUser(writable = false) {
  const db = await accounts(writable);
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/sign-in");
  return { db, user };
}
