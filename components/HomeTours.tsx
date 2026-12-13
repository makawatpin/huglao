"use client"
import Image from "next/image"
import Link from "next/link"
import {useParty,rideLabel} from "./TourCompare"
import {trips,pathFor,imageFor,duration,money} from "@/data/tours"
import {lineBase} from "@/data/booking"
import fares from "@/data/tour-prices.json"
import library from "@/data/tour-library.json"
const {plans}=library
import s from "./HomeTours.module.css"

const stories=[
 "แวะเวียงจันทน์ก่อนขึ้นไปพักวังเวียงหนึ่งคืน เลือกเที่ยวถ้ำจัง คาเฟ่ หรือขึ้นผาหนามไซ",
 "พักริมน้ำลิก ไหว้พระที่วัดสินไซยาราม แล้วตื่นเช้ามาชมหมอกเหนือแนวเขา",
 "พักเมืองเฟืองและวังเวียงเมืองละคืน เริ่มที่น้ำลิกแล้วเลือกเที่ยวถ้ำ คาเฟ่ หรือเดินขึ้นผา",
 "พักวังเวียงสองคืน มีเวลาเต็มวันสำหรับลากูน คาเฟ่ริมทุ่ง หรือออกไปลุยบนเส้นทางภูเขา"
, "เที่ยวเวียงจันทน์แบบส่วนตัว พักในเมืองหนึ่งคืน เลือกไหว้พระ ชิมอาหาร เดินตลาดริมโขง หรือใช้เวลาชมงานไม้ที่พิพิธภัณฑ์ศิลปะลาว"]
export default function HomeTours(){
 const {ready,n,vehicle,options,update,query}=useParty()
 const quote=n===11
 const pickup=(v:string)=>v.startsWith("SUV")?"SUV · ด่านลาว":v.includes("หนองคาย")?"รถตู้ · หนองคาย":"รถตู้ · ด่านลาว"
 const price=(i:number)=>Math.min(...(fares[i][n-2]||[]).filter(r=>!vehicle||r.vehicle===vehicle).map(r=>r.price))
 const lead=trips.reduce((best,_,i)=>price(i)<price(best)?i:best,0)
 const group=quote?"11 คนขึ้นไป":n+" คน"
 const line=lineBase+encodeURIComponent(["สนใจทัวร์ส่วนตัว วังเวียง / เมืองเฟือง / เวียงจันทน์",group,vehicle?rideLabel(vehicle):"ขอคำแนะนำรถและจุดรับ","วันเดินทาง "].join("\n"))
 return <>
 <section className={s.hero} data-placement="home_tour_hero">
 <Image priority width={1440} height={900} src={imageFor(trips[3].photo)} alt={trips[3].alt}/>
 <div className={s.copy}>
 <p className={s.kicker}>ทัวร์ลาวส่วนตัว · 2–3 วัน</p>
 <h1 className="font-serif-th">วังเวียง เมืองเฟือง<br/>และเวียงจันทน์</h1>
 <p>เลือกได้ 5 ทริป 17 โปรแกรม ปรับจุดแวะได้<br/>รวมรถพร้อมคนขับ ที่พัก 3 ดาวขึ้นไป และอาหารเช้า</p>
 </div></section>
 <section id="private-tours" className={s.wrap} data-placement="home_tour_picker">
 <div className={s.panel}>
 <div aria-live="polite">{!ready?<p className="min-h-24">กำลังคำนวณราคา</p>:quote?<h2>จัดทริปสำหรับ 11 คนขึ้นไป</h2>:<>
 <p className={s.fare}>เริ่ม <b>{money(price(lead))}</b> บาท/คน</p>
 <p>{trips[lead].coverTitle} {duration(trips[lead])} · {group} · รวม {money(price(lead)*n)} บาท</p>
 <small>{rideLabel(vehicle||fares[lead][n-2].reduce((a,b)=>a.price<b.price?a:b).vehicle)}</small></>}</div>
 <details className="partyAdjust"><summary>เปลี่ยนจำนวนคนและจุดรับ</summary><div className={s.fields}>
 <label>ผู้เดินทาง<select value={n} onChange={e=>{const count=+e.target.value,rows=fares[0][count-2]||[];update(count,rows.some(r=>r.vehicle===vehicle)?vehicle:rows.length===1?rows[0].vehicle:"")}}>{Array.from({length:10},(_,j)=><option key={j} value={j+2}>{j===9?"11+":j+2} คน</option>)}</select></label>
 {!quote&&<label>รถและจุดรับ<select value={vehicle} disabled={options.length===1} onChange={e=>update(n,e.target.value)}>{options.length>1&&<option value="">ทุกตัวเลือก</option>}{options.map(r=><option key={r.vehicle} value={r.vehicle}>{pickup(r.vehicle)}</option>)}</select></label>}
 </div>
 </details>{vehicle.includes("หนองคาย")&&<p>รวมรถรับแล้ว ผู้เดินทางชำระค่าข้ามด่านเอง</p>}
 <div className={s.actions}><a href="#trip-list">ดู 5 ทริป ↓</a><a href={line}>ขอราคาทาง LINE</a></div>
 </div>
 <div id="trip-list" className={s.heading}><h2 className="font-serif-th">เลือกทริปของคุณ</h2><p>{!ready?"กำลังอ่านตัวเลือกของคุณ":quote?"ทีมงานจัดรถและเสนอราคาตามจำนวนคนจริง":"ราคาช่วงปกติสำหรับ "+group+" · ค่าเข้า กิจกรรม มื้อกลางวันและเย็นจ่ายเอง"}</p></div>
 <div className={s.grid}>{[0,3,1,2,4].map(i=>{const t=trips[i];return <Link key={t.slug} href={pathFor(t)+query}>
 <div className={s.photo}><Image width={680} height={400} src={imageFor(t.photo)} alt={t.alt}/><strong>{duration(t)}</strong></div>
 <div className={s.body}><h3>{t.coverTitle}</h3><p>{stories[i]}</p>
 <div className={s.total}>{!ready?<span>กำลังคำนวณราคา</span>:quote?<b>สอบถามราคากลุ่ม</b>:<><span>{!vehicle&&"เริ่ม "}<b>{money(price(i))}</b> บาท/คน</span><small>{vehicle?"รวม":"เริ่มรวม"} {money(price(i)*n)} บาท · {group}</small></>}</div>
 <b className={s.more}>เลือกดู {plans[i].length} โปรแกรม →</b></div>
 </Link>})}</div>
 <p>วันหยุดและเทศกาล กรุณายืนยันราคาและห้องว่างอีกครั้งก่อนจอง</p>
 <div className={s.actions}><Link href={"/tours/"+query}>เทียบราคา</Link><a href={line}>เช็กวันว่างทาง LINE</a></div>
 <Link className={s.car} href="/car-with-driver/">มีที่พักแล้ว? ดูบริการเหมารถพร้อมคนขับ →</Link>
 </section></>
}


