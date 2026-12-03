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

export function BorderRide(){
  const prices = getPriceRow("thanaleng-city").prices;
  return <aside data-placement="border_steps" className="my-7 rounded-3xl bg-[#0a2d20] p-6 text-white">
    <h3 className="font-serif-th text-2xl font-bold">
      <a href="/vientiane/thanaleng-transfer/">ผ่านด่านแล้วไปเวียงจันทน์อย่างไร? ดูรถรับส่งด่านท่านาแล้ง →</a>
    </h3>
    <p className="my-4 leading-7">หลังผ่าน ตม. ฝั่งลาว พบคนขับที่จุดนัดหมาย รถส่วนตัวไปตัวเมืองเวียงจันทน์เที่ยวเดียว คิดราคาต่อคัน</p>
    <p>เก๋ง/SUV {formatPrice(prices.sedanSuv)} · รถตู้ {formatPrice(prices.standardVan)}</p>
    <div className="mt-5 flex flex-wrap items-center gap-4">
      <a className="hl-button-primary" href={SITE.lineUrl}>ขอราคาผ่าน LINE OA</a>
      <a className="underline" href="/vientiane/thanaleng-transfer/">ดูจุดรับและราคาเส้นทางอื่น</a>
      <PhoneMenu />
    </div>
  </aside>;
}
