import Link from "next/link"
import Image from "next/image"
import {trips,pathFor,duration,imageFor,money} from "@/data/tours"
import prices from "@/data/tour-prices.json"
import s from "./TourSuggestions.module.css"

export default function TourSuggestions({kind}:{kind:"border"|"car"|"van"}) {
 const van=kind==="van"
 const n=van?6:4
 const query="?"+new URLSearchParams({guests:String(n),ride:prices[0][n-2][0].vehicle})
 return <section id="private-trips" className={s.panel}>
 <small>HUGLAO　 /　 ทริปส่วนตัว</small>
 <h2>{kind==="border"?"ข้ามด่านแล้วไปเที่ยวไหนต่อ?":"อยากเหมารถพร้อมที่พัก?"}</h2>
 <p>{kind==="border"?"ถ้าจะไปวังเวียงหรือเมืองเฟือง ให้เตรียมพาสปอร์ตสำหรับทริปนี้ แล้วนัดรถรับฝั่งลาว":"เลือกเที่ยวกับกลุ่มของคุณ เริ่มจากเวียงจันทน์ มีรถพร้อมคนขับ ที่พักและอาหารเช้า"}</p>
 <strong>ตัวอย่างราคาต่อคน · {n} คน · {van?"รถตู้พร้อมไกด์":"SUV ไม่มีไกด์"} · รับฝั่งลาว</strong>
 <div className={s.grid}>{trips.map((t,i)=><Link key={t.slug} href={pathFor(t)+query}>
 <Image src={imageFor(t.photo)} alt="" width={160} height={160}/>
 <span>{t.coverTitle}<small>{duration(t)}</small></span>
 <b>{money(prices[i][n-2][0].price)} ฿ ›</b>
 </Link>)}</div>
 <p>รวมที่พักและอาหารเช้า ลูกค้าจ่ายมื้อกลางวัน มื้อเย็น ค่าเข้าและกิจกรรมเอง</p>
 <Link className={s.go} href={"/tours/"+query}>เลือกจำนวนคนและเทียบราคา 5 ทริป →</Link>
 </section>
}
