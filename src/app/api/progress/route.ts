import { accounts } from "@/lib/accounts";
import { configured, site } from "@/lib/account-config";
import { validAttempt, validItem, type Attempt } from "@/lib/study";

export async function POST(request: Request) {
  const status = (code: number) => new Response(null, { status: code });
  if (
    !configured ||
    request.headers.get("origin") !== site ||
    request.headers.get("content-type") !== "application/json"
  )
    return status(403);
  const db = await accounts(true);
  const {
    data: { user },
  } = await db.auth.getUser();
  const body = await request.json().catch(() => null);
  if (!user || user.id !== body?.owner) return status(401);
  if (typeof body.save === "boolean" && validItem(body)) {
    const { mode, item } = body;
    const table = db.from("bookmarks");
    const { error } = body.save
      ? await table.upsert({ mode, item }, { ignoreDuplicates: true })
      : await table
          .delete()
          .eq("user_id", user.id)
          .eq("mode", mode)
          .eq("item", item);
    return status(error ? 500 : 204);
  }
  const rows: Attempt[] = body.rows;
  if (
    !Array.isArray(rows) ||
    !rows.length ||
    rows.length > 100 ||
    !rows.every(validAttempt)
  )
    return status(400);
  const { error } = await db.from("study_attempts").upsert(
    rows.map(({ session_id, mode, item, part, grading, correct, seconds }) => ({
      user_id: user.id,
      session_id,
      mode,
      item,
      part,
      grading,
      correct,
      seconds,
    })),
    { ignoreDuplicates: true },
  );
  return status(error ? 500 : 204);
}
