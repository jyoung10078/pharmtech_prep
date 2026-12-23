import type { ComponentProps } from "react";
import PracticeGate from "./PracticeGate";
import StudyIntroduction from "./StudyIntroduction";

export type { Query } from "./PracticeGate";

// Only the five mode landing pages need a shared example. Individual lessons
// render their own introduction and use PracticeGate directly.
export default function ModePracticeGate(props: ComponentProps<typeof PracticeGate>) {
  return (
    <>
      <StudyIntroduction mode={props.mode} />
      <div id="practice" tabIndex={-1}>
        <PracticeGate {...props} />
      </div>
    </>
  );
}
