import StudyIntroduction from "@/components/StudyIntroduction";
import PracticeGate, { type Query } from "@/components/PracticeGate";
import Practice from "./Practice";

export default function Page({ searchParams }: Query) {
  return (
    <>
      <StudyIntroduction mode="federal-law" />
      <div id="practice" tabIndex={-1}>
        <PracticeGate mode="federal-law" searchParams={searchParams}>
          <Practice />
        </PracticeGate>
      </div>
    </>
  );
}
