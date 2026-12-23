import { publicPath } from "@/lib/public-paths";
import Link from "next/link";
import { brand, siteOrigin } from "@/lib/site";
import { serializeJsonLd } from "@/lib/json-ld";

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: serializeJsonLd({ "@context": "https://schema.org", ...data }),
      }}
    />
  );
}

export function WebsiteSchema() {
  return <JsonLd data={{
    "@type": "WebSite",
    "@id": siteOrigin + "/#website",
    url: siteOrigin + "/",
    name: brand,
  }} />;
}

const labels = {
  math: "Pharmacy math",
  pharmacology: "Pharmacology",
  sig: "SIG code decoder",
  "federal-law": "Federal law",
  "case-vignette": "Case vignettes",
};

export function StudyBreadcrumbs({ mode }: { mode?: keyof typeof labels }) {
  const links = [
    { path: publicPath("/"), name: "Home" },
    { path: publicPath("/study"), name: "Study library" },
  ];
  if (mode) links.push({ path: publicPath("/study/" + mode), name: labels[mode] });

  return (
    <nav className="shell py-3 text-sm" aria-label="Breadcrumb">
      <ol className="flex flex-wrap gap-2">
        {links.map(({ path, name }, index) => (
          <li key={path}>
            {index > 0 && <span aria-hidden="true" className="mr-2">/</span>}
            <Link className="underline underline-offset-4" href={path}
              aria-current={index === links.length - 1 ? "page" : undefined}>
              {name}
            </Link>
          </li>
        ))}
      </ol>
      <JsonLd data={{
        "@type": "BreadcrumbList",
        itemListElement: links.map(({ path, name }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
          item: siteOrigin + path,
        })),
      }} />
    </nav>
  );
}
