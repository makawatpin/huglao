import RelatedTours from "@/components/RelatedTours";
import { PhoneMenu } from '@/components/Contacts';
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import VanAlbum from "@/components/VanAlbum";
import { SITE } from "@/data/site";

const PATH = "/articles/blue-lagoon-3-vang-vieng/";
const TITLE = "บลูลากูน 3 วังเวียง (Blue Lagoon 3) และจุดชมวิว Pha Boun";
const DESCRIPTION = "เที่ยวบลูลากูน 3 วังเวียง เล่นน้ำ พักริมสระ และเดินขึ้นจุดชมวิว Pha Boun พร้อมภาพจาก HUGLAO แผนที่ ข้อควรรู้เรื่องค่าเข้าและการจัดรถก่อนเดินทาง";
const PHOTOS = [
  ["lagoon-and-mountains", "สระบลูลากูน 3 มีภูเขาหินปูนและที่นั่งริมสระ"],
  ["waterside-seating", "ทางเดินและโต๊ะนั่งพักริมบลูลากูน 3"],
  ["rope-swing", "โครงไม้และเชือกเหนือสระบลูลากูน 3"],
  ["lagoon-activities", "นักท่องเที่ยวพักบนห่วงยางในบลูลากูน 3"],
  ["pha-boun-viewpoint", "ทุ่งนาและแนวภูเขามองจากจุดชมวิวบลูลากูน 3"],
].map(([file, alt]) => ({ src: `/images/blue-lagoon-3-vang-vieng/${file}.webp`, alt, caption: alt }));
const SECTIONS = [
  { title: "บลูลากูน 3 อยู่ตรงไหนของวังเวียง?", text: "บลูลากูน 3 หรือ Blue Lagoon 3 อยู่โซนบ้านนาไซ นอกตัวเมืองวังเวียง การมาเที่ยวที่นี่ควรเผื่อเวลาเดินทางและเวลาพักไว้ด้วย โดยเฉพาะวันที่อยากเล่นน้ำและขึ้นจุดชมวิวในคราวเดียวกัน เส้นทางกับสภาพถนนควรตรวจตามวันเดินทาง ไม่ควรวางเวลารถไฟขากลับต่อจากกิจกรรมแบบกระชั้นชิด" },
  { title: "แวะเล่นน้ำ หรือพักริมสระก็ได้", text: "จุดเด่นของที่นี่คือสระน้ำที่อยู่ชิดแนวภูเขาหินปูน จะลงเล่นน้ำหรือเลือกนั่งพักริมสระก็จัดเวลาได้ตามชอบ ในพื้นที่มีร้านอาหารและเครื่องดื่มให้แวะพัก ก่อนใช้ห่วงยาง อุปกรณ์ หรือกิจกรรมแต่ละอย่าง ให้สอบถามผู้ดูแลว่ารวมในค่าเข้าหรือมีค่าใช้จ่ายแยก เมนูและราคายึดตามที่ร้านให้บริการในวันนั้น" },
  { title: "จุดชมวิวบลูลากูน 3 (Pha Boun Viewpoint)", text: "ถ้าอยากเปลี่ยนจากเล่นน้ำเป็นเดินชมวิว บริเวณบลูลากูน 3 มีเส้นทางขึ้นจุดชมวิวที่ Google Maps ใช้ชื่อ Pha Boun Viewpoint อยู่ในพื้นที่เดียวกับ Phaboun Cave ด้านบนมองออกไปเห็นพื้นที่เกษตรและภูเขาโดยรอบ สีของทุ่งนาและระยะการมองเห็นเปลี่ยนไปตามฤดูกาลและสภาพอากาศ" },
  { title: "เตรียมรองเท้าสำหรับทางขึ้น", text: "ทางขึ้นจุดชมวิวมีช่วงชันและช่วงที่ต้องใช้บันได ควรสอบถามสภาพทางและการเปิดเข้าชมกับผู้ดูแลก่อนเริ่มเดิน สวมรองเท้าที่เกาะพื้นดี พกน้ำ และเก็บมือให้ว่างสำหรับจับราว หากฝนตก ทางลื่น หรือขึ้นลงไม่สะดวก สามารถเลือกพักบริเวณลากูนแทนได้ ไม่จำเป็นต้องขึ้นครบทุกคน ส่วนการเข้าถ้ำเป็นอีกกิจกรรมหนึ่ง ต้องตรวจอุปกรณ์และคำแนะนำแยกจากทางชมวิว" },
  { title: "ควรเผื่อเวลาแค่ไหน?", text: "สำหรับจัดแผนเบื้องต้น แนะนำเผื่อเวลาในพื้นที่ประมาณ 2–3 ชั่วโมง หากต้องการทั้งเล่นน้ำ พักรับประทานอาหาร และเดินชมวิว อาจใช้เวลามากกว่านี้ตามจังหวะของคณะ เวลานี้ไม่รวมการเดินทางจากที่พัก และไม่ใช่ระยะเวลาที่สถานที่กำหนด ควรตกลงเวลากลับถึงรถกับคนขับก่อนแยกไปทำกิจกรรม" },
  { title: "ข้อควรรู้ก่อนลงน้ำ", text: "ตรวจป้ายความลึกและคำแนะนำหน้างานก่อนลงสระ สวมเสื้อชูชีพให้เหมาะกับกิจกรรมและความสามารถของตนเอง ไม่ใช้ห่วงยางแทนอุปกรณ์ช่วยชีวิต เด็กควรมีผู้ใหญ่ดูแลใกล้ชิด หากจะกระโดดน้ำหรือใช้เชือก ให้สอบถามผู้ดูแลว่าจุดนั้นเปิดใช้งานและใช้อย่างไร ไม่ดื่มแอลกอฮอล์ก่อนลงน้ำ และเตรียมเสื้อผ้าแห้งสำหรับเดินทางต่อ" },
] as const;
export const metadata: Metadata = { title: TITLE, description: DESCRIPTION, alternates: { canonical: PATH }, openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: PATH, images: [{ url: PHOTOS[0].src, alt: PHOTOS[0].alt }] } };

export default function Page() {
  const heading = "font-serif-th text-2xl font-bold leading-snug text-[#0a2d20]";
  const card = "rounded-2xl border border-[#ddd4c1] bg-white p-5 sm:p-7";
  const url = `${SITE.website}${PATH}`;
  const schemas = [
    { "@context": "https://schema.org", "@type": "Article", headline: TITLE, description: DESCRIPTION, image: PHOTOS.map(p => `${SITE.website}${p.src}`), datePublished: "2026-11-12", dateModified: "2026-11-12", author: { "@type": "Organization", name: "HUGLAO" }, publisher: { "@id": `${SITE.website}/#organization` }, mainEntityOfPage: url },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "หน้าแรก", item: `${SITE.website}/` }, { "@type": "ListItem", position: 2, name: "บทความ", item: `${SITE.website}/articles/` }, { "@type": "ListItem", position: 3, name: "บลูลากูน 3 วังเวียง", item: url }] },
  ];
  return <main>
    {schemas.map((s,i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s).replace(/</g, "\\u003c") }} />)}
    <PageHero showServiceFacts={false} eyebrow="ที่เที่ยว · วังเวียง" title="บลูลากูน 3 วังเวียง และจุดชมวิว Pha Boun" description="เล่นน้ำ พักริมสระ แล้วเผื่อเวลาเดินขึ้นไปมองทุ่งนาและภูเขาจากอีกมุม" breadcrumbs={[{ label: "หน้าแรก", href: "/" }, { label: "บทความ", href: "/articles/" }, { label: "บลูลากูน 3" }]} />
    <article className="bg-[#f7f3e9] py-7 sm:py-12"><div className="hl-shell max-w-[1000px]">
      <p className="mb-4 text-sm font-semibold text-[#59645d]">Blue Lagoon 3 · Pha Boun Viewpoint · Vang Vieng</p>
      <Image src={PHOTOS[0].src} alt={PHOTOS[0].alt} width={1280} height={960} preload sizes="(max-width: 1000px) 92vw, 960px" className="h-auto w-full rounded-2xl" />
      <p className="my-6 leading-8 text-[#364b3d]">วันเที่ยววังเวียงไม่จำเป็นต้องเดินทางต่อเนื่องตั้งแต่เช้าถึงเย็น บลูลากูน 3 เป็นจุดที่เผื่อเวลาไว้พักได้ยาวหน่อย เล่นน้ำสลับกับนั่งคุยริมสระ และหากยังมีแรง ค่อยเปลี่ยนรองเท้าไปเดินขึ้นจุดชมวิว ไม่ต้องเร่งเก็บทุกกิจกรรมให้ครบในครั้งเดียว</p>
      <div className="space-y-5">{SECTIONS.map(s => <section key={s.title} className={card}><h2 className={heading}>{s.title}</h2><p className="mt-3 leading-8 text-[#435348]">{s.text}</p></section>)}
        <section className={card}><h2 className={heading}>ค่าเข้า เวลาเปิด และการเตรียมตัว</h2><p className="mt-3 leading-8 text-[#435348]">ค่าเข้า เวลาเปิด และค่าใช้อุปกรณ์ควรตรวจสอบกับผู้ดูแลก่อนเดินทาง ขณะจัดทำยังไม่มีประกาศจากผู้ดูแลที่ยืนยันอัตราปัจจุบันได้ จึงไม่ใช้ราคาในรีวิวเก่ามาระบุเป็นราคาหน้างาน เตรียมเงินสด ชุดเปลี่ยน ผ้าเช็ดตัว และถุงสำหรับเสื้อผ้าเปียก หากขึ้นจุดชมวิวด้วยควรมีรองเท้าสำหรับเดินแยกจากรองเท้าเล่นน้ำ</p></section>
        <section><h2 className={heading}>อัลบั้มบลูลากูน 3 และจุดชมวิว</h2><p className="mt-2 text-sm text-[#59645d]">เลื่อนดูภาพและแตะเพื่อขยาย · ภาพ HUGLAO</p><VanAlbum label="ภาพบลูลากูน 3 และ Pha Boun Viewpoint" compact groups={[{ title: "บลูลากูน 3 วังเวียง", items: PHOTOS }]} /></section>
        <section className={card}><h2 className={heading}>แผนที่บลูลากูน 3 และจุดชมวิว</h2><p className="mt-3 leading-7 text-[#435348]">ค้นชื่อ Blue Lagoon 3 และ Pha Boun Viewpoint ในแผนที่ ตรวจทางเข้ากับผู้ดูแลหรือคนขับก่อนออกเดินทาง ลิงก์ด้านล่างเป็นลิงก์ค้นหาชื่อสถานที่ ไม่ใช่หมุดจุดนัดรับรถ</p><div className="mt-4 flex flex-wrap gap-3"><a href="https://www.google.com/maps/search/?api=1&query=Blue+Lagoon+3+Vang+Vieng" target="_blank" rel="noopener noreferrer" className="hl-button-primary">ค้นหาบลูลากูน 3 ↗</a><a href="https://www.google.com/maps/search/?api=1&query=Pha+Boun+Viewpoint+Vang+Vieng" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold text-[#86611a] underline">ค้นหาจุดชมวิว ↗</a></div></section>
        <section className="rounded-2xl bg-[#0a2d20] p-5 text-white sm:p-7"><h2 className="font-serif-th text-2xl font-bold">อยากเพิ่มบลูลากูน 3 ในแผนเที่ยววังเวียง?</h2><p className="mt-3 leading-7 text-[#d5ddd7]">แจ้งวันเดินทาง จุดเริ่มรับ จำนวนคน และสถานที่ที่อยากแวะ ให้ HUGLAO ช่วยจัดเส้นทางและตรวจรถกับพาร์ตเนอร์ บลูลากูน 3 เป็นเส้นทางที่ต้องตรวจขอบเขตและราคาก่อนยืนยัน ไม่รวมในราคาเหมาเที่ยววังเวียง 2,500 บาทโดยอัตโนมัติ ค่าเข้า อาหาร และกิจกรรมแยกจากค่ารถ ราคาที่แจ้งเป็นเบื้องต้น ต้องยืนยันตามวันเดินทางอีกครั้ง</p><Link href="/vang-vieng/" className="mt-4 flex min-h-11 items-center font-semibold text-[#efd276] underline">ดูบริการเริ่มรับในวังเวียง →</Link><PhoneMenu /></section>
        <aside className="grid gap-3 sm:grid-cols-2">{[["tham-chang-cave-vang-vieng", "ถ้ำจัง วังเวียง"], ["the-mini-cafe-vang-vieng", "The Mini Cafe & Restaurant"]].map(([slug,name]) => <Link key={slug} href={`/articles/${slug}/`} className={`${card} font-semibold text-[#0a2d20]`}>{name} →</Link>)}</aside>
      </div>
      <RelatedTours city="vang" />
      <footer className="mt-6 space-y-2 text-xs leading-6 text-[#687169]"><p>ภาพ: HUGLAO · เรียบเรียง 12 พฤศจิกายน 2569</p><p>อ้างอิงชื่อสถานที่: <a href="https://www.google.com/maps/search/Blue%2BLagoon%2B3%2BVang%2BVieng" target="_blank" rel="noopener noreferrer" className="underline">Google Maps — Blue Lagoon 3 / Pha Boun Viewpoint</a> · ข้อมูลเส้นทาง: <a href="https://explorertom.com/vang-vieng-sehenswuerdigkeiten/" target="_blank" rel="noopener noreferrer" className="underline">Explorer Tom — Blue Lagoon 3 และ Phaboun Cave</a></p></footer>
    </div></article>
  </main>;
}
