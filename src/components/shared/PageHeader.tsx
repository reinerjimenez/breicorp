import type { ReactNode } from "react";
import { Breadcrumbs } from "./Breadcrumbs";
import { siteMetadata } from "@/config/company";

interface PageHeaderProps {
  badge?: string;
  title: string;
  description: string;
  breadcrumbs: Array<{ label: string; href?: string }>;
  path?: string;
  actions?: ReactNode;
  visual?: ReactNode;
}

export function PageHeader({ badge, title, description, breadcrumbs, path, actions, visual }: PageHeaderProps) {
  const breadcrumbSchema = path ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: siteMetadata.siteUrl },
      ...breadcrumbs.map((item, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: item.label,
        item: new URL(item.href ?? path, siteMetadata.siteUrl).toString(),
      })),
    ],
  } : null;

  const heading = (
    <div className={visual ? "min-w-0 max-w-3xl space-y-4" : "mt-4 max-w-3xl space-y-3"}>
      {badge && <div className={`inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900 px-3 py-1 text-xs font-semibold ${visual ? "text-orange-400" : "text-orange-500"}`}><span>{badge}</span></div>}
      <h1 className={visual ? "text-balance text-4xl font-black leading-none tracking-[-0.045em] text-white sm:text-5xl xl:text-6xl" : "text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"}>{title}</h1>
      <p className="pt-1 text-base font-normal leading-relaxed text-neutral-300 sm:text-lg">{description}</p>
      {actions ? <div className="flex flex-col gap-3 pt-4 sm:flex-row">{actions}</div> : null}
    </div>
  );

  return (
    <div className="relative overflow-hidden border-b border-neutral-900 bg-black pb-16 pt-10 text-white">
      {breadcrumbSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />}
      <div className="pointer-events-none absolute right-1/4 top-0 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} />
        {visual ? (
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
            {heading}
            {visual}
          </div>
        ) : heading}
      </div>
    </div>
  );
}
