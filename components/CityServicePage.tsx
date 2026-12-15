import { serviceLine } from "@/data/booking";
import VientianeTourLink from "@/components/VientianeTourLink";
import TravelDecision from "@/components/TravelDecision"

import { getPriceRow, formatPrice } from "@/data/pricing";
import { CITY_PRICES as localRates } from "@/data/city-services";
import BookingActions from "@/components/BookingActions";
import { TRANSFERS } from "@/data/transfers";
import { VangViengJourneyHero, VangViengJourneyPlaces, VangViengJourneySources } from "@/components/VangViengJourneyPhotos";
import { LANDMARKS } from "@/data/vientiane-landmarks";
import { PickupGuideCards } from "./PickupGuideArticle";
import VientianePickupPoints from "@/components/VientianePickupPoints";
import CityPriceTables from "@/components/CityPriceTables";


import VientianeVehicleCards from "@/components/VientianeVehicleCards";
import VanAlbum from "@/components/VanAlbum";
import VientianeVehicleOptions from "@/components/VientianeVehicleOptions";
import Image from "next/image";
import Link from "next/link";
import CityServiceLinks from "@/components/CityServiceLinks";
import { CITY_SERVICES, CITY_PRICES, LOCAL_VAN_TERMS, priceLabel, type CitySlug } from "@/data/city-services";
import { CURRENT_PRICE_ROWS, PRICE_INCLUDES, PRICE_TERMS, getAggregateOfferSchema } from "@/data/pricing";
import { SITE } from "@/data/site";
import { getMedia } from "@/data/media";

export default function CityServicePage({ slug }: { slug: CitySlug }) {
  const city = CITY_SERVICES[slug];
  const local = slug !== "vientiane";
  const includes = local ? LOCAL_VAN_TERMS.includes : `รถ และ${PRICE_INCLUDES}`;
  const overtime = local ? `${LOCAL_VAN_TERMS.overtime} บาท/ชั่วโมง` : PRICE_TERMS.find(t => t.title === "เกินเวลาบริการ")!.detail;
  const destination = slug === "vientiane" ? getMedia("vientianePatuxai") : slug === "vang-vieng" ? getMedia("vangViengRiver") : null;
  const faqs = [
    { q: "ควรเลือกรถเที่ยวเดียวหรือเหมารายวัน?", a: slug==="vang-vieng"?"ถ้าเดินทางจากสถานีรถไฟไปโรงแรมอย่างเดียว ให้ดูราคาเที่ยวเดียว หากจะแวะถ้ำจัง บลูลากูน และคาเฟ่ ให้แจ้งเวลารถไฟถึงและจุดที่อยากแวะเพื่อเทียบราคาครึ่งวันกับเต็มวัน":slug==="vientiane"?"ถ้าต้องการเดินทางจากด่านไปสถานีรถไฟ ให้ดูราคารับส่งเที่ยวเดียว หากจะแวะประตูชัยและพระธาตุหลวงด้วย ให้แจ้งเวลารถไฟออกเพื่อวางแผนเหมารายวันและเผื่อเวลาเข้าสถานี":"จากสนามบินหรือสถานีรถไฟไปโรงแรม ให้ดูราคาเที่ยวเดียว หากต้องการเที่ยวต่อ ให้เทียบราคาเหมาในเมืองกับเส้นทางที่รวมตาดกวางสี" },
    ...(!local ? [{ q: "เหมารถเที่ยวเวียงจันทน์มีรถประเภทไหนให้เลือก?", a: "มีรถตู้สำหรับครอบครัวและกลุ่มเพื่อน รถเก๋ง/SUV สำหรับกลุ่มเล็ก และมินิบัส/รถบัสสำหรับคณะใหญ่ เลือกตามจำนวนคน สัมภาระ และเส้นทาง รถตู้และเก๋ง/SUV มีตารางราคา ส่วนมินิบัส/รถบัสตรวจรถและราคาตามแผนก่อนยืนยัน" }] : []),
    { q: "เลือกแผนเที่ยวเองได้ไหม?", a: "ได้ เป็นรถส่วนตัวพร้อมคนขับ ลูกค้าเลือกจุดแวะและเส้นทางตามเวลา โดยกำหนดรายละเอียดก่อนจอง ไม่ใช่กรุ๊ปทัวร์และไม่มีบริการขับเอง" },
    { q: "รองรับกี่คนและกระเป๋าได้เท่าไร?", a: local ? `${LOCAL_VAN_TERMS.vehicle} ${LOCAL_VAN_TERMS.luggage}` : "จำนวนที่นั่งและพื้นที่สัมภาระต่างกันตามรถ กรุณาแจ้งจำนวนคนและจำนวน/ขนาดกระเป๋าให้ทีมตรวจรถที่เหมาะสมก่อนจอง" },
    { q: "ราคาเหมารถรวมอะไร และมีค่าใช้จ่ายใดแยก?", a: `ราคาเหมารวม${includes} ไม่รวม${LOCAL_VAN_TERMS.excludes} เกินเวลาที่ตกลง ${overtime}` },
    { q: "รับ–ส่งสถานีรถไฟหรือสนามบินคิดเพิ่มไหม?", a: slug === "vang-vieng" ? "เหมาเต็มวันรวมรับ–ส่งสถานีรถไฟภายในวันและเวลาบริการ ไม่คิดซ้ำ รับ–ส่งเที่ยวเดียวใช้ราคาตารางรับ–ส่ง" : slug === "luang-prabang" ? `เหมาเต็มวันรวมรับ–ส่งสนามบินหรือสถานีรถไฟภายในวันและเวลาบริการ ไม่คิดซ้ำ รับ–ส่งสถานีเที่ยวเดียว ${priceLabel(CITY_PRICES[slug].find(p => p.id === "lp-station")!)} บาทต่อคัน ยืนยันยอดตามจุดรับ–ส่งก่อนจอง` : "เลือกบริการรับ–ส่งเที่ยวเดียวหรือเหมารายวันตามตารางราคากลาง แจ้งจุดรับ เวลา และแผนเที่ยวเพื่อยืนยันรายการก่อนจอง" },
    { q: "ขอหลายวันหรือเปลี่ยนเส้นทางได้ไหม?", a: "หลายวันให้ขอราคาตามแผน หากเปลี่ยนจุดแวะหรือเส้นทาง ต้องตรวจเวลาและราคาใหม่ก่อนยืนยัน" },
    { q: "รถในภาพคือคันที่จองหรือไม่?", a: "เป็นภาพตัวอย่างรถในทีม ยืนยันรถคันจริง รุ่นรถ ผังเบาะ และพื้นที่สัมภาระก่อนจอง" },
    { q: "จองและติดต่ออย่างไร?", a: `เริ่มต้นแจ้งเพียงวันเดินทาง ประเภทรถ จำนวนผู้โดยสาร และเบอร์โทรผ่าน LINE OA หรือโทร ${SITE.phoneDisplay} ยืนยันเงื่อนไขตามข้อกำหนดกลางและใบเสนอราคา` },
  ];
  const url = `${SITE.website}/${slug}/`;
  const schemas = [
    { "@context": "https://schema.org", "@type": "Service", name: local ? city.heading : "เหมารถเที่ยวเวียงจันทน์ พร้อมคนขับ", description: city.description, url, serviceType: "รถส่วนตัวพร้อมคนขับ", areaServed: { "@type": "City", name: city.name }, provider: { "@id": `${SITE.website}/#organization` }, ...(!local ? { offers: getAggregateOfferSchema(CURRENT_PRICE_ROWS) } : {}) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "หน้าแรก", item: `${SITE.website}/` }, { "@type": "ListItem", position: 2, name: city.heading, item: url }] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  return <main className="city-service-page">
    {schemas.map((schema, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />)}
    <section className="relative overflow-hidden bg-[#071d13] pb-16 pt-32 text-white sm:pt-36"><div className="hl-shell"><nav aria-label="เส้นทางหน้าเว็บ" className="mb-8 text-sm text-[#d5ddd7]"><Link href="/">หน้าแรก</Link> / <span aria-current="page">{city.name}</span></nav><div className="max-w-5xl"><div><p className="text-sm font-semibold text-[#efd276]">รถส่วนตัว · เลือกแผนเที่ยวเอง · เริ่มรับใน{city.name}</p><h1 className="mt-5 font-serif-th text-[clamp(2.3rem,5vw,4.7rem)] font-bold leading-tight">{city.heading}</h1><p className="mt-5 text-xl font-bold text-[#efd276]">รถตู้เที่ยวในเมืองเต็มวัน {formatPrice(slug==="vientiane" ? getPriceRow("vientiane-city-1d").prices.standardVan : localRates[slug].find(row=>row.id==="vv-day" || row.id==="lp-city")!.min)} ต่อคัน</p><p className="mt-2">{slug==="vientiane"?"เลือกเที่ยวประตูชัย พระธาตุหลวง และวัดสีเมือง หรือขอจัดทริปหลายวัน":slug==="vang-vieng"?"เลือกแวะบลูลากูน ถ้ำจัง และคาเฟ่ตามเวลาของกลุ่ม":"เที่ยวเมืองเก่า หรือเลือกทริปรวมตาดกวางสี 2,500 บาทต่อคัน"}</p><BookingActions lineUrl={serviceLine("/"+slug+"/")} dark /><p className="mt-6 text-lg leading-9 text-[#d5ddd7]">{city.intro}</p></div></div></div></section>
    {slug === "vang-vieng" && <section className="bg-[#071d13] pb-6"><div className="hl-shell"><VangViengJourneyHero /></div></section>}
    {slug==="vang-vieng"&&<nav aria-label="เลือกข้อมูลวังเวียง" className="hl-shell flex flex-wrap gap-5 py-4 underline"><a href="#pricing">ราคาเหมารถ</a><a href="#trip-guide">เลือกจำนวนคืนและดูงบ</a><Link href="/vang-vieng/train-station-transfer/">รถรับสถานี</Link></nav>}
    <section className="bg-[#f7f3e9] py-6"><div className="hl-shell"><h2 className="text-lg font-bold text-[#0a2d20]">บริการรับ–ส่งใน{city.name}</h2><ul className="mt-3 space-y-2">{TRANSFERS.filter(t => t.city === slug).map(t => <li key={t.path}><Link href={t.path} className="inline-flex min-h-11 items-center font-semibold text-[#86611a] underline">{t.title} →</Link></li>)}</ul></div></section>
    {!local && <VientianeVehicleCards />}
{!local&&<VientianeTourLink/>}
    <section id="pricing" className="city-section scroll-mt-24 bg-white"><div className="hl-shell"><h2 className="city-heading mb-6">{slug==="vientiane"?"ราคาเหมารถตู้เวียงจันทน์รายวันและรถรับส่ง":"ราคารถตู้"+city.name+"และเงื่อนไขบริการ"}</h2><CityPriceTables city={slug} vanOnly={local} />{slug === "vientiane" && <Link href="/articles/lao-art-museum-vientiane/" className="mt-5 inline-block font-bold text-[#86611a] underline">อยากแวะลาวอาร์ต? ดูค่าเข้า ภาพ และราคาเต็มวันรวมพิพิธภัณฑ์ →</Link>}</div></section>
    {!local ? <VientianeVehicleOptions /> : <section id="vehicles" className="city-section scroll-mt-24 bg-[#f7f3e9]"><div className="hl-shell"><h2 className="city-heading">อัลบั้มรถใน{city.name}</h2><p className="mt-4 leading-8">{LOCAL_VAN_TERMS.vehicle} {LOCAL_VAN_TERMS.luggage}</p><p className="mt-3 text-sm leading-7">เลื่อนดูรูปบนมือถือ แตะภาพเพื่อขยาย และปัดซ้าย–ขวาเพื่อดูรูปถัดไป</p><VanAlbum label={`อัลบั้มรถ${city.name}`} imageFit="contain" groups={[{ title: `รถตู้${city.name} · ภายนอกและภายใน`, items: city.photos.map(p => ({ ...p, caption: p.alt })) }]} /><p className="mt-5 text-sm leading-7">ภาพตัวอย่างรถในทีม ยืนยันรถคันจริงก่อนจอง</p></div></section>}
    {!local ? <VientianePickupPoints /> : <section className="city-section bg-white"><div className="hl-shell"><h2 className="city-heading">จุดรับบริการใน{city.name}</h2><PickupGuideCards city={slug} /><div className="mt-8 grid gap-4 md:grid-cols-2">{city.pickups.map(p => <p key={p} className="rounded-2xl border border-[#ddd4c1] bg-[#f7f3e9] p-6 leading-8">{p}</p>)}</div></div></section>}
    {slug==="vang-vieng"&&<div className="hl-shell"><TravelDecision kind="vv"/></div>}
    {slug === "vang-vieng" && <VangViengJourneyPlaces />}
    <section className="city-section bg-[#f7f3e9]"><div className="hl-shell"><h2 className="city-heading">ตัวอย่างเส้นทาง เลือกแวะตามแผนของคุณ</h2><p className="mt-4 leading-8">ตัวอย่างเท่านั้น เลือกจุดแวะตามเวลาและเส้นทางที่ตกลง ไม่รับประกันเที่ยวครบทุกแห่งในวันเดียว</p><div className="mt-8 grid items-start gap-8 lg:grid-cols-2"><div><ul className="space-y-3">{city.routes.map(r => <li key={r} className="rounded-xl border border-[#ddd4c1] bg-white p-4 leading-7">{r}</li>)}</ul><p className="mt-6 leading-8">{city.scope}</p></div>{destination && <figure><div className="relative aspect-[4/3] overflow-hidden rounded-2xl"><Image src={destination.src} alt={destination.alt} fill sizes="(max-width: 1024px) 92vw, 45vw" className="object-cover" /></div><figcaption className="mt-3 text-xs leading-6">{destination.title} · <a className="underline" href={destination.sourceUrl}>{destination.author}</a> · <a className="underline" href={destination.licenseUrl}>{destination.license}</a> · {destination.changes}</figcaption></figure>}</div>{slug === "vang-vieng" && <p className="mt-8 leading-8">หากเริ่มรับจากเวียงจันทน์ ให้ดู <Link className="underline" href="/routes/vientiane-vang-vieng/">เส้นทางเวียงจันทน์ → วังเวียง (เริ่มรับในเวียงจันทน์)</Link> ซึ่งเป็นคนละบริการกับหน้านี้</p>}</div></section>

    <section className="city-section bg-[#f7f3e9]"><div className="hl-shell max-w-4xl"><h2 className="city-heading">คำถามก่อนใช้บริการใน{city.name}</h2><div className="mt-8 divide-y divide-[#ddd4c1]">{faqs.map(f => <details key={f.q} className="py-3"><summary className="min-h-12 cursor-pointer py-3 font-semibold">{f.q}</summary><p className="pb-5 leading-8 text-[#59645d]">{f.a}</p></details>)}</div></div></section>
    {slug === "vang-vieng" && <section className="city-section bg-white"><div className="hl-shell"><h2 className="city-heading">แวะพักระหว่างเที่ยววังเวียง</h2><div className="mt-5 grid gap-4 sm:grid-cols-2">{[
      { slug: "bannam-cafe-vang-vieng", name: "บ้านน้ำคาเฟ่ วังเวียง", image: "/images/bannam-cafe-vang-vieng/cafe-counter-sign.webp", alt: "ป้าย BanNam cafe และเคาน์เตอร์บนผนังสีเหลือง", detail: "คาเฟ่บรรยากาศอบอุ่น งานไม้ และมุมนั่งพักริมน้ำ" },
      { slug: "the-mini-cafe-vang-vieng", name: "The Mini Cafe วังเวียง", image: "/images/mini-cafe-vang-vieng/cafe-exterior.webp", alt: "ป้ายหน้าร้าน The Mini Cafe & Restaurant วังเวียง", detail: "คาเฟ่วิวภูเขาและทุ่งนา พร้อมมุมทางเดินไม้" },
    ].map(cafe => <Link key={cafe.slug} href={`/articles/${cafe.slug}/`} className="flex items-center gap-4 overflow-hidden rounded-2xl border border-[#ddd4c1] bg-[#f7f3e9] p-3"><Image src={cafe.image} alt={cafe.alt} width={160} height={120} className="h-28 w-28 shrink-0 rounded-xl object-cover" /><div><p className="text-xs text-[#687169]">วังเวียง</p><h3 className="mt-1 font-semibold text-[#0a2d20]">{cafe.name}</h3><p className="mt-1 text-sm leading-6 text-[#59645d]">{cafe.detail}</p><span className="mt-2 block text-sm font-semibold text-[#86611a]">อ่านเรื่องนี้ →</span></div></Link>)}</div></div></section>}
    {slug === "vientiane" && <section className="city-section bg-white"><div className="hl-shell"><h2 className="city-heading">แวะอิ่มระหว่างเที่ยวเมือง</h2><div className="mt-5 grid gap-4 sm:grid-cols-2">{[
      { slug: "pho-zap-vientiane", name: "เฝอแซ่บ ใกล้ประตูชัย", image: "/images/pho-zap-vientiane/pho-meal.webp", alt: "เฝอและปอเปี๊ยะทอดจากร้านเฝอแซ่บ", detail: "ร้านแนะนำจากมื้อที่ไปกินจริง พร้อมภาพอาหารและเมนู" },
      { slug: "farsai-mookata-vientiane", name: "ฟ้าใสหมูกระทะ เวียงจันทน์", image: "/images/farsai-vientiane/table-and-grill.webp", alt: "เตาชิ้นดาดและจานเนื้อที่ร้านฟ้าใส", detail: "มื้อเย็นล้อมเตาชิ้นดาด พร้อมข้อมูลร้านและการเดินทาง" },
    ].map(restaurant => <Link key={restaurant.slug} href={`/articles/${restaurant.slug}/`} className="flex gap-4 overflow-hidden rounded-2xl border border-[#ddd4c1] bg-[#f7f3e9] p-3"><Image src={restaurant.image} alt={restaurant.alt} width={160} height={120} className="h-28 w-28 shrink-0 rounded-xl object-cover" /><div><h3 className="font-semibold text-[#0a2d20]">{restaurant.name}</h3><p className="mt-2 text-sm leading-6 text-[#59645d]">{restaurant.detail}</p><span className="mt-2 block text-sm font-semibold text-[#86611a]">อ่านบทความ →</span></div></Link>)}</div></div></section>}
    {slug === "vientiane" && <section className="city-section bg-[#f7f3e9]"><div className="hl-shell"><h2 className="city-heading">รู้จักสถานที่ก่อนแวะ</h2><div className="mt-5 grid gap-4 sm:grid-cols-2">{Object.values(LANDMARKS).map(p => <Link key={p.slug} href={`/articles/${p.slug}/`} className="flex items-center gap-4 overflow-hidden rounded-2xl border border-[#ddd4c1] bg-white p-3"><Image src={p.photos[0].src} alt={p.photos[0].alt} width={160} height={120} className="h-28 w-28 shrink-0 rounded-xl object-cover" /><div><h3 className="font-semibold text-[#0a2d20]">{p.name}</h3><p className="mt-2 text-sm leading-6 text-[#59645d]">ประวัติ ภาพ แผนที่ และข้อมูลเข้าชม</p><span className="mt-2 block text-sm font-semibold text-[#86611a]">อ่านก่อนแวะ →</span></div></Link>)}</div></div></section>}
    {slug === "vang-vieng" && <VangViengJourneySources />}
    <CityServiceLinks />
  </main>;
}
