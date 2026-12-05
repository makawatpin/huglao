import Image from "next/image"
import Link from "next/link"
import prices from "@/data/tour-prices.json"
import {trips,duration,imageFor,money,pathFor,type Trip} from "@/data/tours"
import "@/app/tours/tours.css"
export function From({trip}:{trip:Trip}){
 const rows=prices[trips.indexOf(trip)],min=Math.min(...rows.flat().map(x=>x.price))
 const sizes=rows.flatMap((a,j)=>a.some(x=>x.price===min)?[j+2]:[])
 const group=sizes.length===1?String(sizes[0]):sizes[0]+"–"+sizes[sizes.length-1]
 return <div className="tp-from">{trip===trips[3]?"ประมาณการเริ่ม":"เริ่ม"} {money(min)} บาท/คน <small>รถตู้รับด่านฝั่งลาว · {group} คน · จ่ายค่าเข้าและกิจกรรมเอง</small></div>
}
export default function TourCards({exclude}:{exclude?:string}){return <section className="tp-cards"><h2>{exclude?"ดูทริปอื่น":"แพ็กเกจเที่ยวลาวส่วนตัว"}</h2><div>{[trips[0],trips[3],trips[1],trips[2]].filter(t=>t.slug!==exclude).map(t=><Link key={t.slug} href={pathFor(t)}><Image src={imageFor(t.photo)} width={640} height={400} alt={t.alt}/><div>{duration(t)}<h3>{t.name}</h3><From trip={t}/><b>ดูโปรแกรมและราคา →</b></div></Link>)}</div></section>}
