import {transferTerms} from "@/data/tour-policy";
import {StayDetails,BookingSteps} from "@/components/TourBooking"
import TourCover from "@/components/TourCover"
import {startingFare} from "@/data/tour-summary"
import Image from "next/image"
import Link from "next/link"
import {notFound} from "next/navigation"
import TourCards,{From} from "@/components/TourCards"
import Calculator from "@/components/TourCalculator"
import {trips,duration,pathFor,imageFor,border} from "@/data/tours"
import {TripLine,SelectedPrice} from "@/components/TourCompare"
import {SITE} from "@/data/site"
type Props={params:Promise<{slug:string}>}
export const dynamicParams=false
export function generateStaticParams(){return trips.map(({slug})=>({slug}))}
async function getTrip(p:Props){const {slug}=await p.params;return trips.find(t=>t.slug===slug)??notFound()}
const searchIntro: Record<string,string> = {
 "vang-vieng-2-days-1-night":"จากเวียงจันทน์ไปวังเวียง แวะถ้ำจังและบลูลากูน",
 "muang-feuang-2-days-1-night":"เที่ยวเมืองเฟืองจากเวียงจันทน์ พักหนึ่งคืนริมลำน้ำลิก",
 "vientiane-muang-feuang-vang-vieng-3-days":"จากเวียงจันทน์ พักเมืองเฟืองและวังเวียงเมืองละคืน",
 "vang-vieng-3-days-2-nights":"เที่ยววังเวียงจากเวียงจันทน์ พักสองคืน มีวันเต็มให้เลือกเที่ยวลากูนหรือพายคายัก",
}
export async function generateMetadata(p:Props){const t=await getTrip(p),title="ทัวร์"+t.name+" "+duration(t)+" ส่วนตัว 2–10 คน | HUGLAO",url=SITE.website+pathFor(t),description=(searchIntro[t.slug] ?? t.name)+" · "+duration(t)+" · "+startingFare(t)+" รวมรถ ที่พัก และอาหารเช้า ค่าเข้าและกิจกรรมจ่ายเอง";return {title:{absolute:title},description,alternates:{canonical:url},openGraph:{title,description,url,images:[{url:SITE.website+"/images/tour-covers/"+t.slug+".jpg",width:1200,height:630,alt:t.name+" "+duration(t)+" · "+t.alt}]}}}
export default async function Page(p:Props){
 const t=await getTrip(p),i=trips.indexOf(t),url=SITE.website+pathFor(t)
 const faq=[
 ["เดินทาง 4 คน เลือกรถแบบไหนดี?","ถ้านัดรับฝั่งลาวและอยากเที่ยวกันเอง เลือก SUV พร้อมคนขับได้ ถ้าต้องการไกด์หรือให้ไปรับที่หนองคาย ให้เลือกรถตู้ ลองเปลี่ยนประเภทรถในตารางเพื่อเทียบยอดทั้งกลุ่ม"],
 ["ดูห้องพักก่อนมัดจำได้ไหม?","ได้ แจ้งวันเดินทางทาง LINE OA ทีมจะตรวจห้องว่างและส่งภาพที่พักระดับ 3 ดาวขึ้นไป พร้อมแผนเที่ยวและยอดรวมให้พิจารณาก่อนมัดจำ 50% ส่วนที่เหลือชำระหลังจบทริป"],
 ["ทัวร์"+t.name+" "+duration(t)+" ราคาเท่าไร?",startingFare(t)+" ราคานี้รวมรถตู้พร้อมไกด์และที่พัก ค่าเข้า กิจกรรม และอาหารนอกเหนือจากอาหารเช้าที่โรงแรมจ่ายแยก ช่วงเทศกาลและวันหยุดยาวให้ตรวจราคาอีกครั้ง"],
 ["แพ็กเกจรวมไกด์ทุกกลุ่มไหม?","รถตู้สำหรับ 4–10 คนรวมไกด์ ส่วน SUV สำหรับ 2–4 คนรับที่ด่านฝั่งลาว มีคนขับและขอราคาไกด์เพิ่มได้"],
 ["ต้องจองล่วงหน้ากี่วัน?","สอบถามได้ทุกวัน ไม่มีจำนวนวันขั้นต่ำ ทีมตรวจรถและห้องว่างตามวันที่เลือก หากใบเสนอราคาเกิน 7 วัน ต้องตรวจราคาและความพร้อมอีกครั้งก่อนโอน"],
 ...(i===3?[["ต่างจากทริปเมืองเฟือง 3 วันอย่างไร?","ทริปนี้พักวังเวียงทั้งสองคืนและมีวันเต็มสำหรับเที่ยวรอบเมือง หากอยากพักริมน้ำลิกด้วย ให้เลือกทริปเวียงจันทน์–เมืองเฟือง–วังเวียงที่แบ่งพักเมืองละคืน"]]:[]),
 ["เดินทาง 4 คนเลือกรถแบบไหนได้บ้าง?","เลือกได้ทั้งสองแบบ หากต้องการให้รับที่หนองคาย ให้เลือกรถตู้และเตรียมค่าใช้จ่ายข้ามด่านเอง หากมีกระเป๋าใบใหญ่หลายใบ แจ้งทีมก่อนเลือกรถ"],
 ["รับที่หนองคายรวมค่าข้ามด่านไหม?",border],
 ["พักที่ไหนและรวมอาหารกี่มื้อ?",(i===3?"พักวังเวียงสองคืน วางแผนพักโรงแรมเดียวกัน โดยยืนยันชื่อโรงแรมและห้องว่างก่อนจอง":i===0?"พักวังเวียงหนึ่งคืน":i===1?"พักเมืองเฟืองหนึ่งคืน":"พักเมืองเฟืองคืนแรกและวังเวียงคืนที่สอง")+" พักโรงแรม 3 ดาวขึ้นไป รวมอาหารเช้าคืนละ 1 มื้อ เลือกร้านและจ่ายมื้อกลางวันกับมื้อเย็นเอง ทีมจะแจ้งชื่อที่พักและประเภทห้องให้ตรวจสอบก่อนจอง ภาพประกอบแสดงบรรยากาศของเมือง"],
 ["ปรับจุดเที่ยวได้ไหม?","เปลี่ยนจุดเที่ยวในเส้นทางเดิมได้ฟรีสำหรับกลุ่มส่วนตัว แจ้งทีมเพื่อนัดเวลาและตรวจรอบกิจกรรม ค่าเข้าและกิจกรรมชำระเอง หากออกนอกเส้นทางให้สอบถามราคาก่อน หากฝนตกให้เลือกจุดพักในร่มและเลื่อนกิจกรรมทางน้ำตามสภาพหน้างาน"],
 ["ต้องมัดจำเท่าไร ยกเลิกแล้วได้เงินคืนไหม?","มัดจำ 50% ชำระส่วนที่เหลือหลังจบทริป "+transferTerms],
 ["เริ่มจองอย่างไร?","แจ้งวันเดินทาง ประเภทรถ จำนวนผู้เดินทาง และเบอร์โทรผ่าน LINE OA ก่อนชำระเงินให้ตรวจจุดรับส่ง ห้องพัก ประกัน ยอดรวม เงื่อนไขมัดจำ การเลื่อนวันและการยกเลิกกับทีมงาน"]]
 const schema={"@context":"https://schema.org","@graph":[{"@type":"FAQPage","@id":url+"#questions",mainEntity:faq.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))},{"@type":"TouristTrip",name:t.name+" "+duration(t),url,description:t.intro,image:SITE.website+imageFor(t.photo),provider:{"@type":"TravelAgency",name:"HUGLAO",url:SITE.website},itinerary:{"@type":"ItemList",itemListElement:t.days.map(([name,description],j)=>({"@type":"ListItem",position:j+1,name,description}))}},{"@type":"BreadcrumbList",itemListElement:[["หน้าแรก",SITE.website+"/"],["แพ็กเกจเที่ยวลาว",SITE.website+"/tours/"],[t.name,url]].map(([name,item],j)=>({"@type":"ListItem",position:j+1,name,item}))}]}
 return <main className="tp-page">
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
 <header className="tp-hero tour-lead">
<TourCover trip={t} hero/>
<div>
<Link href="/tours/">← แพ็กเกจเที่ยวลาว</Link>
<p className="tour-caption">{t.coverLine} · ทริปส่วนตัว</p>
<SelectedPrice index={i} fallback={<From trip={t}/>}/>
<TripLine index={trips.indexOf(t)} location="tour_hero"/> <a href="#tour-price">ดูราคากลุ่มของคุณ ↓</a>
<p>{t.intro}</p>
</div>
</header>
 <Calculator index={i}/>
 <nav className="tp-box" aria-label="คู่มือก่อนจอง"><Link href="/articles/laos-private-trip-budget/">ค่าใช้จ่ายที่ควรเผื่อเพิ่ม</Link> · <Link href="/articles/vang-vieng-or-muang-feuang/">เทียบสองเมืองก่อนเลือกทริป</Link></nav>
 <section className="tp-box"><h2>ตัวอย่างจุดแวะตามเส้นทาง</h2><div className="grid grid-cols-2 gap-3">{(i===1?[["muang-feuang/rice-fields","ทุ่งนาเมืองเฟือง"],["muang-feuang/limestone-fields","แนวเขาหินปูนเมืองเฟือง"]]:[[i===2?"muang-feuang/riverside-terrace":"tham-chang-vang-vieng/orange-bridge",i===2?"ระเบียงริมน้ำลิก":"สะพานส้มบริเวณถ้ำจัง"],["blue-lagoon-3-vang-vieng/waterside-seating","มุมนั่งพักริมน้ำที่บลูลากูน 3"]]).map(([img,alt])=><figure key={img}><Image src={imageFor(img)} width={600} height={400} alt={alt} className="aspect-[4/3] w-full rounded-xl object-cover"/><figcaption className="mt-2 text-sm">{alt}</figcaption></figure>)}</div><p>เลือกวันเดินทางแล้วทัก LINE เพื่อดูภาพห้องพักที่ว่างจริงก่อนมัดจำ</p></section>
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
<p>รถส่วนตัวพร้อมคนขับ น้ำมันหรือค่าไฟ ทางด่วน ที่พัก {t.days.length-1} คืน อาหารเช้า {t.days.length-1} มื้อ น้ำดื่ม และประกันการเดินทาง รถตู้มีไกด์ร่วมเดินทาง ส่วน SUV ขอเพิ่มไกด์ได้โดยสอบถามค่าใช้จ่ายก่อนจอง</p>
<p>
<b>จ่ายแยก</b> ค่าเข้าชม กิจกรรม อาหารกลางวันและเย็น ค่าใช้จ่ายส่วนตัว และค่าใช้จ่ายของผู้เดินทางในการข้ามด่าน แม้เลือกรับที่หนองคาย โปรดเตรียมหนังสือเดินทางและเอกสารข้ามแดนเอง</p><p><b>เที่ยวเฉพาะกลุ่มของคุณ</b> สลับหรือเปลี่ยนจุดเที่ยวในเส้นทางเดิมได้โดยไม่มีค่าเปลี่ยนโปรแกรม นัดเวลาใช้รถและจุดรับส่งตามแผนที่ตกลงกัน ไม่บังคับเข้าร้านค้าหรือให้ทิป</p>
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
</details>)}<TripLine index={trips.indexOf(t)} location="tour_faq"/>
</section>
<TourCards exclude={t.slug}/>
</main>
}
