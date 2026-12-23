import { pageMetadata } from "@/lib/site";
import PracticeGate, { type Query } from "@/components/ModePracticeGate";
import Practice from "./Practice";

export const metadata = pageMetadata(
  "/study/math",
  "Pharmacy Math Practice with Worked Solutions",
  "Generate pharmacy calculation problems, check your answers and follow worked solutions for days supply, conversions and IV flow rates.",
);

export default function Page({ searchParams }: Query) {
  return (
    <PracticeGate mode="math" searchParams={searchParams}>
      <Practice />
    </PracticeGate>
  );
}
