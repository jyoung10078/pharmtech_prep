import StudyIntroduction from "@/components/StudyIntroduction";
import PracticeGate, { type Query } from "@/components/PracticeGate";
import Practice from "./Practice";

export default function Page({ searchParams }: Query) {
  return (
    <>
      <StudyIntroduction mode="pharmacology" />
      <div id="practice" tabIndex={-1}>
        <PracticeGate mode="pharmacology" searchParams={searchParams}>
          <Practice />
        </PracticeGate>
      </div>
    </>
  );
}
