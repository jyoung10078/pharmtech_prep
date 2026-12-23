import { StudyBreadcrumbs } from "@/components/StructuredData";

export default function ModeLayout({ children }: LayoutProps<"/study/pharmacology">) {
  return (
    <>
      <StudyBreadcrumbs mode="pharmacology" />
      {children}
    </>
  );
}
