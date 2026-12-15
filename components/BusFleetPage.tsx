import BusShowcase from "./BusShowcase";
import { serviceLine } from "@/data/booking";
import type { Metadata } from "next";
import Image from "next/image";
import Script from "next/script";
import Link from "next/link";
import BreadcrumbStructuredData from "@/components/BreadcrumbStructuredData";
import { SITE } from "@/data/site";

const TITLE = "เช่ารถบัสเที่ยวลาว 45 ที่นั่ง VIP 28 และมินิบัส 20 ที่นั่ง";
const DESCRIPTION = "รถบัสและมินิบัสพร้อมคนขับเที่ยวลาว 45 ที่นั่ง VIP 28 ที่นั่ง และ 20 ที่นั่ง เริ่มต้น 5,000 บาท/วัน เช็กรถว่างและขอราคาผ่าน HUGLAO";
const PATH = "/car-with-driver/minibus-bus/";
const ROOT = "/assets/partner-bus";

export const busFleetMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  robots: { index: true, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, type: "website", images: [{ url: `${ROOT}/bus-8.webp`, width: 1536, height: 1024, alt: "รถบัสพาร์ตเนอร์ HUGLAO สีแดงและส้ม" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`${ROOT}/bus-8.webp`] },
};

const fleet = [
  { capacity: "45", title: "รถบัส 45 ที่นั่ง", label: "สำหรับคณะเดินทาง", body: "ตัวเลือกสำหรับคณะหรือกลุ่มใหญ่ที่ต้องการเดินทางร่วมกัน แจ้งจำนวนผู้โดยสารและสัมภาระเพื่อให้ทีมตรวจรถและจัดแผนรับ–ส่งให้เหมาะสม" },
  { capacity: "28", title: "รถบัสเบาะ VIP 28 ที่นั่ง", label: "สำหรับกลุ่มที่เลือกเบาะ VIP", body: "ตัวเลือกรถบัสแบบเบาะ VIP จำนวน 28 ที่นั่ง ให้ทีมส่งรายละเอียดรถและภาพห้องโดยสารของคันที่ว่างเพื่อประกอบการตัดสินใจก่อนยืนยัน" },
  { capacity: "20", title: "มินิบัส 20 ที่นั่ง", label: "สำหรับกลุ่มขนาดกลาง", body: "ตัวเลือกสำหรับกลุ่มที่ต้องการมินิบัส 20 ที่นั่ง ประสานจุดรับ ปลายทาง จำนวนวัน และความต้องการของคณะกับ HUGLAO ได้ล่วงหน้า" },
] as const;

const exterior = [
  { id: 8, alt: "รถบัสพาร์ตเนอร์ HUGLAO สีแดงและส้ม มุมด้านหน้าและด้านข้าง", caption: "รถบัสพาร์ตเนอร์ HUGLAO สีแดงและส้ม" },
  { id: 9, alt: "รถบัสพาร์ตเนอร์ HUGLAO สีฟ้า มุมด้านหน้าและด้านข้าง", caption: "รถบัสพาร์ตเนอร์สีฟ้า" },
  { id: 7, alt: "รถบัสพาร์ตเนอร์ HUGLAO มุมด้านหน้ารถ", caption: "มุมด้านหน้ารถบัสพาร์ตเนอร์" },
  { id: 1, alt: "รถมินิบัสพาร์ตเนอร์ HUGLAO สีขาวและเขียว มุมด้านหน้า", caption: "มุมด้านหน้ามินิบัสพาร์ตเนอร์" },
] as const;

const interior = [
  { id: 6, alt: "ห้องโดยสารรถบัสพาร์ตเนอร์ เบาะสีแดงและไฟเพดานสีม่วง", caption: "ตัวอย่างห้องโดยสาร เบาะนั่งและทางเดินกลาง" },
  { id: 4, alt: "ภายในรถพาร์ตเนอร์ เบาะสีแดง ทางเดินกลาง และช่องเก็บของเหนือศีรษะ", caption: "อีกมุมของเบาะนั่งและพื้นที่ภายในรถ" },
  { id: 2, alt: "ห้องโดยสารรถพาร์ตเนอร์ เบาะลายสีส้มและม่านสีน้ำเงิน", caption: "เบาะคู่และม่านหน้าต่างในห้องโดยสาร" },
] as const;

const quote = (vehicle = "รถบัสหรือมินิบัส") => serviceLine("/car-with-driver/minibus-bus/", undefined, vehicle);
function Quote({place}:{place:string}) {
  return <a href={quote()} data-analytics-location={"bus-"+place} className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#086544] hover:bg-[#064b34] px-5 py-3 font-bold !text-white ring-1 ring-white/50 sm:w-auto">ขอราคาผ่าน LINE OA</a>;
}

const faqs = [
  { q: "มีรถบัสและมินิบัสกี่ขนาด?", a: "ปัจจุบันมีรถจากพาร์ตเนอร์ 3 ตัวเลือก ได้แก่ รถบัส 45 ที่นั่ง รถบัสเบาะ VIP 28 ที่นั่ง และมินิบัส 20 ที่นั่ง โดยต้องตรวจรถว่างตามวันเดินทางก่อนยืนยัน" },
  { q: "ราคาเริ่มต้น 5,000 บาทต่อวันเป็นราคาของรถแบบไหน?", a: "เป็นราคาเริ่มต้นของบริการรถบัสและมินิบัสโดยรวม ไม่ใช่ราคาเดียวสำหรับทุกขนาดรถและทุกเส้นทาง ทีมงานจะเสนอราคาตามรถ วันเดินทาง เส้นทาง จำนวนวัน และรายละเอียดบริการ พร้อมแจ้งสิ่งที่รวมก่อนจอง" },
  { q: "จะทราบได้อย่างไรว่ามีรถว่าง?", a: "แจ้งวันเดินทางและจำนวนผู้โดยสารผ่าน LINE OA ทีม HUGLAO จะตรวจรถที่ว่างกับพาร์ตเนอร์และแจ้งราคาให้พิจารณาก่อนยืนยันการจอง" },
  { q: "รถในภาพเป็นคันที่จะได้รับหรือไม่?", a: "ภาพเป็นรถและห้องโดยสารจากพาร์ตเนอร์ที่ HUGLAO ใช้ประกอบการเลือกบริการ ทีมงานจะยืนยันรถคันที่ว่าง รูปแบบเบาะ จำนวนที่นั่ง และพื้นที่สัมภาระก่อนลูกค้าตกลงจอง" },
  { q: "เริ่มขอราคาต้องแจ้งอะไรบ้าง?", a: "ส่งวันเดินทาง ประเภทรถ จำนวนผู้โดยสาร และเบอร์โทรผ่าน LINE OA ทีมงานจะสอบถามเส้นทางและสัมภาระเพิ่มเติมก่อนเสนอราคา" },
  { q: "คณะ 20 คนพร้อมกระเป๋าใบใหญ่ใช้มินิบัสได้ไหม?", a: "จำนวนที่นั่งบอกจำนวนผู้โดยสารเท่านั้น หากทุกคนมีกระเป๋าเดินทาง ให้ทีมตรวจช่องเก็บของของคันที่ว่างก่อนเลือกรถ หรือขอเทียบกับรถขนาดใหญ่ขึ้น" },
  { q: "รถบัสเข้าโรงแรมและจุดเที่ยวได้ทุกแห่งไหม?", a: "ส่งพิกัดทางเข้าให้ทีมตรวจพื้นที่กลับรถและจุดจอด หากถนนแคบ ควรตกลงจุดนัดพบและค่าเดินทางต่อก่อนยืนยันรถ" },
] as const;

function BusPhoto({ photo }: { photo: { id: number; alt: string; caption: string } }) {
  return <figure className="bus-album-photo"><a href={`${ROOT}/bus-${photo.id}.webp`} data-bus-photo data-caption={photo.caption} aria-label={`เปิดอัลบั้ม: ${photo.caption}`}><div className="bus-album-image"><Image src={`${ROOT}/bus-${photo.id}.webp`} alt={photo.alt} fill sizes="(max-width: 767px) 85vw, 50vw" className="object-cover" /><span className="bus-photo-zoom" aria-hidden="true">↗</span></div></a><figcaption>{photo.caption}</figcaption></figure>;
}

export default function BusFleetPage() {
  return (
    <main className="bus-fleet-page bg-white">
      <Script src="/bus-album.js" strategy="afterInteractive" />
      <BreadcrumbStructuredData items={[{ name: "หน้าแรก", href: "/" }, { name: "จองรถพร้อมคนขับ", href: "/car-with-driver/" }, { name: "รถบัสและมินิบัสเที่ยวลาว", href: PATH }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Service", name: TITLE, description: DESCRIPTION, url: `${SITE.website}${PATH}`, image: `${SITE.website}${ROOT}/bus-8.webp`, provider: { "@type": "Organization", name: SITE.legalName, url: SITE.website }, areaServed: "Laos", offers: { "@type": "Offer", priceSpecification: { "@type": "UnitPriceSpecification", minPrice: 5000, priceCurrency: "THB", unitText: "วัน" }, description: "บริการเริ่มต้น 5,000 บาทต่อวัน ราคาจริงขึ้นกับรถและแผนเดินทาง" } }) }} />
      <header className="bus-fleet-hero coach-hero">
        <div className="hl-shell coach-layout">
          <div className="coach-title">
            <p className="coach-kicker">เดินทางเป็นคณะในลาว</p>
            <h1 className="font-serif-th">เหมารถบัสและมินิบัส<br/>พร้อมคนขับเที่ยวลาว</h1>
            <p className="coach-sizes">มินิบัส 20 ที่นั่ง · VIP 28 ที่นั่ง · รถบัส 45 ที่นั่ง</p>
          </div>
          <BusShowcase photos={[...exterior,...interior]}/>
          <div className="coach-book">
            <div className="coach-rate"><p>เริ่มต้น <strong>5,000</strong> บาท/วัน</p><a href="#bus-price">ดูราคา</a></div>
            <Quote place="top"/>
            <p className="coach-note">แจ้งวันเดินทางเพื่อเช็กราคาและรถที่ว่างสำหรับคณะของคุณ</p>
            <a className="coach-album-link" href="#bus-gallery">ดูภาพรถพาร์ตเนอร์ทั้ง 7 ภาพ ↗</a>
          </div>
        </div>
      </header>

      <nav className="bus-section-nav hl-shell" aria-label="หัวข้อบริการรถบัส"><a href="#fleet">เลือกรถ</a><a href="#bus-price">ราคาและการจอง</a><a href="#bus-gallery">อัลบั้มภาพ</a><a href="#bus-booking">ขั้นตอนขอราคา</a></nav>



      <section id="fleet" className="scroll-mt-24 bg-[#f7f3e9] py-12 sm:py-16"><div className="hl-shell"><p className="hl-kicker">ประเภทรถที่ให้บริการ</p><h2 className="mt-4 font-serif-th text-3xl font-bold leading-snug text-[#071d13]">3 ตัวเลือกสำหรับแผนเดินทางของคณะ</h2><div className="mt-7 grid gap-5 md:grid-cols-3">{fleet.map(item => <div key={item.capacity} className="rounded-2xl border border-[#ddd4c1] bg-white p-6"><p className="text-5xl font-bold text-[#0a2d20]">{item.capacity}<span className="ml-2 text-base font-normal">ที่นั่ง</span></p><h3 className="mt-4 text-xl font-bold text-[#0a2d20]">{item.title}</h3><p className="mt-2 text-sm font-semibold text-[#86611a]">{item.label}</p><p className="mt-4 leading-8 text-[#59645d]">{item.body}</p></div>)}</div><p className="mt-5 text-sm leading-7 text-[#687169]">แจ้งจำนวนและขนาดสัมภาระพร้อมจำนวนผู้โดยสาร เพื่อให้ทีมตรวจว่ารถและพื้นที่เก็บของเหมาะกับการเดินทางจริง</p></div></section>

      <section id="bus-price" className="scroll-mt-28 py-10"><div className="hl-shell max-w-[960px]">
        <h2 className="font-serif-th text-3xl font-bold text-[#0a2d20]">ราคาเหมารถบัสเที่ยวลาว</h2>
        <p className="my-4 leading-8">บริการเริ่มต้น <strong>5,000 บาทต่อคันต่อวัน</strong> ราคาจริงขึ้นอยู่กับขนาดรถ วันเดินทาง และเส้นทาง เลือกรถด้านล่างเพื่อขอราคาสำหรับคณะของคุณ</p>
        <table className="w-full text-left text-[#12392b]"><caption className="sr-only">เปรียบเทียบรถและขอราคาต่อคันทาง LINE OA</caption><thead className="bg-[#103b30] text-white"><tr><th scope="col" className="p-3">รถและจำนวนที่นั่ง</th><th scope="col" className="p-3">ราคาต่อคัน</th></tr></thead><tbody>
        {[...fleet].reverse().map(v=><tr key={v.capacity} className="border-b border-[#ded9c9]"><th scope="row" className="p-3">{v.title}</th><td className="p-2"><a className="inline-block py-3 font-semibold underline" aria-label={'ขอราคา '+v.title+' ทาง LINE OA'} href={quote(v.title)} data-analytics-location={'bus-price-'+v.capacity}>ขอราคา</a></td></tr>)}
        </tbody></table>
        <p className="my-5 leading-8">ก่อนเปรียบเทียบใบเสนอราคา ให้ตรวจจำนวนวันและชั่วโมงใช้รถ รวมถึงค่าน้ำมัน ทางด่วน ที่จอดรถ ค่าล่วงเวลา และที่พักคนขับกรณีค้างคืนว่ารวมรายการใดแล้วบ้าง</p>
        <div><Link className="rentalRates" href="/car-with-driver/#pricing">ดูราคาเหมารถตามเมือง →</Link></div>
        <Quote place="price"/><a className="ml-3 inline-block py-3 underline" href="tel:+66959832525">โทร 095-983-2525</a>
      </div></section>
<section id="bus-gallery" className="scroll-mt-24 bg-[#f7f3e9] py-12 sm:py-16"><div className="hl-shell"><p className="hl-kicker">ภาพรถจากพาร์ตเนอร์</p><h2 className="mt-4 font-serif-th text-3xl font-bold text-[#071d13]">ดูรถภายนอกและห้องโดยสาร</h2><p className="mt-5 max-w-[900px] leading-8 text-[#59645d]">ภาพชุดนี้ใช้ประกอบการเลือกบริการ รถคันที่จัดให้ สีรถ รูปแบบเบาะ ผังที่นั่ง และพื้นที่สัมภาระจะยืนยันอีกครั้งตามรถที่ว่าง แตะภาพเพื่อเปิดอัลบั้ม เลื่อนดูภาพถัดไปหรือเลือกจากภาพย่อได้</p><h3 className="mt-8 text-2xl font-bold text-[#0a2d20]">ภายนอกรถบัสและมินิบัส</h3><p className="mt-2 text-sm text-[#687169]">4 ภาพ · แตะเพื่อดูภาพเต็ม</p><div data-bus-album className="bus-album-grid bus-album-exterior">{exterior.map(photo => <BusPhoto key={photo.id} photo={photo} />)}</div><h3 className="mt-10 text-2xl font-bold text-[#0a2d20]">ตัวอย่างห้องโดยสาร</h3><p className="mt-2 text-sm text-[#687169]">3 ภาพ · แตะเพื่อดูภาพเต็ม</p><div data-bus-album className="bus-album-grid bus-album-interior">{interior.map(photo => <BusPhoto key={photo.id} photo={photo} />)}</div><p className="mt-4 text-sm leading-7 text-[#687169]">สีรถและรูปแบบห้องโดยสารขึ้นอยู่กับคันที่ว่าง ทีมงานจะส่งภาพและยืนยันจำนวนที่นั่งของรถที่จัดให้ก่อนจอง</p></div></section>

      

      <section className="py-10"><div className="hl-shell max-w-[960px]">
        <h2 className="font-serif-th text-3xl font-bold">ตัวอย่างเส้นทางสำหรับกรุ๊ปทัวร์และคณะดูงาน</h2>
        <div className="mt-6 space-y-6 leading-8">
          <div><h3 className="text-xl font-bold"><Link className="underline" href="/routes/vientiane-city/">เหมารถบัสเที่ยวเวียงจันทน์ 1 วัน</Link></h3><p>เริ่มที่โรงแรม แวะประตูชัยและพระธาตุหลวง พักมื้อกลางวัน แล้วเผื่อช่วงบ่ายสำหรับดูงาน หากมีผู้สูงอายุ ให้ตรวจระยะเดินจากจุดจอดถึงทางเข้าก่อนจัดลำดับสถานที่</p></div>
          <div><h3 className="text-xl font-bold"><Link className="underline" href="/routes/vientiane-vang-vieng/">เวียงจันทน์–วังเวียง 2 วัน 1 คืน</Link></h3><p>วันแรกออกจากเวียงจันทน์ ฝากกระเป๋าที่โรงแรมแล้วเที่ยวริมแม่น้ำซอง วันที่สองเลือกจุดเที่ยวที่รถเข้าถึงได้ก่อนกลับ หากไปบลูลากูน ให้ทีมตรวจทางเข้าและประเมินค่ารถต่อสำหรับคณะก่อนจอง</p></div>
          <div><h3 className="text-xl font-bold"><Link className="underline" href="/luang-prabang/">พาคณะเที่ยวหลวงพระบางหลังลงรถไฟ</Link></h3><p>แจ้งขบวนและเวลาถึงสถานีเพื่อประเมินจุดรับพร้อมกระเป๋า แยกช่วงส่งของที่โรงแรมออกจากช่วงเดินชมเมืองเก่า และยืนยันจุดขึ้นรถขากลับที่ทั้งคณะหาได้ง่าย</p></div>
        </div><p className="mt-5">เส้นทางเหล่านี้ปรับได้ตามรถที่มีในพื้นที่และจุดจอดที่อนุญาต หากเดินทางกลุ่มเล็ก <Link className="underline" href="/van-laos/">เปรียบเทียบราคาเหมารถตู้เที่ยวลาว</Link></p>
      </div></section>
      <section id="bus-booking" className="scroll-mt-28 bg-[#f7f3e9] py-10"><div className="hl-shell max-w-[960px]"><h2 className="text-2xl font-bold">วิธีขอราคาและจองรถบัส</h2><ol className="mt-4 list-decimal space-y-3 pl-6 leading-7"><li>แจ้งวันเดินทาง ประเภทรถ จำนวนผู้โดยสาร และเบอร์โทร</li><li>ทีม HUGLAO ตรวจรถพาร์ตเนอร์ที่ว่างตามเส้นทาง พร้อมสอบถามจำนวนกระเป๋าและจุดรับส่ง</li><li>ตรวจภาพรถ จำนวนที่นั่ง ยอดรวม และเงื่อนไขชำระเงินหรือยกเลิกก่อนยืนยันการจอง</li></ol></div></section>

      <section className="bg-[#f7f3e9] py-12 sm:py-16"><div className="hl-shell max-w-[960px]"><h2 className="font-serif-th text-3xl font-bold text-[#071d13]">คำถามที่พบบ่อย</h2><div className="mt-6 divide-y divide-[#ddd4c1]">{faqs.map(faq => <details key={faq.q} className="py-5"><summary className="cursor-pointer text-lg font-bold leading-8 text-[#0a2d20]">{faq.q}</summary><p className="mt-3 leading-8 text-[#59645d]">{faq.a}</p></details>)}</div></div></section>
      <section className="bg-[#0a2d20] py-12 text-white sm:py-16"><div className="hl-shell max-w-[960px]"><h2 className="font-serif-th text-3xl font-bold leading-snug">มีแผนเดินทางเป็นคณะแล้ว?<br />ให้ HUGLAO ช่วยเช็กรถว่าง</h2><p className="mt-5 leading-8 text-[#d5ddd6]">แจ้งวันเดินทาง ประเภทรถ จำนวนผู้โดยสาร และเบอร์โทร ทีมงานจะตรวจรถว่างและแจ้งราคาตามเส้นทางของคณะ</p><Quote place="bottom"/></div></section>
    </main>
  );
}


