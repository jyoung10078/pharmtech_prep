import { StudyBreadcrumbs } from "@/components/StructuredData";
import { pageMetadata } from "@/lib/site";
import PracticeGate, { type Query } from "@/components/PracticeGate";
import Practice from "./Practice";

export const metadata = pageMetadata(
  "/study/sig",
  "Pharmacy SIG Codes and Prescription Practice",
  "Decode prescription directions and spot errors in translations of common pharmacy SIG abbreviations.",
);

export default function Page({ searchParams }: Query) {
  return (
    <>
      <StudyBreadcrumbs mode="sig" />
      <PracticeGate mode="sig" searchParams={searchParams}>
        <Practice />
      </PracticeGate>
    </>
  );
}
