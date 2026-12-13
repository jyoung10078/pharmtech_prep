import { redirect } from "next/navigation";
import { accounts } from "@/lib/accounts";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const code = params.get("code");
  if (code) {
    const db = await accounts(true);
    const { error } = await db.auth.exchangeCodeForSession(code);
    if (!error) redirect(params.get("reset") === "1" ? "/reset-password" : "/dashboard");
  }
  redirect("/sign-in?notice=expired");
}
