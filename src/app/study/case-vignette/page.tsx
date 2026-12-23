import { pageMetadata } from "@/lib/site";
import PracticeGate, { type Query } from "@/components/ModePracticeGate";
import Practice from "./Practice";

export const metadata = pageMetadata(
  "/study/case-vignette",
  "Pharmacy Technician Patient Safety Cases",
  "Read pharmacy case vignettes, choose a response and review the reasoning behind patient safety decisions.",
);

export default function Page({ searchParams }: Query) {
  return (
    <PracticeGate mode="case-vignette" searchParams={searchParams}>
      <Practice />
    </PracticeGate>
  );
}
