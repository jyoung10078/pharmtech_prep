import { Suspense } from "react";
import { accounts } from "@/lib/accounts";
import { configured } from "@/lib/account-config";
import { validAttempt, type Mode } from "@/lib/study";
import { PracticeProvider } from "./PracticeProvider";

export type Query = {
  searchParams: Promise<{ resume?: string; item?: string }>;
};
type Props = Query & { mode: Mode; children: React.ReactNode };

export default function PracticeGate(props: Props) {
  return (
    <Suspense fallback={<p className="shell">Opening practice…</p>}>
      <Load {...props} />
    </Suspense>
  );
}

async function Load({ mode, children, searchParams }: Props) {
  const { resume, item } = await searchParams;
  const db = configured ? await accounts() : null;
  const user = db && (await db.auth.getUser()).data.user;
  if (!db || !user)
    return <PracticeProvider mode={mode}>{children}</PracticeProvider>;
  const { data: marks } = await db
    .from("bookmarks")
    .select("item")
    .eq("mode", mode);
  const { data: previous } =
    resume && typeof resume === "string"
      ? await db
          .from("study_attempts")
          .select("*")
          .eq("mode", mode)
          .eq("session_id", resume)
      : { data: [] };
  return (
    <PracticeProvider
      key={JSON.stringify([user.id, resume, item])}
      mode={mode}
      owner={user.id}
      previous={previous?.filter(validAttempt)}
      item={item}
      bookmarks={marks?.map((m) => m.item)}
    >
      {children}
    </PracticeProvider>
  );
}
