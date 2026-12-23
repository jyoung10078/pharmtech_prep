import { StudyBreadcrumbs } from "@/components/StructuredData";

export default function ModeLayout({ children }: LayoutProps<"/study/sig">) {
  return (
    <>
      <StudyBreadcrumbs mode="sig" />
      {children}
    </>
  );
}
