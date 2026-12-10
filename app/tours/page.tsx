import TripReading from '@/components/TripReading';
import TravelDecision from "@/components/TravelDecision"
import Link from "next/link"
import TourCards from "@/components/TourCards"
import {SITE} from "@/data/site"

import {border,trips,pathFor,duration} from "@/data/tours"
export const metadata={title:"ทัวร์ลาวส่วนตัว 2–3 วัน เทียบราคา 5 ทริป วังเวียง เมืองเฟือง เวียงจันทน์",description:"เลือกเที่ยววังเวียง เมืองเฟือง เวียงจันทน์ หรือรวมสองเมืองในทริปเดียว เปรียบเทียบราคา SUV และรถตู้พร้อมไกด์สำหรับ 2–10 คน",alternates:{canonical:"https://www.huglao.com/tours/"}}
export default function Page(){
 const list={"@context":"https://schema.org","@type":"ItemList",name:"แพ็กเกจเที่ยวลาวส่วนตัว",numberOfItems:trips.length,itemListElement:[trips[0],trips[3],trips[1],trips[2],trips[4]].map((t,i)=>({"@type":"ListItem",position:i+1,name:t.name+" "+duration(t),url:SITE.website+pathFor(t)}))}
 return <main className="tp-page">
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(list)}}/>
<header className="tp-hero">
<div>
<small>HUGLAO · PRIVATE TRIPS</small>
<h1>ทัวร์ลาวส่วนตัว 2–3 วัน</h1><p>เลือกจาก 5 ทริปในวังเวียง เมืองเฟือง และเวียงจันทน์ รวมรถพร้อมคนขับ ที่พัก และอาหารเช้า</p>
<p>เลือกจำนวนคนและจุดรับ เพื่อดูราคาต่อคนและยอดรวมทั้งกลุ่ม</p>
<Link href="#trip-guide">ยังเลือกไม่ได้? ดูวิธีเลือกเมืองและจำนวนคืน ↓</Link>
</div>
</header>
<TourCards eager/>
<div className="hl-shell"><TravelDecision kind="compare"/></div>
<section className="tp-box">
<h2>เลือกรถและจุดรับ</h2>
<p>2–3 คนใช้ SUV รับด่านฝั่งลาวเท่านั้น 4 คนเปรียบเทียบ SUV กับรถตู้ได้ ส่วน 5–10 คนใช้รถตู้พร้อมไกด์ รับฝั่งลาวหรือหนองคาย</p>
<p>{border}</p>
<p>ทุกโปรแกรมให้เลือกร้านและจ่ายมื้อกลางวันกับมื้อเย็นเอง อาหารเช้าตามสิทธิ์ที่พัก</p>
<Link href="/car-with-driver/">มีที่พักแล้ว? ดูราคาเหมารถพร้อมคนขับต่อคัน →</Link>
</section>
<TripReading />
</main>}
