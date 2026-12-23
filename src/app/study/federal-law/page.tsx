import { pageMetadata } from "@/lib/site";
import PracticeGate, { type Query } from "@/components/ModePracticeGate";
import Practice from "./Practice";

export const metadata = pageMetadata(
  "/study/federal-law",
  "Federal Pharmacy Law Practice Questions",
  "Compare controlled substance schedules, refill limits and DEA forms with federal pharmacy law exercises.",
);

export default function Page({ searchParams }: Query) {
  return (
    <PracticeGate mode="federal-law" searchParams={searchParams}>
      <Practice />
    </PracticeGate>
  );
}
