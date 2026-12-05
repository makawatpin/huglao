import {startingFare} from "@/data/tour-summary"
"use client"
import Image from "next/image"
import Link from "next/link"
import {useParty,rideLabel,Picker,SelectedPrice} from "./TourCompare"
import {trips,pathFor,imageFor,duration,money,border} from "@/data/tours"
import {lineBase} from "@/data/booking"
import fares from "@/data/tour-prices.json"
import s from "./HomeTours.module.css"

const stories = [
 "แวะถ้ำจัง เล่นน้ำที่ลากูน แล้วพักวังเวียงหนึ่งคืน",
 "ใช้เวลาช่วงเย็นริมน้ำลิก ตื่นเช้ามาชมวิวภูเขา",
 "พักเมืองละคืน จากริมน้ำลิกไปเที่ยววังเวียง",
 "พักวังเวียงสองคืน มีเวลาเที่ยวเต็มวันโดยไม่ต้องย้ายโรงแรม"
]
export default function HomeTours(){
 const {n,vehicle,options,update,query,chosen}=useParty()
 const price=(i:number)=>fares[i][n-2]?.find(r=>r.vehicle===vehicle)?.price??Math.min(...fares[i].flat().map(r=>r.price))
 const ride=rideLabel(vehicle)
 const line=lineBase+encodeURIComponent(["สนใจทัวร์ส่วนตัว วังเวียง / เมืองเฟือง","วันเดินทาง: ","ประเภทรถ: "+(chosen?ride:""),"จำนวนผู้เดินทาง: "+(n===11?"11 คนขึ้นไป":chosen?n+" คน":""),"เบอร์โทร: "].join("\n"))
 return <>
 <section className={s.hero} data-placement="home_tour_hero">
 <Image priority width={1440} height={900} src={imageFor(trips[3].photo)} alt={trips[3].alt}/>
 <div className={s.copy}>
 <p className={s.kicker}>ทัวร์ลาวส่วนตัว　 /　 2–10 คน</p>
 <h1 className="font-serif-th">เที่ยววังเวียง<br/>และเมืองเฟือง</h1>
 <p>ออกจากเวียงจันทน์ · 2 วัน 1 คืน หรือ 3 วัน 2 คืน<br/>รวมรถพร้อมคนขับ ที่พัก 3 ดาวขึ้นไป และอาหารเช้า</p>
 <p className={s.fare}>เริ่ม <b>{money(Math.min(...trips.map((_,i)=>price(i))))}</b> บาท/คน</p>
 <small>{chosen?n+" คน · "+ride:"ตัวอย่างราคาต่ำสุด · วังเวียง 2 วัน 1 คืน รถตู้ 10 คน รับฝั่งลาว"}</small>
 <div className={s.actions}><a href="#private-tours">เทียบราคา 4 ทริป ↓</a><a href={line}>ขอราคาผ่าน LINE OA</a></div>
 <Link className={s.car} href="/car-with-driver/">มีที่พักแล้ว? ดูราคาเหมารถ</Link>
 </div></section>
 <section id="private-tours" className={s.wrap} data-placement="home_tour_picker">
 <h2 className="font-serif-th">เลือกทริปให้กลุ่มของคุณ</h2>
 <p>เปลี่ยนจำนวนคนและจุดรับเพื่อดูราคาทั้งกลุ่ม</p>
 <Picker/><p className={s.note}>จ่ายค่าเข้า กิจกรรม มื้อกลางวันและเย็นเอง<br/>วันหยุดยาวและเทศกาล โปรดเช็กราคาอีกครั้ง</p>
 <div className={s.grid}>{trips.map((t,i)=><Link key={t.slug} href={pathFor(t)+query}>
 <Image width={680} height={400} src={imageFor(t.photo)} alt={t.alt}/>
 <div><strong>{duration(t)}</strong><h3>{t.coverTitle}</h3><p>{stories[i]}</p>
 <SelectedPrice index={i} fallback={<p>{startingFare(t)}</p>}/><b>ดูแผนเที่ยว →</b></div>
 </Link>)}</div>
 <div className={s.actions}><Link href={"/tours/"+query}>ดูตารางเทียบราคา</Link><a href={line}>เช็กวันว่างผ่าน LINE OA</a></div>
 </section></>
}
