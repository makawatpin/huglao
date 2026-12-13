import Link from "next/link"
import { serviceLine } from "@/data/booking";
import { SITE } from "@/data/site";
import { getPriceRow, formatPrice } from "@/data/pricing";

export const contacts = [
  {name:"เทป", number:SITE.phoneDisplay, href:SITE.phoneHref, id:"tape"},
  {name:"เอ็ม", number:"086-523-8675", href:"tel:0865238675", id:"em"},
  {name:"อาว", number:"088-491-5759", href:"tel:0884915759", id:"ao"},
];

export function Phones(){
  return <div>{contacts.map(person =>
    <a key={person.id} href={person.href} data-contact={person.id}
      className="flex min-h-11 items-center gap-2 underline underline-offset-4">
      {person.name} {person.number}
    </a>
  )}</div>;
}

export function PhoneMenu(){
  return <details className="px-2">
    <summary className="cursor-pointer py-3 underline">โทรหาทีมงาน</summary>
    <Phones />
  </details>;
}

export function BorderRide({showMap=true}:{showMap?:boolean}){
  const prices = getPriceRow("thanaleng-city").prices;
  return <aside data-placement="border_steps" className="my-7 rounded-3xl bg-[#0a2d20] p-6 text-white">
    <h3 className="font-serif-th text-2xl font-bold">ข้ามด่านเรียบร้อยแล้ว มีรถรับหรือยัง?</h3>
    <p className="my-4 leading-7">HUGLAO มีรถส่วนตัวพร้อมคนขับ รับจากด่านท่านาแล้งฝั่งลาว</p>
    <ul className="mb-4 list-disc pl-5 leading-8"><li>ส่งโรงแรมในเวียงจันทน์</li><li>ส่งสถานีรถไฟลาว–จีน</li><li>เหมารถเที่ยวเวียงจันทน์</li><li>เดินทางต่อวังเวียงและเมืองเฟือง</li></ul>
    <p>รับส่งเข้าเมืองเวียงจันทน์เที่ยวเดียว ราคาต่อคัน</p>
    <p>เก๋ง/SUV {formatPrice(prices.sedanSuv)} · รถตู้ {formatPrice(prices.standardVan)}</p>
    <div className="mt-5 flex flex-wrap items-center gap-4">
      <a className="hl-button-primary" data-service-type="transfer" data-analytics-location="article_cta" href={serviceLine("/vientiane/thanaleng-transfer/")}>สอบถามราคาและเช็กรถว่างผ่าน LINE</a>
      <Link className="underline" href="/vientiane/thanaleng-transfer/">ดูเส้นทางและค่าบริการรถรับส่ง</Link>
      {showMap&&<Link className="underline" href="/articles/thanaleng-border/">แผนที่และจุดนัดพบที่ด่าน</Link>}
      <PhoneMenu />
    </div>
  </aside>;
}
