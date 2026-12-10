"use client";

import Script from "next/script";
import { useEffect } from "react";
import { GA_MEASUREMENT_ID, trackEvent } from "@/lib/analytics";

export default function GoogleAnalytics() {
  useEffect(() => {
    function trackContactClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;

      const href = link.href;
      const region = link.closest<HTMLElement>("[data-placement],footer,header,nav,section,aside");
      const label = region?.querySelector("h1,h2,h3")?.textContent?.trim();
      const location = link.dataset.analyticsLocation || region?.dataset.placement ||
        region?.id || label || region?.tagName || "content";
      const tour = window.location.pathname.match(/^\/tours\/([a-z0-9-]+)\/?$/);
      const path = window.location.pathname;
      const service = path.startsWith("/tours/") ? "tour" :
        /^\/(van-laos|car-with-driver)(\/|$)/.test(path) ? "car_rental" :
        path.startsWith("/articles/") ? "article" :
        path.startsWith("/services/") ? path.split("/")[2] || "services" :
        path === "/" ? "home" : "other";
      const details = {
        service_type: link.dataset.serviceType || service,
        source_section: link.closest("[data-placement]")?.getAttribute("data-placement") || location.slice(0,100),
        ...(tour ? { service_type: "tour", tour_slug: tour[1], tour_program: document.querySelector("[data-active-program]")?.getAttribute("data-active-program") || "overview" } : {}),
        page_path: window.location.pathname,
        link_location: location.slice(0,100),
        button_label: href.startsWith("tel:") ? "โทร" : link.innerText.trim().slice(0,80),
      };

      const destination = link.origin === window.location.origin && link.pathname.match(/^\/tours\/([a-z0-9-]+)\/?$/);
      if (link.getAttribute("href") === "#private-trips" && service === "car_rental") {
        trackEvent("rental_tour_view", details);
      } else if (link.origin === window.location.origin && link.pathname === "/tours/" && service === "car_rental") {
        trackEvent("rental_tour_compare", details);
      } else if (destination) {
        trackEvent("tour_select", { ...details, service_type: "tour", tour_slug: destination[1] });
      } else if (href.startsWith("tel:")) {
        trackEvent("phone_click", { ...details, contact_person: link.dataset.contact || "other" });
      } else if (["lin.ee", "line.me", "liff.line.me"].includes(link.hostname) || link.protocol === "line:") {
        trackEvent("line_click", details);
      }
    }

    document.addEventListener("click", trackContactClick);
    return () => document.removeEventListener("click", trackContactClick);
  }, []);

  if (process.env.NODE_ENV === "development") return null;
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
      </Script>
    </>
  );
}

