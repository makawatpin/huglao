import { serviceLine } from "@/data/booking";

import { PhoneMenu } from "./Contacts";
import { formatRouteLabel } from "@/lib/route-label";
import { LOCAL_VAN_TERMS } from "@/data/city-services";

import CityPriceTabs from "@/components/CityPriceTabs";

import { CITY_SERVICES, CITY_PRICES, type CitySlug } from "@/data/city-services";
import { CURRENT_PRICE_ROWS, PRICE_INCLUDES, THAI_SIDE_PICKUP_FEES, PRICE_TERMS, formatPrice } from "@/data/pricing";

type Row = { id: string; category: "transfer" | "charter"; name: string; duration: string; van: string; suv: string | null; note?: string };
type Props = { city?: CitySlug; vanOnly?: boolean; localOnly?: boolean; title?: string };

function rowsFor(city: CitySlug): Row[] {
  if (city === "vientiane") return CURRENT_PRICE_ROWS.map(r => ({ id: r.id, category: r.category, name: r.routeName, duration: r.duration, van: formatPrice(r.prices.standardVan).replace(" บาท", ""), suv: formatPrice(r.prices.sedanSuv).replace(" บาท", "") }));
  return CITY_PRICES[city].map(r => ({ id: r.id, category: r.category, name: r.name, duration: r.duration, van: `${r.min.toLocaleString("en-US")}${r.max ? `–${r.max.toLocaleString("en-US")}` : ""}`, suv: null, note: r.id === "vv-day" ? undefined : r.note }));
}

function Rates({ rows }: { rows: Row[] }) {
  return <dl className="divide-y divide-[#e6e0d4]">
    {rows.map((row,index) => <div key={row.id} data-city-price-row={row.id} className="grid gap-2 py-4 sm:grid-cols-2">
      <dt className="font-semibold">{rows[index-1]?.name === row.name ? <span className="sr-only">{row.name}</span> : formatRouteLabel(row.name)}
        <span className="block font-normal text-[#52645b]">{row.duration}</span>
        {row.note && <span className="block font-normal">{row.note}</span>}
      </dt>
      <dd className="flex flex-wrap gap-x-6 gap-y-2 sm:justify-end">
        {row.suv && <span>เก๋ง/SUV <strong className="text-lg text-[#79540c]">{row.suv}</strong></span>}
        <span>รถตู้ <strong className="text-lg text-[#79540c]">{row.van}</strong></span>
      </dd>
    </div>)}
  </dl>;
}

const term = (title:string) => PRICE_TERMS.find(item => item.title === title)?.detail;

export default function CityPriceTables({city,vanOnly=false,localOnly=false,title}:Props){
  const cities = Object.values(CITY_SERVICES).filter(c => (!city || c.slug===city) && (!localOnly || c.slug!=="vientiane"));
  return <div data-city-price-tables className="text-base leading-7 text-[#123629]">
    {title && <h2 className="mb-4 text-2xl font-bold">{title}</h2>}
    {cities.length>1 && <p className="mb-4">เลือกเมืองที่เริ่มเดินทางเพื่อดูราคาและเงื่อนไขของแต่ละพื้นที่</p>}
    <CityPriceTabs cities={cities} panels={cities.map(c=>{
      const capital=c.slug==="vientiane";
      const rows=rowsFor(c.slug).map(row=>vanOnly?{...row,suv:null}:row);
      const priority = (row: Row) => row.name.includes("น้ำงึม") ? 2 : Number(row.id === "vv-half");
      rows.sort((a,b) => priority(a) - priority(b));
      const single = rows.filter(row => row.category === "transfer");
      const transfers = single.filter(row => !row.id.startsWith("vientiane-"));
      const intercity = single.filter(row => row.id.startsWith("vientiane-"));
      const charters = rows.filter(row => row.category === "charter");
      const daily = charters.filter(row => !row.duration.includes("คืน"));
      const overnight = charters.filter(row => row.duration.includes("คืน"));
      return <section key={c.slug} id={"city-price-"+c.slug} className="scroll-mt-28 rounded-2xl border border-[#ddd4c1] bg-white p-4 sm:p-7">
        <h3 className="font-serif-th text-2xl font-bold">เริ่มรับใน{c.name}</h3>
        <p className="mt-2">{capital?"รถตู้ 10–13 ที่นั่ง":LOCAL_VAN_TERMS.vehicle} · เต็มวัน {capital?term("เวลาบริการ"):LOCAL_VAN_TERMS.fullDay}</p>
        <p>จำนวนที่นั่งที่ใช้ได้ขึ้นอยู่กับสัมภาระและรถที่ยืนยัน</p>
        <p className="mt-4 font-semibold">ราคาต่อคัน (บาท)</p>
        <h4 className="mt-5 rounded-lg bg-[#f6f1e6] px-4 py-3 text-xl font-bold">เหมารถเที่ยวรายวัน{c.slug==="vang-vieng" && "และครึ่งวัน"}</h4>
        <Rates rows={daily} />
        <h4 className="mt-7 rounded-lg bg-[#f6f1e6] px-4 py-3 text-xl font-bold">เหมารถหลายวันและค้างคืน</h4>
        {overnight.length ? <>
          <p className="mt-3">ราคาต่อคันตลอดทริปตามจำนวนวันที่ระบุ ที่พักของผู้เดินทางคิดแยก</p>
          <Rates rows={overnight} />
        </> : <p className="my-4">ทริปค้างคืนเริ่มจาก{c.name} คิดราคาตามเส้นทางและจำนวนวัน ขอราคาทริปของคุณได้ทาง LINE</p>}
        <div data-placement={"charter_end_"+c.slug} className="my-5 flex flex-wrap items-start gap-3">
          <a data-city={c.slug} data-analytics-location="pricing_section" href={serviceLine("/"+c.slug+"/")} className="hl-button-primary">ขอราคาผ่าน LINE OA</a>
          <PhoneMenu />
        </div>
        <h4 className="mt-7 rounded-lg bg-[#f6f1e6] px-4 py-3 text-xl font-bold">บริการรับ–ส่งเที่ยวเดียว</h4>
        <Rates rows={transfers} />
        {intercity.length>0&&<><h4 className="mt-7 rounded-lg bg-[#f6f1e6] px-4 py-3 text-xl font-bold">รถเที่ยวเดียวระหว่างเมืองและนอกตัวเมือง</h4><Rates rows={intercity} /></>}
        <h4 className="mb-2 mt-6 text-xl font-bold">ก่อนจองรถที่{c.name}</h4>
        <div className="divide-y divide-[#ddd4c1] border-y border-[#ddd4c1] pb-1 [&_summary]:cursor-pointer [&_summary]:py-3 [&_summary]:font-semibold [&_p]:pb-3">
          <details><summary>ราคานี้รวมอะไรบ้าง</summary><p>{capital?"ค่ารถ "+PRICE_INCLUDES:LOCAL_VAN_TERMS.includes}</p><p>ไม่รวมค่าเข้าสถานที่ กิจกรรม อาหารและที่พักของผู้เดินทาง</p></details>
          <details><summary>ค่าล่วงเวลาและขอบเขตเส้นทาง</summary><p>เกินเวลาที่ตกลง {capital?term("เกินเวลาบริการ"):LOCAL_VAN_TERMS.overtime+" บาท/ชั่วโมง"}</p><p>{c.scope}</p></details>
          {capital && <details><summary>รับเพิ่มจากหนองคายหรืออุดรธานี</summary><p>เฉพาะทริปเริ่มในเวียงจันทน์ คิดเพิ่มจากราคาทริปต่อคัน</p>{THAI_SIDE_PICKUP_FEES.map(item=><p key={item.label}>{item.label} +{formatPrice(item.price)}</p>)}</details>}
          <details><summary>การจองและมัดจำ</summary><p>แจ้งวันเดินทาง ประเภทรถ จำนวนผู้โดยสาร และเบอร์โทร ทีมงานจะยืนยันรถ จุดรับ และราคาก่อนจอง</p><p>มัดจำ {term("มัดจำ")}</p></details>
        </div>

      </section>;
    })}/>
  </div>;
}
