import Link from "next/link";
import { accounts } from "@/lib/accounts";
import { configured } from "@/lib/account-config";

export default async function AccountLink() {
  if (!configured) return null;
  const db = await accounts();
  const { data } = await db.auth.getClaims();
  return data?.claims.sub
    ? <Link className="accountLink" href="/dashboard">Dashboard</Link>
    : <Link className="accountLink" href="/sign-in">Sign in</Link>;
}
