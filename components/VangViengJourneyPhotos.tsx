import Image from "next/image";
import Link from "next/link";
import { serviceLine } from "@/data/booking";


export function VangViengJourneyHero() {
  return <div className="mb-9 grid gap-3 lg:grid-cols-[1.7fr_1fr]">
    <figure className="relative isolate overflow-hidden rounded-2xl bg-[#153929]">
      <Image src="/images/vang-vieng-scenery/rice-fields-limestone-mountains.webp" alt="ทุ่งนาสีเขียวและภูเขาหินปูนวังเวียง" width={1280} height={960} preload sizes="(max-width: 1024px) 92vw, 58vw" className="aspect-[16/9] w-full object-cover" />
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-5 pb-4 pt-12"><p className="text-xs tracking-[0.18em] text-[#efd276]">VANG VIENG</p><p className="mt-1 text-lg font-semibold text-white">ภูเขา ทุ่งนา และวันพักผ่อนของคุณ</p></figcaption>
    </figure>
    <Link href="/routes/vientiane-vang-vieng/" className="group flex overflow-hidden rounded-2xl border border-white/20 bg-white/5 lg:flex-col">
      <div className="relative min-h-32 w-2/5 shrink-0 lg:min-h-0 lg:w-full lg:flex-1"><Image src="/images/vientiane-landmarks/that-luang-wide.webp" alt="พระธาตุหลวง นครหลวงเวียงจันทน์" fill sizes="(max-width: 1024px) 36vw, 34vw" className="object-cover transition-transform duration-300 group-hover:scale-105" /></div>
      <div className="self-center p-4 lg:self-stretch"><p className="text-xs text-[#efd276]">เริ่มเดินทางจากเวียงจันทน์?</p><p className="mt-2 font-semibold text-white">เวียงจันทน์ → วังเวียง</p><p className="mt-2 text-sm leading-6 text-[#d5ddd7]">ดูบริการรถพร้อมคนขับข้ามเมือง</p><span className="mt-2 inline-block text-sm font-semibold text-[#efd276]">ดูเส้นทางและราคา →</span></div>
    </Link>
  </div>;
}

const places = [
  { href: "/articles/tham-chang-cave-vang-vieng/", image: "/images/tham-chang-vang-vieng/pool-panorama.webp", alt: "สระน้ำสีฟ้าและต้นไม้บริเวณถ้ำจัง วังเวียง", name: "ถ้ำจัง · Tham Chang", detail: "เดินขึ้นชมถ้ำ แล้วแวะพักกับวิวธรรมชาติใกล้ตัวเมือง" },
  { href: "/articles/the-mini-cafe-vang-vieng/", image: "/images/mini-cafe-vang-vieng/mountain-boardwalk.webp", alt: "ทางเดินไม้กลางทุ่งนาที่ The Mini Cafe วังเวียง", name: "The Mini Cafe", detail: "พักจิบเครื่องดื่มกับวิวทุ่งนาและแนวภูเขา" },
  { href: "/articles/blue-lagoon-3-vang-vieng/", image: "/images/blue-lagoon-3-vang-vieng/lagoon-and-mountains.webp", alt: "บลูลากูน 3 และภูเขาวังเวียง", name: "บลูลากูน 3 · Blue Lagoon 3", detail: "เส้นทางนอกขอบเขตบริการเหมาเที่ยวในเมือง ตรวจเส้นทางและราคาก่อนจอง" },
];

export function VangViengJourneyPlaces() {
  return <section className="city-section bg-white"><div className="hl-shell"><p className="text-xs font-semibold tracking-[0.18em] text-[#86611a]">EXPLORE VANG VIENG</p><h2 className="city-heading mt-3">เลือกมุมเที่ยววังเวียงในแบบคุณ</h2><p className="mt-4 max-w-3xl leading-8 text-[#59645d]">วังเวียงมีทั้งแนวภูเขาหินปูน แม่น้ำซอง และถ้ำให้แวะสำรวจ ลองจัดวันเที่ยวให้มีเวลาชมวิว พักคาเฟ่กลางทุ่งนา แล้วค่อยเลือกกิจกรรมที่อยากทำ รถส่วนตัวพร้อมคนขับช่วยให้กลุ่มของคุณตกลงจุดแวะและเวลารับ–ส่งได้ก่อนออกเดินทาง</p><div className="mt-6 grid gap-4 lg:grid-cols-3">{places.map(place => <Link key={place.href} href={place.href} className="group flex gap-4 overflow-hidden rounded-2xl border border-[#ddd4c1] bg-[#f7f3e9] p-3 lg:block"><Image src={place.image} alt={place.alt} width={640} height={480} sizes="(max-width: 1024px) 112px, 30vw" className="h-28 w-28 shrink-0 rounded-xl object-cover lg:aspect-[4/3] lg:h-auto lg:w-full" /><div className="self-center lg:px-1 lg:pb-2 lg:pt-4"><h3 className="font-semibold text-[#0a2d20] group-hover:underline">{place.name}</h3><p className="mt-2 text-sm leading-6 text-[#59645d]">{place.detail}</p><span className="mt-3 inline-block text-sm font-semibold text-[#86611a]">ดูภาพและข้อมูล →</span></div></Link>)}</div>
    <div className="mt-6 rounded-2xl bg-[#0a2d20] p-5 text-white sm:p-7"><h3 className="text-xl font-bold">มีแผนเที่ยวในใจแล้ว ให้ HUGLAO ช่วยดูเส้นทาง</h3><p className="mt-3 max-w-3xl leading-8 text-[#d5ddd7]">เริ่มต้นแจ้งเพียงวันเดินทาง ประเภทรถ จำนวนผู้โดยสาร และเบอร์โทรผ่าน LINE OA ทีมจะตรวจรถ เวลาเดินทาง และแจ้งราคาให้พิจารณาก่อนยืนยันการจอง เหมาะกับครอบครัวและกลุ่มเพื่อนที่อยากเดินทางด้วยกัน</p><div className="mt-5 flex flex-wrap gap-3"><a href={serviceLine("/vang-vieng/")} target="_blank" rel="noopener noreferrer" className="hl-button-primary">ขอราคาผ่าน LINE OA</a><a href="#pricing" className="inline-flex min-h-12 items-center px-2 font-semibold text-[#efd276] underline">ดูราคาและเงื่อนไขก่อนจอง</a></div><p className="mt-4 text-sm leading-7 text-[#d5ddd7]">ค่าเข้าชมและกิจกรรมแยกจากค่ารถ บลูลากูน 3–4 และถ้ำน้ำต้องตรวจเส้นทางและราคาเพิ่มเติมก่อนยืนยัน</p></div>
  </div></section>;
}

export function VangViengJourneySources() {
  return <section className="city-section border-t border-[#ddd4c1] bg-white"><div className="hl-shell"><h2 className="city-heading">แหล่งข้อมูลสำหรับวางแผนเที่ยววังเวียง</h2><p className="mt-4 max-w-3xl text-sm leading-7 text-[#59645d]">ข้อมูลภูมิประเทศ แม่น้ำซอง และถ้ำจังอ้างอิงจากเว็บไซต์การท่องเที่ยวลาว ภาพประกอบเป็นภาพของ HUGLAO ส่วนราคาและขอบเขตบริการรถอ้างอิงตารางบริการของ HUGLAO</p><ul className="mt-4 space-y-3 text-sm leading-7"><li><a href="https://www.tourismlaos.org/central-provinces/vientiane-province/" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#86611a] underline">Tourism Laos — วังเวียง แม่น้ำซอง และถ้ำจัง ↗</a><p className="text-[#59645d]">วังเวียงอยู่ในแขวงเวียงจันทน์ ซึ่งเป็นคนละพื้นที่กับนครหลวงเวียงจันทน์</p></li><li><Link href="/articles/the-mini-cafe-vang-vieng/" className="font-semibold text-[#86611a] underline">The Mini Cafe — ภาพร้าน แผนที่ และลิงก์ติดต่อร้าน</Link></li><li><Link href="/articles/blue-lagoon-3-vang-vieng/" className="font-semibold text-[#86611a] underline">Blue Lagoon 3 — ภาพสถานที่ แผนที่ และข้อมูลเตรียมตัว</Link></li></ul><p className="mt-5 text-xs leading-6 text-[#687169]">ตรวจสอบแหล่งข้อมูลท่องเที่ยว 16 พฤศจิกายน 2569 · เวลาเปิด ค่าเข้าชม และกิจกรรมอาจเปลี่ยนแปลง ควรสอบถามผู้ดูแลก่อนเดินทาง</p></div></section>;
}
