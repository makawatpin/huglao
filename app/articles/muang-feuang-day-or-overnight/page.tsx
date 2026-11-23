import { PlaceReading } from "@/components/RouteReading";
import { readings } from "@/data/route-reading";
const slug = "muang-feuang-day-or-overnight";
const guide = readings[slug];
export const metadata = { title: guide.title, description: guide.intro, alternates: { canonical: `/articles/${slug}/` } };
export default function Page() { return <PlaceReading slug={slug}/>; }
