import { serviceLine } from "@/data/booking";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BookingActions from "@/components/BookingActions";
import { PICKUP_GUIDES, getPickupPhotos } from "@/data/pickup-guides";
import { SITE } from "@/data/site";
import { LOCAL_VAN_TERMS } from "@/data/city-services";
import { type Transfer, transferRows } from "@/data/transfers";

export function transferMetadata(t: Transfer): Metadata {
  const image = getPickupPhotos(PICKUP_GUIDES.find(g => g.slug === t.guide)!)[0];
  const title = `${t.title} พร้อมคนขับ ราคาและการจอง | HUGLAO`;
  return { title: { absolute: title }, description: t.intro, alternates: { canonical: t.path }, openGraph: { title, description: t.intro, url: t.path, type: "website", images: [{ url: image.src, alt: image.alt }] }, twitter: { card: "summary_large_image", title, description: t.intro, images: [image.src] } };
}

export default function TransferServicePage({ transfer: t }: { transfer: Transfer }) {
  const guide = PICKUP_GUIDES.find(g => g.slug === t.guide)!;
  const photo = getPickupPhotos(guide)[0];
  const rows = transferRows(t);
  const faqs = [
    { q: "เริ่มขอราคาต้องแจ้งอะไรบ้าง?", a: "แจ้งเพียงวันเดินทาง ประเภทรถ จำนวนผู้โดยสาร และเบอร์โทรผ่าน LINE OA ทีมจะสอบถามรายละเอียดนัดรับที่จำเป็นในขั้นตอนถัดไป" },
    { q: "ราคาเป็นต่อคนหรือต่อคัน?", a: "ราคาตารางเป็นบาทต่อคัน สำหรับรับ–ส่งเที่ยวเดียวตามเส้นทางที่ระบุ ต้องตรวจรถที่ว่างและยืนยันจุดรับ–ส่งก่อนจอง" },
    { q: "เพิ่มจุดแวะเที่ยวได้ไหม?", a: "ได้ โดยให้ทีมตรวจเวลา เส้นทาง และราคาใหม่ก่อนยืนยัน จุดแวะท่องเที่ยวไม่รวมในบริการรับ–ส่งเที่ยวเดียวโดยอัตโนมัติ" },
  ];
  const schemas = [
    { "@context": "https://schema.org", "@type": "Service", name: t.title, description: t.intro, url: `${SITE.website}${t.path}`, provider: { "@id": `${SITE.website}/#organization` }, areaServed: guide.name },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "หน้าแรก", item: SITE.website }, { "@type": "ListItem", position: 2, name: t.title, item: `${SITE.website}${t.path}` }] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  return <main>{schemas.map((s,i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s).replace(/</g, "\\u003c") }} />)}
    <section className="bg-[#071d13] pb-8 pt-28 text-white sm:pt-32"><div className="hl-shell"><nav className="text-sm text-[#d5ddd7]" aria-label="เส้นทางหน้าเว็บ"><Link href="/">หน้าแรก</Link> / <Link href={`/${t.city}/`}>บริการตามเมือง</Link> / {t.title}</nav><p className="mt-6 text-sm font-semibold text-[#efd276]">รถส่วนตัวพร้อมคนขับ · รับ–ส่งเที่ยวเดียว</p><h1 className="mt-3 font-serif-th text-3xl font-bold leading-tight sm:text-5xl">{t.title}</h1><BookingActions lineUrl={serviceLine(t.path)} dark /><p className="max-w-3xl leading-8 text-[#d5ddd7]">{t.intro}</p></div></section>
    <section className="city-section bg-[#f7f3e9]"><div className="hl-shell grid gap-6 lg:grid-cols-2"><figure><Image src={photo.src} alt={photo.alt} width={1280} height={800} sizes="(max-width: 1024px) 92vw, 45vw" className="aspect-[16/10] w-full rounded-2xl object-cover" /><figcaption className="mt-2 text-xs leading-6 text-[#59645d]">{photo.caption}</figcaption></figure><div><h2 className="city-heading">จุดรับและขอบเขตบริการ</h2><p className="mt-4 leading-8">{t.note}</p>{t.city !== "vientiane" && <p className="mt-4 leading-8">{LOCAL_VAN_TERMS.vehicle} {LOCAL_VAN_TERMS.luggage}</p>}<Link href={`/articles/${guide.slug}/`} className="mt-4 inline-flex min-h-11 items-center font-semibold text-[#86611a] underline">ดูแผนที่และวิธีนัดรับที่{guide.name} →</Link></div></div></section>
    <section id="pricing" className="city-section scroll-mt-24 bg-white"><div className="hl-shell"><h2 className="city-heading">ราคา{t.title}</h2><p className="mt-3 text-sm leading-7">บาทต่อคัน · รับ–ส่งเที่ยวเดียว · ยืนยันยอดตามจุดรับ–ส่งและรถที่ว่างก่อนจอง</p><div className="mt-5 overflow-x-auto rounded-2xl border border-[#ddd4c1]"><table className="w-full text-left text-sm"><caption className="sr-only">ราคา{t.title} บาทต่อคัน</caption><thead className="bg-[#0a2d20] text-white"><tr><th scope="col" className="p-4">เส้นทาง</th>{t.city === "vientiane" && <th scope="col" className="p-4 text-right">เก๋ง/SUV</th>}<th scope="col" className="p-4 text-right">รถตู้</th></tr></thead><tbody>{rows.map(r => <tr key={r.name} className="border-t border-[#ddd4c1]"><th scope="row" className="p-4 font-semibold">{r.name}<span className="mt-1 block font-normal text-[#59645d]">{r.duration}</span></th>{t.city === "vientiane" && <td className="p-4 text-right font-bold text-[#86611a]">{r.suv}</td>}<td className="whitespace-nowrap p-4 text-right font-bold text-[#86611a]">{r.van}</td></tr>)}</tbody></table></div><BookingActions lineUrl={serviceLine(t.path)} /><p className="text-sm leading-7 text-[#59645d]">ค่าเข้าสถานที่ กิจกรรม อาหารและที่พักของลูกค้าแยกจากค่ารถ การเพิ่มจุดแวะหรือเปลี่ยนเส้นทางต้องตรวจราคาใหม่ก่อนยืนยัน <Link href="/terms/" className="underline">อ่านเงื่อนไขบริการ</Link></p></div></section>
    <section className="city-section bg-[#f7f3e9]"><div className="hl-shell max-w-4xl"><h2 className="city-heading">จองรถรับ–ส่งอย่างไร</h2><ol className="mt-5 list-inside list-decimal space-y-3 leading-8"><li>ส่งวันเดินทาง ประเภทรถ จำนวนผู้โดยสาร และเบอร์โทรผ่าน LINE OA</li><li>ทีมตรวจรถและราคา แล้วประสานเวลา จุดรับ–ส่ง และข้อมูลการเดินทางที่จำเป็น</li><li>ยืนยันยอดและเงื่อนไขก่อนจอง พร้อมรับรายละเอียดนัดพบคนขับ</li></ol><h2 className="city-heading mt-8">คำถามก่อนจอง</h2><div className="mt-4 divide-y divide-[#ddd4c1]">{faqs.map(f => <details key={f.q} className="py-4"><summary className="cursor-pointer font-semibold">{f.q}</summary><p className="mt-3 leading-8 text-[#59645d]">{f.a}</p></details>)}</div><BookingActions lineUrl={serviceLine(t.path)} />{t.key==="lp-airport"&&<p className="my-4"><Link className="underline" href="/services/laos-domestic-flights/">วางแผนเที่ยวบินภายในลาวและรถรับส่งสนามบิน</Link></p>}<Link href={`/${t.city}/#pricing`} className="inline-flex min-h-11 items-center font-semibold text-[#86611a] underline">ดูบริการและราคาอื่นในเมือง →</Link></div></section>
    {t.city === "luang-prabang" && <section className="city-section bg-white"><div className="hl-shell max-w-4xl"><h2 className="city-heading">เดินทางต่อในหลวงพระบาง</h2><p className="mt-3">{t.key === "lp-airport" ? <>หากขากลับเดินทางด้วยรถไฟ ดู <Link className="underline" href="/luang-prabang/train-station-transfer/">รถรับส่งสถานีรถไฟหลวงพระบาง</Link> และนัดเวลาออกจากโรงแรมตามรอบรถไฟ</> : <>หากเดินทางต่อด้วยเครื่องบิน ดู <Link className="underline" href="/luang-prabang/airport-transfer/">รถรับส่งสนามบินหลวงพระบาง</Link> หากต้องการต่อรถจากสถานีไปสนามบินโดยตรง กรุณาแจ้งทั้งรอบรถไฟและเที่ยวบินเพื่อเช็กเวลาและราคาแยก</>}</p><p className="mt-3">มีเวลาแวะเที่ยวหลายจุดก่อนเข้าโรงแรม? <Link className="underline" href="/luang-prabang/">เปรียบเทียบราคาเหมารถเที่ยวหลวงพระบางพร้อมคนขับ</Link></p></div></section>}
  </main>;
}
