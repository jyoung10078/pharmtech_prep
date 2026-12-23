import { pageMetadata } from "@/lib/site";
import PracticeGate, { type Query } from "@/components/ModePracticeGate";
import Practice from "./Practice";

export const metadata = pageMetadata(
  "/study/sig",
  "Pharmacy SIG Codes and Prescription Practice",
  "Decode prescription directions and spot errors in translations of common pharmacy SIG abbreviations.",
);

export default function Page({ searchParams }: Query) {
  return (
    <PracticeGate mode="sig" searchParams={searchParams}>
      <Practice />
    </PracticeGate>
  );
}
