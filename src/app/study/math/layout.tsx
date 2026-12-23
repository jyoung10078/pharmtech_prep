import { StudyBreadcrumbs } from "@/components/StructuredData";

export default function ModeLayout({ children }: LayoutProps<"/study/math">) {
  return (
    <>
      <StudyBreadcrumbs mode="math" />
      {children}
    </>
  );
}
