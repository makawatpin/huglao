import TravelDecision from "@/components/TravelDecision"
import RelatedTours from "@/components/RelatedTours";
import MuangFeuangGallery from "@/components/MuangFeuangGallery";
import Image from "next/image";
import Link from "next/link";
import { getMedia } from "@/data/media";
import { journeys, readings } from "@/data/route-reading";

function ReadingSections({ sections }: { sections: ReadonlyArray<readonly [string, string]> }) {
  return sections.map(([title, body]) => <section key={title} className="mt-7 max-w-3xl">
    <h3 className="font-serif-th text-xl font-bold text-[#0a2d20]">{title}</h3>
    <p className="mt-2 leading-8">{body}</p>
  </section>);
}

export function JourneyReading({ slug }: { slug: string }) {
  const guide = journeys[slug];
  if (!guide) return null;
  return <section className="bg-[#fffaf0] py-12"><div className="hl-shell">
    <h2 className="city-heading">{guide.heading}</h2>
    <div className="mt-4 grid items-start gap-6 md:grid-cols-[3fr_2fr]"><div><ReadingSections sections={guide.stages} /></div>
      {guide.photo && <figure><Image src={`/images/fairy-valley/${guide.photo}.webp`} width={guide.photo === "hillside" ? 591 : 787} height={1050} sizes="(max-width: 768px) 92vw, 400px" className="w-full max-w-sm rounded-xl" alt={guide.caption ?? ""}/><figcaption className="mt-2 text-sm">{guide.caption} · ภาพ HUGLAO</figcaption></figure>}
    </div>
    {(slug === "muang-feuang-vang-vieng" || slug === "nam-ngum-muang-feuang-vang-vieng") && <><MuangFeuangGallery />{slug!=="muang-feuang-vang-vieng"&&<RelatedTours city="river" />}</>}
    <ul className="mt-6 space-y-2">{guide.links.map(link => <li key={link.href}><Link href={link.href} className="font-semibold underline">{link.name}</Link></li>)}</ul>
  </div></section>;
}

export function PlaceReading({ slug }: { slug: keyof typeof readings }) {
  const guide = readings[slug];
  const photo = getMedia(guide.media);
  return <article className="hl-shell max-w-4xl py-12"><Link href="/articles/">← บทความเที่ยวลาว</Link>
    <h1 className="city-heading mt-6">{guide.title}</h1><p className="my-5 text-lg leading-8">{guide.intro}</p>
    <figure><Image src={photo.src} alt={photo.alt} width={960} height={540} className="h-auto w-full rounded-xl"/><figcaption className="mt-2 text-sm">{photo.alt} · <a href={photo.sourceUrl}>{photo.author}</a> · <a href={photo.licenseUrl}>{photo.license}</a> · {photo.changes}</figcaption></figure>
    {slug==="muang-feuang-day-or-overnight"&&<TravelDecision kind="stay"/>}
    <div className="mt-8"><h2 className="font-serif-th text-2xl font-bold">วางแผนจุดแวะและเวลารถ</h2><ReadingSections sections={guide.sections}/></div>
    {slug === "muang-feuang-day-or-overnight" && <MuangFeuangGallery />}
    <p className="my-6">แหล่งข้อมูล · <a className="underline" href={guide.source.href}>{guide.source.name}</a></p>
    <Link className="hl-button-primary" href={`/routes/${guide.route}/`}>{guide.anchor} ดูราคาและจุดรับ →</Link>
  </article>;
}
