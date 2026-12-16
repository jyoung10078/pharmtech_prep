"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { catalog, parts, type Attempt, type Mode } from "@/lib/study";

const guestKey = "pharmtech-prep:guest-attempts";
const legacyGuestKey = "studybuddy:guest-attempts";

function guestRows(): Attempt[] {
  const rows = JSON.parse(
    sessionStorage.getItem(guestKey) ?? sessionStorage.getItem(legacyGuestKey) ?? "[]",
  );
  return Array.isArray(rows) ? rows : [];
}

async function send(payload: object) {
  const result = await fetch("/api/progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
  });
  if (!result.ok) throw Error("Save failed");
}

function subscribeGuest(callback: () => void) {
  window.addEventListener("guest-change", callback);
  return () => window.removeEventListener("guest-change", callback);
}

function countGuest() {
  try {
    return guestRows().length;
  } catch {
    return 0;
  }
}

export function GuestImport({ owner }: { owner: string }) {
  const router = useRouter();
  const count = useSyncExternalStore(subscribeGuest, countGuest, () => 0);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  if (!count) return null;
  function clear() {
    sessionStorage.removeItem(guestKey);
    sessionStorage.removeItem(legacyGuestKey);
    window.dispatchEvent(new Event("guest-change"));
  }
  async function save() {
    setBusy(true);
    try {
      await send({ owner, rows: guestRows() });
      clear();
      router.refresh();
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="setup">
      <p>
        Add {count} guest responses from this tab to your account? They’ll count
        toward today’s activity.
      </p>
      <button disabled={busy} onClick={save}>
        Save to my account
      </button>{" "}
      <button disabled={busy} onClick={clear}>
        Discard
      </button>
      {failed && <p role="alert">Couldn’t import. Try again.</p>}
    </div>
  );
}

type Options = {
  owner?: string;
  mode: Mode;
  item?: string;
  bookmarks?: string[];
  previous?: Attempt[];
};
const Context = createContext<Options | null>(null);

export function PracticeProvider({
  children,
  ...options
}: Options & { children: React.ReactNode }) {
  return <Context.Provider value={options}>{children}</Context.Provider>;
}

export function usePractice() {
  const {
    owner,
    mode,
    item,
    bookmarks = [],
    previous = [],
  } = useContext(Context)!;
  const items = catalog[mode].items;
  const target = items.findIndex((i) => i.id === item);
  const complete = items.filter((i, index) =>
    parts(mode, index).every((part) =>
      previous.some((a) => a.item === i.id && (!part || part === a.part)),
    ),
  );
  const start = complete.length;
  function ordered<T extends { id: string }>(data: T[]) {
    const rank = (entry: T) =>
      complete.some((i) => i.id === entry.id) ? 0 : entry.id === item ? 1 : 2;
    return [...data].sort((a, b) => rank(a) - rank(b));
  }
  const session = useRef<string | undefined>(previous[0]?.session_id);
  const [marks, setMarks] = useState(bookmarks);
  const [pending, setPending] = useState(0);
  const [failed, setFailed] = useState<Attempt[]>([]);
  const [markError, setMarkError] = useState(false);
  const [markBusy, setMarkBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const seconds = useRef(0);
  const lastActive = useRef(0);

  useEffect(() => {
    const active = () => {
      lastActive.current = Date.now();
    };
    active();
    const events = ["pointerdown", "keydown", "scroll", "visibilitychange"];
    events.forEach((e) => document.addEventListener(e, active));
    const timer = setInterval(() => {
      if (!document.hidden && Date.now() - lastActive.current < 60000)
        seconds.current++;
    }, 1000);
    return () => {
      clearInterval(timer);
      events.forEach((e) => document.removeEventListener(e, active));
    };
  }, []);

  function restart() {
    session.current = undefined;
    seconds.current = 0;
    setSaved(false);
  }

  async function persist(rows: Attempt[]) {
    setPending((n) => n + 1);
    try {
      if (owner) await send({ owner, rows });
      else {
        sessionStorage.setItem(
          guestKey,
          JSON.stringify([...guestRows(), ...rows].slice(-100)),
        );
        sessionStorage.removeItem(legacyGuestKey);
      }
      setSaved(true);
    } catch {
      setFailed((old) => [...old, ...rows]);
    } finally {
      setPending((n) => n - 1);
    }
  }

  function record(
    id: string,
    correct: boolean | null,
    grading: Attempt["grading"] = "auto",
    part = "",
  ) {
    session.current ??= crypto.randomUUID();
    void persist([
      {
        item: id,
        mode,
        session_id: session.current,
        part,
        grading,
        correct,
        seconds: Math.min(3600, seconds.current),
      },
    ]);
    seconds.current = 0;
  }

  async function toggle(id: string) {
    const save = !marks.includes(id);
    setMarkBusy(true);
    setMarkError(false);
    try {
      await send({ owner, mode, item: id, save });
      setMarks((old) => (save ? [...old, id] : old.filter((m) => m !== id)));
    } catch {
      setMarkError(true);
    } finally {
      setMarkBusy(false);
    }
  }

  function controls(id?: string) {
    return (
      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600 my-4">
        {owner && id && (
          <button
            className="rounded-full border px-4 py-2"
            disabled={markBusy}
            aria-pressed={marks.includes(id)}
            onClick={() => toggle(id)}
          >
            {marks.includes(id) ? "★ Bookmarked" : "☆ Bookmark"}
          </button>
        )}
        {markError && <span role="alert">Bookmark failed. Try again.</span>}
        <span role="status">
          {failed.length ? (
            <button
              onClick={() => {
                void persist(failed);
                setFailed([]);
              }}
            >
              Couldn’t save · Retry
            </button>
          ) : pending ? (
            "Saving…"
          ) : !owner ? (
            "Guest · Last 100 responses kept in this tab"
          ) : saved ? (
            "Saved"
          ) : (
            "Progress saves automatically"
          )}
        </span>
        {owner ? (
          <a className="underline" href="/progress">
            My progress
          </a>
        ) : (
          <Link className="underline" href="/sign-in">
            Sign in to save
          </Link>
        )}
      </div>
    );
  }
  return { ordered, start, target, previous, record, controls, restart };
}
