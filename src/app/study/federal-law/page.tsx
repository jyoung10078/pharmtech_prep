import { StudyBreadcrumbs } from "@/components/StructuredData";
import { pageMetadata } from "@/lib/site";
import PracticeGate, { type Query } from "@/components/PracticeGate";
import Practice from "./Practice";

export const metadata = pageMetadata(
  "/study/federal-law",
  "Federal Pharmacy Law Practice Questions",
  "Compare controlled substance schedules, refill limits and DEA forms with federal pharmacy law exercises.",
);

export default function Page({ searchParams }: Query) {
  return (
    <>
      <StudyBreadcrumbs mode="federal-law" />
      <PracticeGate mode="federal-law" searchParams={searchParams}>
        <Practice />
      </PracticeGate>
    </>
  );
}
