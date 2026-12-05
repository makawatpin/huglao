import {StayDetails,BookingSteps} from "@/components/TourBooking"
import TourCover from "@/components/TourCover"
import {startingFare} from "@/data/tour-summary"
import Image from "next/image"
import Link from "next/link"
import {notFound} from "next/navigation"
import TourCards,{From} from "@/components/TourCards"
import Calculator from "@/components/TourCalculator"
import {trips,duration,pathFor,imageFor,border} from "@/data/tours"
import {tourContact} from "@/data/booking"
import {SITE} from "@/data/site"
type Props={params:Promise<{slug:string}>}
export const dynamicParams=false
export function generateStaticParams(){return trips.map(({slug})=>({slug}))}
async function getTrip(p:Props){const {slug}=await p.params;return trips.find(t=>t.slug===slug)??notFound()}
export async function generateMetadata(p:Props){const t=await getTrip(p),title="ทัวร์"+t.name+" "+duration(t)+" ส่วนตัว 2–10 คน | HUGLAO",url=SITE.website+pathFor(t),description=startingFare(t)+" รวมรถและที่พัก ค่าเข้าและกิจกรรมจ่ายเอง ดูแผนรายวันและราคาแยกตามจำนวนคน";return {title:{absolute:title},description,alternates:{canonical:url},openGraph:{title,description,url,images:[{url:SITE.website+"/images/tour-covers/"+t.slug+".jpg",width:1200,height:630,alt:t.name+" "+duration(t)+" · "+t.alt}]}}}
export default async function Page(p:Props){
 const t=await getTrip(p),i=trips.indexOf(t),url=SITE.website+pathFor(t)
 const faq=[
 ["ทริปนี้เริ่มต้นเท่าไร และต้องไปกี่คน?",startingFare(t)+" รวมรถพร้อมไกด์และที่พักตามโปรแกรม ค่าเข้าชม กิจกรรม มื้อกลางวันและเย็นชำระเอง เลือกจำนวนคนด้านบนเพื่อดูยอดรวม"],
 ...(i===3?[["ต่างจากทริปเมืองเฟือง 3 วันอย่างไร?","ทริปนี้พักวังเวียงทั้งสองคืนและมีวันเต็มสำหรับเที่ยวรอบเมือง หากอยากพักริมน้ำลิกด้วย ให้เลือกทริปเวียงจันทน์–เมืองเฟือง–วังเวียงที่แบ่งพักเมืองละคืน"]]:[]),
 ["เดินทาง 4 คนเลือกรถแบบไหนได้บ้าง?","เลือก SUV รับที่ด่านลาวโดยไม่มีไกด์ หรือรถตู้พร้อมไกด์รับได้ทั้งฝั่งลาวและหนองคาย หากมีกระเป๋าใบใหญ่หลายใบ แจ้งทีมก่อนเลือกรถ"],
 ["รับที่หนองคายรวมค่าข้ามด่านไหม?",border],
 ["พักที่ไหนและรวมอาหารกี่มื้อ?",(i===3?"พักวังเวียงสองคืน วางแผนพักโรงแรมเดียวกัน โดยยืนยันชื่อโรงแรมและห้องว่างก่อนจอง":i===0?"พักวังเวียงหนึ่งคืน":i===1?"พักเมืองเฟืองหนึ่งคืน":"พักเมืองเฟืองคืนแรกและวังเวียงคืนที่สอง")+" รวมอาหารเช้าตามสิทธิ์ห้องพัก เลือกร้านและจ่ายมื้อกลางวันกับมื้อเย็นเอง ทีมจะแจ้งชื่อที่พักและประเภทห้องให้ตรวจสอบก่อนจอง ภาพประกอบแสดงบรรยากาศของเมือง"],
 ["ปรับจุดเที่ยวได้ไหม?","แจ้งจุดที่อยากไปและเวลาที่ต้องถึงจุดส่ง ทีมจะตรวจเส้นทาง รอบกิจกรรม และค่าใช้จ่ายเพิ่มเติมให้ก่อนยืนยัน หากฝนตกให้เลือกจุดพักในร่มและเลื่อนกิจกรรมทางน้ำตามสภาพหน้างาน"],
 ["ต้องมัดจำเท่าไร ยกเลิกแล้วได้เงินคืนไหม?","ยอดมัดจำ กำหนดชำระ และการคืนเงินขึ้นกับใบเสนอราคาของแพ็กเกจตามวันเดินทาง ขอให้ทีมแจ้งเงื่อนไขเป็นลายลักษณ์อักษรก่อนโอน"],
 ["เริ่มจองอย่างไร?","แจ้งวันเดินทาง ประเภทรถ จำนวนผู้เดินทาง และเบอร์โทรผ่าน LINE OA ก่อนชำระเงินให้ตรวจจุดรับส่ง ห้องพัก วงเงินประกัน ยอดรวม เงื่อนไขมัดจำ การเลื่อนวันและการยกเลิกกับทีมงาน"]]
 const schema={"@context":"https://schema.org","@graph":[{"@type":"FAQPage","@id":url+"#questions",mainEntity:faq.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))},{"@type":"TouristTrip",name:t.name+" "+duration(t),url,description:t.intro,image:SITE.website+imageFor(t.photo),provider:{"@type":"TravelAgency",name:"HUGLAO",url:SITE.website},itinerary:{"@type":"ItemList",itemListElement:t.days.map(([name,description],j)=>({"@type":"ListItem",position:j+1,name,description}))}},{"@type":"BreadcrumbList",itemListElement:[["หน้าแรก",SITE.website+"/"],["แพ็กเกจเที่ยวลาว",SITE.website+"/tours/"],[t.name,url]].map(([name,item],j)=>({"@type":"ListItem",position:j+1,name,item}))}]}
 return <main className="tp-page">
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
 <header className="tp-hero tour-lead">
<TourCover trip={t} hero/>
<div>
<Link href="/tours/">← แพ็กเกจเที่ยวลาว</Link>
<p className="tour-caption">{t.coverLine} · ทริปส่วนตัว</p>
<From trip={t}/>
<a className="tp-line" data-analytics-location="tour_hero" href={tourContact(t)}>ขอราคาผ่าน LINE OA</a> <a href="#tour-price">ดูราคากลุ่มของคุณ ↓</a>
<p>{t.intro}</p>
</div>
</header>
 <Calculator index={i}/>
 {i!==3&&<section className="tp-box">
<h2>อ่านก่อนเลือกจุดแวะ</h2>{i!==0&&<p>
<Link href="/articles/muang-feuang-day-or-overnight/">ไปเมืองเฟืองวันเดียวหรือค้างคืนริมน้ำลิกดี?</Link>
</p>}{i!==1&&<p>
<Link href="/articles/blue-lagoon-3-vang-vieng/">วางแผนเที่ยวบลูลากูน 3</Link> · <Link href="/articles/tham-chang-cave-vang-vieng/">ทางขึ้นถ้ำจัง</Link> · <Link href="/articles/bannam-cafe-vang-vieng/">บ้านน้ำคาเฟ่</Link>
</p>}</section>}
 {i===3&&<section className="tp-box">
<h2>เลือกจุดแวะให้เหมาะกับกลุ่ม</h2>
<p>อยากเล่นน้ำ ลองดู <Link href="/articles/blue-lagoon-3-vang-vieng/">บลูลากูน 3</Link> ก่อนเลือกกิจกรรมวันเต็ม หากอยากเดินเที่ยวใกล้เมือง ดูทางขึ้น <Link href="/articles/tham-chang-cave-vang-vieng/">ถ้ำจัง</Link> แล้วเลือกระหว่าง <Link href="/articles/the-mini-cafe-vang-vieng/">เดอะมินิคาเฟ่วิวทุ่งนา</Link> กับ <Link href="/articles/bannam-cafe-vang-vieng/">บ้านน้ำคาเฟ่ริมแม่น้ำซอง</Link> ตามสภาพอากาศ</p>
<Link href="/tours/vientiane-muang-feuang-vang-vieng-3-days/">เปรียบเทียบทริป 3 วันที่พักเมืองเฟืองด้วย →</Link>
</section>}
 <section className="tp-box">
<h2>ในราคาแพ็กเกจมีอะไรบ้าง?</h2>
<p>รถส่วนตัวพร้อมคนขับ น้ำมันหรือค่าไฟ ทางด่วน ที่พัก {t.days.length-1} คืน อาหารเช้าตามสิทธิ์ห้อง น้ำดื่ม และประกันตามเงื่อนไขกรมธรรม์ รถตู้มีไกด์ร่วมเดินทาง ส่วน SUV ไม่มีไกด์แยก</p>
<p>
<b>จ่ายแยก</b> ค่าเข้าชม กิจกรรม อาหารกลางวันและเย็น ค่าใช้จ่ายส่วนตัว และค่าใช้จ่ายของผู้เดินทางในการข้ามด่าน</p>
</section>
 <section className="tp-box">
<h2>แผนเที่ยว {duration(t)}</h2>
<p>ปรับจุดแวะตามเวลาเดินทาง สภาพอากาศ และรอบกิจกรรมได้ กรุณายืนยันจุดส่งขากลับก่อนจอง</p>{t.days.map(([title,body,img,alt],j)=>
<article className="tp-day" key={title}>
<Image width={680} height={450} src={imageFor(img)} alt={alt}/>
<div>
<b>วันที่ {j+1}</b>
<h3>{title}</h3>
<p>{body}</p>
</div>
</article>)}<Link href={'/routes/'+t.route+'/'}>ดูเส้นทางและราคาเฉพาะรถพร้อมคนขับ →</Link>
</section>
 <StayDetails trip={t}/>
 <BookingSteps/>
 <section id="questions" className="tp-box">
<h2>ก่อนออกเดินทาง</h2>{faq.map(([q,a])=>
<details key={q}>
<summary>{q}</summary>
<p>{a}</p>
</details>)}<a className="tp-line" data-analytics-location="tour_faq" href={tourContact(t)}>ขอราคาผ่าน LINE OA</a>
</section>
<TourCards exclude={t.slug}/>
</main>
}
