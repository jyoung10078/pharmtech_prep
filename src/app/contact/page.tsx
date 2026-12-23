import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/contact",
  "Report a study error",
  "Find out how to report an error in a Study Buddy exercise and what information to include.",
);

export default function Contact() {
  const address = process.env.EDITORIAL_EMAIL;
  return (
    <main className="mx-auto max-w-2xl p-6 space-y-4">
      <h1 className="text-3xl font-bold">Report a study error</h1>
      <p>Open Sources and corrections on the exercise. Include the item ID, the wording that concerns you and a source for the correction if available. Leave out patient details, account information and personal health questions.</p>
      {address && /^[\w.+-]+@[\w.-]+\.[a-z]+$/i.test(address) ?
        <a className="underline" href={`mailto:${address}`}>Email {address}</a> :
        <p>The reporting address is awaiting confirmation.</p>}
    </main>
  );
}
