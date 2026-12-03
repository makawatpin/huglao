import Image from "next/image";
import Link from "next/link";
import { CITY_PRICES, CITY_SERVICES } from "@/data/city-services";
import { getPriceRow, formatPrice } from "@/data/pricing";
import { SITE } from "@/data/site";

const cities = [
  { slug:"vientiane", image:"/images/vientiane-landmarks/that-luang-wide.webp", intro:"ไหว้พระธาตุหลวง แวะประตูชัย แล้วเดินเล่นริมโขง" },
  { slug:"vang-vieng", image:"/images/vang-vieng-scenery/river-limestone-mountains.webp", intro:"ชมภูเขาริมน้ำซอง แวะบลูลากูนและคาเฟ่" },
  { slug:"luang-prabang", image:"/assets/dest-luangprabang.webp", intro:"เดินชมย่านเมืองเก่า หรือเพิ่มน้ำตกตาดกวางสีในทริปเต็มวัน" },
] as const;

const labels: Record<string,string> = {
  "vv-station":"สถานีรถไฟ ↔ โรงแรมในเมือง",
  "vv-half":"ครึ่งวัน ไม่เกิน 5 ชั่วโมง",
  "vv-day":"เต็มวันในเมือง",
  "lp-airport":"สนามบิน ↔ โรงแรมในเมือง",
  "lp-city":"เต็มวันในเมือง",
  "lp-kuang-si":"เต็มวันในเมืองและตาดกวางสี",
};

export default function VanCities(){
  return <section className="bg-[#f7f3e9] py-12 text-[#0a2d20]" data-placement="van_city_cards">
    <div className="hl-shell">
      <h2 className="font-serif-th text-3xl font-bold lg:text-5xl">เริ่มเที่ยวจากเมืองไหน?</h2>
      <p className="mt-3 leading-7">ราคารถตู้พร้อมคนขับต่อคัน · รับส่งเที่ยวเดียว หรือเหมาเต็มวัน 08.00–18.00 น.</p>
      <div className="mt-7 grid gap-6 lg:grid-cols-3">
        {cities.map(({slug,image,intro})=>{
          const name = CITY_SERVICES[slug].name;
          const rows = slug === "vientiane" ? [
            {label:"ด่านท่านาแล้ง → ตัวเมือง",price:getPriceRow("thanaleng-city").prices.standardVan},
            {label:"เต็มวันในเมือง",price:getPriceRow("vientiane-city-1d").prices.standardVan},
          ] : CITY_PRICES[slug].filter(row=>labels[row.id]).map(row=>({label:labels[row.id],price:row.min}));
          return <article key={slug} className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-[#ded6c3] bg-white shadow-sm">
            <Image unoptimized src={image} alt={name} width={800} height={450} className="aspect-[2/1] h-auto w-full object-cover"/>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-serif-th text-3xl font-bold">{name}</h3>
              <p className="mt-2 leading-7 text-[#47594f]">{intro}</p>
              <dl className="my-4 divide-y divide-[#ede7da]">
                {rows.map(row=><div key={row.label} className="flex items-baseline justify-between gap-3 py-3">
                  <dt>{row.label}</dt>
                  <dd className="whitespace-nowrap text-lg font-bold text-[#79540c]">{formatPrice(row.price)}</dd>
                </div>)}
              </dl>
              <Link className="mt-auto rounded-full bg-[#103829] px-4 py-3 text-center font-semibold text-white" href={"/"+slug+"/"}>ดูเส้นทางและราคา{name} →</Link>
            </div>
          </article>;
        })}
      </div>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-5">
        <a className="hl-button-primary" href={SITE.lineUrl}>ขอราคาผ่าน LINE OA</a>
        <a className="underline" href="#pricing">ดูราคาทุกเส้นทาง</a>
      </div>
    </div>
  </section>;
}
