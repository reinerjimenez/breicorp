"use client";

import Script from "next/script";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { projectContact } from "@/config/projectContact";

declare global { interface Window { gtag?: (...args: unknown[]) => void; } }

const eventNames = [
  "demo_cta_click", "demo_form_start", "demo_form_submit", "demo_open",
  "whatsapp_click", "pricing_view", "contact_click", "generate_lead",
] as const;

type EventName = (typeof eventNames)[number];
const allowedEvents = new Set<string>(eventNames);

export function trackEvent(name: EventName, service?: unknown) {
  const projectEvent = service === projectContact.analytics
    && (name === "contact_click" || name === "whatsapp_click" || name === "generate_lead");
  if (projectEvent) window.gtag?.("event", name, { service: projectContact.analytics });
  else if (name !== "generate_lead") window.gtag?.("event", name);
}

export function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const pathname = usePathname();

  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<{ name?: EventName; service?: unknown }>).detail;
      if (detail?.name && allowedEvents.has(detail.name)) trackEvent(detail.name, detail.service);
    };
    const clickHandler = (event: MouseEvent) => {
      const target = event.target instanceof Element
        ? event.target.closest<HTMLElement>("[data-analytics-event]")
        : null;
      const name = target?.dataset.analyticsEvent;
      if (name && name !== "generate_lead" && allowedEvents.has(name)) {
        trackEvent(name as EventName, target?.dataset.analyticsService);
      }
    };
    window.addEventListener("breicorp:analytics", handler);
    document.addEventListener("click", clickHandler);
    return () => {
      window.removeEventListener("breicorp:analytics", handler);
      document.removeEventListener("click", clickHandler);
    };
  }, []);

  useEffect(() => {
    if (pathname === "/precios") trackEvent("pricing_view");
  }, [pathname]);

  if (!gaId) return null;
  return <><Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" /><Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)};window.gtag=gtag;gtag('js',new Date());gtag('config','${gaId}', {send_page_view:true});`}</Script></>;
}
