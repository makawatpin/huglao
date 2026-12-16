import {trips} from "@/data/tours";
import { TRANSFERS } from "@/data/transfers";
import { PICKUP_GUIDES } from "@/data/pickup-guides";
import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/contentful";
import { LOCAL_ARTICLES } from "@/data/articles";
import { ROUTE_GROUPS, SERVICE_GROUPS, SITE, VEHICLE_GROUPS } from "@/data/site";

export const dynamic = "force-static";

const STATIC_PATHS = [
  "/articles/rail-trip-transfer-checklist",
  "/articles/suv-van-two-day-cost",
  "/articles/vang-vieng-five-hour-plan",
  "/tours", ...trips.map(t=>"/tours/"+t.slug),
"/services/train-ticket/vientiane-vang-vieng",
"/services/train-ticket/vientiane-luang-prabang",
"/services/train-ticket/vang-vieng-luang-prabang",
"/articles/rail-ticket-steps",
"/articles/rail-seat-classes",
"/articles/rail-train-types",
"/articles/rail-booking-window",
"/articles/rail-luggage",
  "/articles/ban-tha-heua-nam-ngum",
  "/articles/muang-feuang-day-or-overnight",
  "/articles/blue-lagoon-3-vang-vieng",
  "/articles/wat-sisaket-vientiane",
  "/articles/nem-nuong-sihom-vientiane",
  "/articles/pho-soumuntha-vientiane",
  "/articles/lao-art-museum-vientiane",
  "",
  "/vientiane",
  "/vang-vieng",
  "/luang-prabang",
  "/car-with-driver",
  "/services",
  "/travel-with-us",
  "/van-laos",
  "/articles",
  "/articles/vang-vieng-or-muang-feuang",
  "/articles/laos-private-trip-budget",
  "/articles/farsai-mookata-vientiane",
  "/articles/patuxai-vientiane",
  // The Contentful article now supplies the existing Pha That Luang URL.
  "/articles/pho-zap-vientiane",
  "/articles/the-mini-cafe-vang-vieng",
  "/articles/bannam-cafe-vang-vieng",
  "/articles/tham-chang-cave-vang-vieng",
  "/articles/review-one-day-trip-vientiane-2500",
  "/articles/border-pass-vs-passport-laos",
  "/articles/nam-pien-yorla-pa",
  "/articles/wat-si-muang-vientiane",
  "/about",
  "/faq",
  "/terms",
  "/privacy",
  "/image-credits",
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getAllArticles();
  const url = (path: string) => `${SITE.website}${path || ""}/`;

  const entries: MetadataRoute.Sitemap = [
    ...TRANSFERS.map(t => ({ url: `${SITE.website}${t.path}` })),
    ...PICKUP_GUIDES.map(p => ({ url: url(`/articles/${p.slug}`) })),
    ...STATIC_PATHS.map((path) => ({
      url: url(path),
    })),
    // Exclude the van alias.
    ...VEHICLE_GROUPS.filter((vehicle) => vehicle.slug !== "van").map((vehicle) => ({
      url: url(`/car-with-driver/${vehicle.slug}`),
    })),
    ...ROUTE_GROUPS.map((route) => ({
      url: url(`/routes/${route.slug}`),
    })),
    // The parking page retains its noindex review status; border-pass is searchable.
    ...SERVICE_GROUPS.filter((service) => service.slug !== "xl-parking").map((service) => ({
      url: url(`/services/${service.slug}`),
    })),
    ...articles.filter((article) => !LOCAL_ARTICLES.some((local) => local.slug === article.slug)).map((article) => ({
      url: url(`/articles/${article.slug}`),
      // Publication date alone does not establish the last significant update.
    })),
  ];
  return Array.from(new Map(entries.map(entry => [entry.url, entry])).values());
}
