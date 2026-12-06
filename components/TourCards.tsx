import TourCompare from "./TourCompare"
import TourCover from "./TourCover"
import Link from "next/link"
import {fareSummary} from "@/data/tour-summary"
import {trips,pathFor,type Trip} from "@/data/tours"
import "@/app/tours/tours.css"
export function From({trip}:{trip:Trip}){
 const {price,terms}=fareSummary(trip)
 return <div className="tp-from">{price} <small>{terms} · จ่ายค่าเข้าและกิจกรรมเอง</small>
</div>
}
export default function TourCards({exclude,eager=false}:{exclude?:string;eager?:boolean}){if(!exclude)return <TourCompare covers={trips.map((t,i)=><TourCover key={t.slug} trip={t} eager={eager&&i===0}/>)} />;return <section className="tp-cards">
<h2>{exclude?"ดูทริปอื่น":"แพ็กเกจเที่ยวลาวส่วนตัว"}</h2>
<div>{[trips[0],trips[3],trips[1],trips[2],trips[4]].filter(t=>t.slug!==exclude).map(t=>
<Link key={t.slug} href={pathFor(t)}>
<TourCover trip={t} eager={eager && t===trips[0]}/>
<div>
<p className="tour-caption">{t.coverLine}</p>
<From trip={t}/>
<b>ดูโปรแกรมและราคา →</b>
</div>
</Link>)}</div>
</section>}
