import PracticeGate, { type Query } from "@/components/PracticeGate";
import Practice from "./Practice";

export default function Page({ searchParams }: Query) {
  return (
    <PracticeGate mode="case-vignette" searchParams={searchParams}>
      <Practice />
    </PracticeGate>
  );
}
