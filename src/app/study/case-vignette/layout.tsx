import { StudyBreadcrumbs } from "@/components/StructuredData";

export default function ModeLayout({ children }: LayoutProps<"/study/case-vignette">) {
  return (
    <>
      <StudyBreadcrumbs mode="case-vignette" />
      {children}
    </>
  );
}
