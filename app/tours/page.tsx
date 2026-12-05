import Link from "next/link"
import TourCards from "@/components/TourCards"
import {SITE} from "@/data/site"
import {startingFare} from "@/data/tour-summary"
import {border,trips,pathFor,duration} from "@/data/tours"
export const metadata={title:"แพ็กเกจเที่ยวลาวส่วนตัว 2–3 วัน วังเวียงและเมืองเฟือง",description:"เลือกเที่ยววังเวียง เมืองเฟือง หรือรวมสองเมืองในทริปเดียว เปรียบเทียบราคา SUV และรถตู้พร้อมไกด์สำหรับ 2–10 คน",alternates:{canonical:"https://www.huglao.com/tours/"}}
export default function Page(){
 const list={"@context":"https://schema.org","@type":"ItemList",name:"แพ็กเกจเที่ยวลาวส่วนตัว",numberOfItems:trips.length,itemListElement:[trips[0],trips[3],trips[1],trips[2]].map((t,i)=>({"@type":"ListItem",position:i+1,name:t.name+" "+duration(t),url:SITE.website+pathFor(t)}))}
 return <main className="tp-page">
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(list)}}/>
<header className="tp-hero">
<div>
<small>HUGLAO · PRIVATE TRIPS</small>
<h1>มีเวลาเที่ยวลาวกี่วัน?</h1>
<p>สองวันเลือกเล่นน้ำที่วังเวียงหรือนอนพักริมแม่น้ำลิกที่เมืองเฟือง ถ้ามีสามวัน เลือกพักวังเวียงสองคืนโดยไม่ย้ายโรงแรม หรือแบ่งพักเมืองเฟืองกับวังเวียงเมืองละคืน</p>
</div>
</header>
<TourCards eager/>
<section className="tp-box">
<h2>มีสามวัน เลือกพักที่ไหนดี?</h2>
<p>ถ้าอยากเที่ยววังเวียงเต็มวันโดยไม่ย้ายโรงแรม ให้พักวังเวียงทั้งสองคืน ถ้าอยากตื่นริมแม่น้ำลิกด้วย ให้แบ่งพักเมืองเฟืองและวังเวียงเมืองละคืน</p>{[trips[3],trips[2]].map(t=>
<p key={t.slug}>
<Link href={pathFor(t)}>{t.name}</Link>
<br/>{startingFare(t)}</p>)}<p>ราคาเริ่มต้นทั้งสองทริปใช้กับกลุ่มที่ระบุ ค่าเข้าและกิจกรรมชำระแยก</p>
</section>
<section className="tp-box">
<h2>เลือกรถและจุดรับ</h2>
<p>2–3 คนใช้ SUV รับด่านฝั่งลาวเท่านั้น 4 คนเปรียบเทียบ SUV กับรถตู้ได้ ส่วน 5–10 คนใช้รถตู้พร้อมไกด์ รับฝั่งลาวหรือหนองคาย</p>
<p>{border}</p>
<p>ทุกโปรแกรมให้เลือกร้านและจ่ายมื้อกลางวันกับมื้อเย็นเอง อาหารเช้าตามสิทธิ์ที่พัก</p>
<Link href="/car-with-driver/">มีที่พักแล้ว? ดูราคาเหมารถพร้อมคนขับต่อคัน →</Link>
</section>
</main>}
