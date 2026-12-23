import { StudyBreadcrumbs } from "@/components/StructuredData";

export default function ModeLayout({ children }: LayoutProps<"/study/federal-law">) {
  return (
    <>
      <StudyBreadcrumbs mode="federal-law" />
      {children}
    </>
  );
}
