import { PlaceReading } from "@/components/RouteReading";
import { readings } from "@/data/route-reading";
const slug = "ban-tha-heua-nam-ngum";
const guide = readings[slug];
export const metadata = { title: guide.title, description: guide.intro, alternates: { canonical: `/articles/${slug}/` } };
export default function Page() { return <PlaceReading slug={slug}/>; }
