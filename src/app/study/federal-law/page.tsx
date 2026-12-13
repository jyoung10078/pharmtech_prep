import PracticeGate, { type Query } from "@/components/PracticeGate";
import Practice from "./Practice";

export default function Page({ searchParams }: Query) {
  return (
    <PracticeGate mode="federal-law" searchParams={searchParams}>
      <Practice />
    </PracticeGate>
  );
}
