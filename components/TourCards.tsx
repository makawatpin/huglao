import Image from "next/image"
import Link from "next/link"
import {fareSummary} from "@/data/tour-summary"
import {trips,duration,imageFor,pathFor,type Trip} from "@/data/tours"
import "@/app/tours/tours.css"
export function From({trip}:{trip:Trip}){
 const {price,terms}=fareSummary(trip)
 return <div className="tp-from">{price} <small>{terms} · จ่ายค่าเข้าและกิจกรรมเอง</small></div>
}
export default function TourCards({exclude}:{exclude?:string}){return <section className="tp-cards"><h2>{exclude?"ดูทริปอื่น":"แพ็กเกจเที่ยวลาวส่วนตัว"}</h2><div>{[trips[0],trips[3],trips[1],trips[2]].filter(t=>t.slug!==exclude).map(t=><Link key={t.slug} href={pathFor(t)}><Image src={imageFor(t.photo)} width={640} height={400} alt={t.alt}/><div>{duration(t)}<h3>{t.name}</h3><From trip={t}/><b>ดูโปรแกรมและราคา →</b></div></Link>)}</div></section>}
