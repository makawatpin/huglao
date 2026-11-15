import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/data/site";

export function VientianeVangViengHero() {
  return <section className="bg-[#071d13] pb-10 text-white sm:pb-16"><div className="hl-shell">
    <div className="grid gap-3 md:grid-cols-[.8fr_1.2fr]">
      {[
        { image: "/images/vientiane-landmarks/that-luang-wide.webp", alt: "พระธาตุหลวงสีทองในนครหลวงเวียงจันทน์", tag: "จุดเริ่มเดินทาง · VIENTIANE", name: "เวียงจันทน์", detail: "นัดรับจากด่าน สนามบิน สถานีรถไฟ หรือโรงแรมตามที่ตกลง" },
        { image: "/images/vang-vieng-scenery/rice-fields-limestone-mountains.webp", alt: "ทุ่งนาสีเขียวและแนวภูเขาหินปูนวังเวียง", tag: "จุดหมายของคุณ · VANG VIENG", name: "วังเวียง", detail: "ชมภูเขา เที่ยวถ้ำ แวะคาเฟ่ เลือกจุดแวะตามเวลาและขอบเขตบริการ" },
      ].map((city, i) => <figure key={city.name} className="overflow-hidden rounded-2xl border border-white/15 bg-white/5"><Image src={city.image} alt={city.alt} width={1280} height={960} preload={i === 1} sizes="(max-width: 768px) 92vw, 55vw" className="aspect-[16/9] w-full object-cover" /><figcaption className="p-4 sm:p-5"><p className="text-xs font-semibold tracking-wider text-[#efd276]">{city.tag}</p><p className="mt-2 font-serif-th text-2xl font-bold">{city.name}</p><p className="mt-2 text-sm leading-7 text-[#d5ddd7]">{city.detail}</p></figcaption></figure>)}
    </div>
    <div className="mt-6 flex flex-wrap gap-3"><a href="#route-pricing" className="hl-button-primary">ดูราคาเวียงจันทน์–วังเวียง</a><a href={SITE.lineUrl} target="_blank" rel="noopener noreferrer" className="hl-button-secondary">ส่งแผนเที่ยวทาง LINE</a></div>
    <p className="mt-4 text-sm leading-7 text-[#d5ddd7]">รถส่วนตัวพร้อมคนขับ · เริ่มรับฝั่งเวียงจันทน์ · ตรวจรถ จุดแวะ และราคาก่อนยืนยันการจอง</p>
  </div></section>;
}

const stops = [
  { name: "พระธาตุหลวง · Pha That Luang", city: "เวียงจันทน์", image: "/images/vientiane-landmarks/that-luang-front.webp", alt: "พระธาตุหลวง นครหลวงเวียงจันทน์", href: "/articles/pha-that-luang-vientiane/", detail: "อยากเที่ยวเมืองก่อนออกเดินทาง? แจ้งเวลาและจุดแวะให้ทีมตรวจแผนก่อนจอง" },
  { name: "ถ้ำจัง · Tham Chang", city: "วังเวียง", image: "/images/tham-chang-vang-vieng/pool-panorama.webp", alt: "สระน้ำและธรรมชาติบริเวณถ้ำจัง วังเวียง", href: "/articles/tham-chang-cave-vang-vieng/", detail: "แวะชมถ้ำและธรรมชาติใกล้เมือง เผื่อเวลาสำหรับเดินขึ้นบันไดและพักชมวิว" },
  { name: "The Mini Cafe", city: "วังเวียง", image: "/images/mini-cafe-vang-vieng/mountain-boardwalk.webp", alt: "ทางเดินไม้กลางทุ่งนาพร้อมวิวภูเขาที่ The Mini Cafe วังเวียง", href: "/articles/the-mini-cafe-vang-vieng/", detail: "พักจิบเครื่องดื่มกับวิวทุ่งนาและภูเขา ก่อนเดินทางต่อหรือเข้าที่พัก" },
  { name: "บลูลากูน 3 · Blue Lagoon 3", city: "วังเวียง", image: "/images/blue-lagoon-3-vang-vieng/lagoon-and-mountains.webp", alt: "บลูลากูน 3 ท่ามกลางภูเขาวังเวียง", href: "/articles/blue-lagoon-3-vang-vieng/", detail: "สำหรับกลุ่มที่อยากเผื่อเวลาเล่นน้ำ ต้องตรวจเส้นทาง เวลา และราคาแยกก่อนยืนยัน" },
];

export function VientianeVangViengGuide() {
  return <section className="city-section bg-white"><div className="hl-shell">
    <p className="text-xs font-semibold tracking-[.15em] text-[#86611a]">TWO CITIES, YOUR JOURNEY</p><h2 className="city-heading mt-3">จากเมืองแห่งวัดและประตูชัย สู่วันพักผ่อนกลางภูเขา</h2>
    <p className="mt-4 max-w-3xl leading-8 text-[#59645d]">เริ่มทริปที่เวียงจันทน์ แล้วเปลี่ยนบรรยากาศไปพบแนวภูเขาหินปูนและแม่น้ำซองในวังเวียง จะตรงเข้าที่พักหรือจัดเวลาแวะเที่ยวระหว่างวันก็เลือกได้ตามรูปแบบบริการ ครอบครัวและกลุ่มเพื่อนเดินทางด้วยรถส่วนตัว พร้อมตกลงจุดรับ–ส่งและสถานที่ที่อยากแวะกับทีมก่อนจอง</p>
    <div className="mt-6 grid gap-4 md:grid-cols-3">{[
      ["รับ–ส่งเที่ยวเดียว", "เหมาะกับผู้ที่มีที่พักหรือแผนเที่ยวต่อแล้ว ระบุจุดรับในเวียงจันทน์และจุดส่งในวังเวียง จุดแวะท่องเที่ยวต้องตกลงเพิ่มเติม"],
      ["เหมาเที่ยว 1 วัน", "เลือกจุดที่อยากแวะให้พอดีกับเวลา แจ้งว่าต้องการกลับเวียงจันทน์หรือส่งที่วังเวียง เพื่อให้ทีมตรวจแผนและราคา"],
      ["ค้างวังเวียงหลายวัน", "เผื่อเวลาชมวิว เที่ยวถ้ำ และพักคาเฟ่ ส่งจำนวนวัน ที่พัก และแผนรับ–ส่งให้ทีมตรวจรถและเงื่อนไขบริการ"],
    ].map(([name, detail]) => <article key={name} className="rounded-2xl border border-[#ddd4c1] bg-[#f7f3e9] p-5"><h3 className="text-lg font-bold text-[#0a2d20]">{name}</h3><p className="mt-3 text-sm leading-7 text-[#59645d]">{detail}</p></article>)}</div>
    <h2 className="city-heading mt-10">เลือกจุดที่ชอบ แล้วให้ทีมช่วยดูเส้นทาง</h2><p className="mt-3 leading-8 text-[#59645d]">เป็นไอเดียสำหรับจัดแผน ไม่ได้รวมทุกแห่งในทุกราคา การเที่ยวในเวียงจันทน์ก่อนออกเดินทางและจุดแวะนอกเส้นทางต้องตรวจเวลาและค่าใช้จ่ายก่อนยืนยัน</p>
    <div className="mt-5 grid gap-4 lg:grid-cols-2">{stops.map(stop => <Link key={stop.href} href={stop.href} className="flex items-center gap-4 rounded-2xl border border-[#ddd4c1] p-3 transition hover:bg-[#f7f3e9]"><Image src={stop.image} alt={stop.alt} width={160} height={120} sizes="112px" className="h-28 w-28 shrink-0 rounded-xl object-cover" /><div><p className="text-xs text-[#687169]">{stop.city}</p><h3 className="mt-1 font-semibold text-[#0a2d20]">{stop.name}</h3><p className="mt-2 text-sm leading-6 text-[#59645d]">{stop.detail}</p><span className="mt-2 block text-sm font-semibold text-[#86611a]">ดูภาพและข้อมูล →</span></div></Link>)}</div>
    <aside className="mt-6 rounded-2xl bg-[#0a2d20] p-5 text-white"><h3 className="text-lg font-bold">อยู่ในวังเวียงแล้ว?</h3><p className="mt-2 text-sm leading-7 text-[#d5ddd7]">หากต้องการรับจากสถานีรถไฟหรือโรงแรมในวังเวียง ให้เลือกบริการเริ่มรับในวังเวียง เพื่อดูราคาและขอบเขตบริการที่ตรงกับจุดเริ่มต้นของคุณ</p><Link href="/vang-vieng/" className="mt-3 inline-flex min-h-11 items-center font-semibold text-[#efd276] underline">ดูบริการรถตู้เริ่มรับในวังเวียง →</Link></aside>
  </div></section>;
}

export function VientianeVangViengSources() {
  return <section className="city-section border-t border-[#ddd4c1] bg-[#f7f3e9]"><div className="hl-shell"><h2 className="city-heading">แหล่งข้อมูลสำหรับวางแผนเดินทาง</h2><ul className="mt-5 space-y-3 text-sm leading-7"><li><a href="https://www.tourismlaos.org/central-provinces/vientiane-capital/" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#86611a] underline">Tourism Laos — นครหลวงเวียงจันทน์ พระธาตุหลวง และประตูชัย ↗</a></li><li><a href="https://www.tourismlaos.org/central-provinces/vientiane-province/" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#86611a] underline">Tourism Laos — วังเวียง แม่น้ำซอง และถ้ำจัง ↗</a></li></ul><p className="mt-4 text-sm leading-7 text-[#59645d]">ภาพประกอบ: HUGLAO · ราคาและขอบเขตบริการ: ตารางบริการ HUGLAO · ค่าเข้าสถานที่ อาหาร ที่พัก และกิจกรรมของลูกค้าแยกจากค่ารถตามเงื่อนไขบริการ</p><p className="mt-3 text-xs leading-6 text-[#687169]">ตรวจสอบแหล่งข้อมูลท่องเที่ยว 16 พฤศจิกายน 2569 · เวลาเปิด ค่าเข้า กิจกรรม และสภาพเส้นทางอาจเปลี่ยนแปลง ควรตรวจสอบก่อนเดินทาง</p></div></section>;
}
