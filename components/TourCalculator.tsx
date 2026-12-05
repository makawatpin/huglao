"use client"
import {useState} from "react"
import prices from "@/data/tour-prices.json"
import {border,money,trips} from "@/data/tours"
import {tourContact} from "@/data/booking"
export default function Calculator({index}:{index:number}){
 const [n,set]=useState(4)
 return <section id="tour-price" className="tp-box"><h2>ราคาแพ็กเกจทัวร์ส่วนตัว</h2>
 <p>ราคาช่วงปกติ · เทศกาลและวันหยุดยาว โปรดสอบถามอีกครั้งเพื่อเช็กรถและราคาที่พัก</p><label htmlFor="party">จำนวนผู้เดินทาง</label><select id="party" value={n} onChange={e=>set(Number(e.target.value))}>{prices[index].map((_,j)=><option key={j} value={j+2}>{j+2} คน</option>)}</select>
 <div aria-live="polite">{prices[index][n-2].map(({vehicle,price})=><div className="tp-rate" key={vehicle}>{vehicle.startsWith("SUV")?"SUV · ไม่มีไกด์":"รถตู้พร้อมไกด์"} · รับ{vehicle.includes("หนองคาย")?"หนองคาย":"ด่านฝั่งลาว"}<strong>{money(price)} บาท/คน</strong>รวม {money(price*n)} บาท สำหรับ {n} คน{vehicle.includes("หนองคาย")&&<p className="tp-warn">{border}</p>}</div>)}
 <p>{n===3?"พักห้องเดียวพร้อมเตียงเสริมและอาหารเช้า กรุณาตรวจเตียงว่าง":"พัก "+Math.ceil(n/2)+" ห้องต่อคืน"} · โปรดแจ้งจำนวนกระเป๋าเพื่อตรวจพื้นที่รถ</p></div>
 <p>ค่าเข้าชม กิจกรรม มื้อกลางวันและมื้อเย็นจ่ายเอง หากมีเด็ก ต้องการห้องเดี่ยว หรือให้รถตู้รับที่สนามบินอุดรธานี สอบถามราคาแยกผ่าน LINE OA</p>
 <p>มัดจำ 50% ส่วนที่เหลือชำระหลังจบทริป <a href="#booking">ดูเงื่อนไขการเปลี่ยนผู้เดินทางก่อนจอง</a></p><a className="tp-line" data-analytics-location="tour_price" href={tourContact(trips[index],n)}>ขอราคาผ่าน LINE OA</a> <a data-analytics-location="tour_price" href="tel:0959832525">โทร 095-983-2525</a>
 <p><a href="#stay">ดูที่พัก</a> · <a href="#booking">วิธีจองและมัดจำ</a></p><details><summary>ดูราคาทุกขนาดกลุ่ม</summary>{prices[index].map((a,j)=><p key={j}><b>{j+2} คน</b>{a.map(r=><span key={r.vehicle} className="block">{r.vehicle} · {money(r.price)} บาท/คน</span>)}</p>)}<p>{border}</p></details></section>
}
