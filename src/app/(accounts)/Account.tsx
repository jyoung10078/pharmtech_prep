import Progress from "@/components/Progress";
import Link from "next/link";
import { Suspense } from "react";
import { configured, google } from "@/lib/account-config";
import { requireUser } from "@/lib/accounts";
import { authenticate, deleteAccount, saveProfile, signOut, skipSetup } from "../auth/actions";
import "./accounts.css";

const titles = {
  "sign-in":"Welcome back",
  "sign-up":"Create your account",
  "forgot-password":"Reset your password",
  "reset-password":"Choose a new password",
  dashboard:"Your dashboard", profile:"Your profile", settings:"Account settings",
};
type Mode = keyof typeof titles;
export type Props = {searchParams: Promise<{notice?:string}>};
const notices: Record<string,string> = {
  email:"Check your inbox. If eligible, you’ll receive a link to open in this browser.",
  failed:"We couldn’t complete that request. Check your details and try again.",
  invalid:"Check your email and password, and make sure your email is verified.",
  short:"Choose a password with at least 10 characters.",
  expired:"That link is invalid or expired. Request a new link in this browser.",
  saved:"Changes saved.", confirm:"Type your account email to confirm.",
  zone:"Choose a valid time zone, such as America/Chicago.",
};

export default function Account({mode,searchParams}:Props & {mode:Mode}) {
  return <main className="account">
    <aside aria-hidden="true"><svg viewBox="-110 -110 220 220" fill="none" stroke="#2347ab" strokeWidth=".55">
      {Array.from({length:54},(_,i)=><ellipse key={i} rx="92" ry="40" transform={`rotate(${i*3.33})`}/>)}
    </svg></aside>
    <section>
      <h1>{titles[mode]}</h1>
      <Suspense fallback={<p>Loading…</p>}>
        <Content mode={mode} searchParams={searchParams}/>
      </Suspense>
    </section>
  </main>;
}

async function Content({mode, searchParams}:Props & {mode:Mode}) {
  if (!configured) return <p>Accounts are unavailable. <Link href="/study">Study as a guest →</Link></p>;
  const {notice} = await searchParams;
  const message = notice && Object.hasOwn(notices,notice) && <p role="status">{notices[notice]}</p>;
  if (mode==="profile" || mode==="settings" || mode==="dashboard") {
    const {db,user} = await requireUser();
    if (mode==="settings") return <>
      {message}<p>{user.email}</p>
      <Link href="/forgot-password">Send a password reset link</Link>
      <form action={signOut}><button>Sign out</button></form>
      <details>
        <summary>Delete account</summary>
        <form action={deleteAccount}>
          <label>This permanently removes your account and profile. Enter your email to confirm.
            <input type="email" required name="confirmation" autoComplete="off"/>
          </label>
          <button className="danger">Permanently delete account</button>
        </form>
      </details>
    </>;
    const {data:p,error} = await db.from("profiles").select("*").eq("id",user.id).single();
    if (error) return <p>Couldn’t load your profile. <Link href="/settings">Account settings</Link></p>;
    if (mode==="dashboard") return <>
      {message}
      <p>{p.display_name ? `Welcome, ${p.display_name}.` : user.email}</p>
      {!p.onboarded && <div className="setup">
        <p>Set a study goal and exam date, or jump straight into practice.</p>
        <Link href="/profile">Set up profile →</Link>
        <form action={skipSetup}><button>Skip for now</button></form>
      </div>}
      <Progress compact />
      {p.exam_date && <p>Exam date · {p.exam_date}</p>}
      <Link href="/study" className="accountLink">Start studying →</Link>
      <div className="flex gap-6"><Link href="/profile">Edit profile</Link><Link href="/settings">Settings</Link></div>
      <form action={signOut}><button>Sign out</button></form>
    </>;
    return <>
      {message}<p>All fields are optional.</p>
      <form action={saveProfile}>
        <label>Display name<input name="name" autoComplete="nickname" maxLength={60} defaultValue={p.display_name ?? ""}/></label>
        <label>Exam date<input type="date" name="exam" defaultValue={p.exam_date ?? ""}/></label>
        <label>Daily goal in minutes<input name="goal" type="number" min="1" max="1440" defaultValue={p.goal_minutes ?? ""}/></label>
        <label>Experience<select name="experience" defaultValue={p.experience ?? ""}>
          <option value="">Choose experience</option><option value="beginner">Just starting</option>
          <option value="training">In training</option><option value="working">Working in pharmacy</option>
        </select></label>
        <label>Time zone<input list="zones" name="timezone" placeholder="America/Chicago" defaultValue={p.timezone ?? ""}/></label>
        <datalist id="zones">{Intl.supportedValuesOf("timeZone").map(zone=><option key={zone} value={zone}/>)}</datalist>
        <button>Save profile</button>
      </form>
    </>;
  }
  if (mode==="reset-password") await requireUser();
  const login = mode==="sign-in";
  return <>
    {message}
    {google && (login || mode==="sign-up") && <form action={authenticate.bind(null,"google")}><button>Continue with Google</button></form>}
    <form action={authenticate.bind(null,mode)}>
      {mode!=="reset-password" && <label>Email address<input type="email" name="email" autoComplete="email" required/></label>}
      {mode!=="forgot-password" && <label>{login?"Password":"Password · 10 characters minimum"}
        <input type="password" required name="password" minLength={login?1:10} autoComplete={login?"current-password":"new-password"}/>
      </label>}
      {login && <Link href="/forgot-password">Forgot password?</Link>}
      <button>{login?"Sign in":mode==="sign-up"?"Create account":mode==="forgot-password"?"Send reset link":"Update password"}</button>
    </form>
    {login ? <p>New here? <Link href="/sign-up">Create an account</Link></p> : <Link href="/sign-in">Back to sign in</Link>}
    <Link href="/study">Continue as guest →</Link>
  </>;
}
