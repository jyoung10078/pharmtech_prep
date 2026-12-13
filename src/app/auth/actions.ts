"use server";

import { redirect } from "next/navigation";
import { accounts, requireUser } from "@/lib/accounts";
import { google, site } from "@/lib/account-config";

const field = (data: FormData, name: string) => String(data.get(name) ?? "").trim();

export async function authenticate(mode: string, form: FormData) {
  const db = await accounts(true);
  const email = field(form,"email");
  const password = String(form.get("password") ?? "");
  const callback = site + "/auth/callback";
  if (mode === "google" && google) {
    const {data, error} = await db.auth.signInWithOAuth({
      provider: "google", options: {redirectTo: callback},
    });
    if (error) redirect("/sign-in?notice=failed");
    redirect(data.url);
  }
  if (mode === "forgot-password") {
    const {error} = await db.auth.resetPasswordForEmail(email, {redirectTo: callback+"?reset=1"});
    redirect(error ? "/forgot-password?notice=failed" : "/forgot-password?notice=email");
  }
  if (mode === "sign-in") {
    const {error} = await db.auth.signInWithPassword({email,password});
    redirect(error ? "/sign-in?notice=invalid" : "/dashboard");
  }
  if (mode !== "sign-up" && mode !== "reset-password") redirect("/sign-in");
  if (password.length < 10) redirect("/"+mode+"?notice=short");
  if (mode === "sign-up") {
    const {data,error} = await db.auth.signUp({email,password,options:{emailRedirectTo:callback}});
    if (error) redirect("/sign-up?notice=failed");
    redirect(data.session ? "/dashboard" : "/sign-up?notice=email");
  }
  const {data:{user}} = await db.auth.getUser();
  if (!user) redirect("/forgot-password?notice=expired");
  const {error} = await db.auth.updateUser({password});
  redirect(error ? "/reset-password?notice=failed" : "/settings?notice=saved");
}

export async function signOut() {
  const db = await accounts(true);
  const {error} = await db.auth.signOut({scope:"local"});
  if (error) redirect("/settings?notice=failed");
  redirect("/");
}

export async function saveProfile(form: FormData) {
  const {db,user} = await requireUser(true);
  const timezone = field(form,"timezone");
  const goal = field(form,"goal");
  const name = field(form,"name");
  const exam = field(form,"exam");
  if (timezone) {
    try { new Intl.DateTimeFormat("en", {timeZone:timezone}); }
    catch { redirect("/profile?notice=zone"); }
  }
  if (name.length > 60 || (goal && !/^\d{1,4}$/.test(goal)) ||
      (exam && !/^\d{4}-\d\d-\d\d$/.test(exam))) redirect("/profile?notice=failed");
  const {error} = await db.from("profiles").update({
    display_name:name || null, timezone:timezone || null,
    exam_date:exam || null, goal_minutes:goal ? Number(goal) : null,
    experience:field(form,"experience") || null, onboarded:true,
  }).eq("id",user.id).select("id").single();
  redirect(error ? "/profile?notice=failed" : "/dashboard?notice=saved");
}

export async function skipSetup() {
  const {db,user} = await requireUser(true);
  const {error} = await db.from("profiles").update({onboarded:true}).eq("id",user.id);
  redirect(error ? "/profile?notice=failed" : "/dashboard");
}

export async function deleteAccount(form: FormData) {
  const {db,user} = await requireUser(true);
  if (!user.email || field(form,"confirmation") !== user.email) redirect("/settings?notice=confirm");
  const {error} = await db.rpc("delete_my_account");
  if (error) redirect("/settings?notice=failed");
  await db.auth.signOut({scope:"local"});
  redirect("/");
}
