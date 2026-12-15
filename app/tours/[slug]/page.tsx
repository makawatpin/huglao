import library from "@/data/tour-library.json"
import prices from "@/data/tour-prices.json"
import {startingFare} from "@/data/tour-summary"
import Link from "next/link"
import {notFound} from "next/navigation"
import TourCards from "@/components/TourCards"
import Calculator from "@/components/TourCalculator"
import {trips,duration,pathFor,imageFor,border} from "@/data/tours"
import {TripLine} from "@/components/TourCompare"
import {SITE} from "@/data/site"
type Props={params:Promise<{slug:string}>}
export const dynamicParams=false
export function generateStaticParams(){return trips.map(({slug})=>({slug}))}
async function getTrip(p:Props){const {slug}=await p.params;return trips.find(t=>t.slug===slug)??notFound()}
const searchIntro: Record<string,string> = {"vientiane-2-days-1-night":"เที่ยวเวียงจันทน์ 4 โปรแกรม ไหว้พระ ชิมเฝอ เดินตลาดริมโขง",
 "vang-vieng-2-days-1-night":"จากเวียงจันทน์ไปวังเวียง แวะถ้ำจังและบลูลากูน",
 "muang-feuang-2-days-1-night":"เที่ยวเมืองเฟืองจากเวียงจันทน์ พักหนึ่งคืนริมลำน้ำลิก",
 "vientiane-muang-feuang-vang-vieng-3-days":"จากเวียงจันทน์ พักเมืองเฟืองและวังเวียงเมืองละคืน",
 "vang-vieng-3-days-2-nights":"เที่ยววังเวียงจากเวียงจันทน์ พักสองคืน มีวันเต็มให้เลือกเที่ยวลากูนหรือพายคายัก",
}
export async function generateMetadata(p:Props){const t=await getTrip(p),title="ทัวร์"+(t.slug.startsWith("vang-vieng-")?"วังเวียงจากเวียงจันทน์":t.name)+" "+duration(t)+" ส่วนตัว 2–10 คน | HUGLAO",url=SITE.website+pathFor(t),description=(searchIntro[t.slug] ?? t.name)+" · "+duration(t)+" · "+startingFare(t)+" รวมรถ ที่พัก และอาหารเช้า ค่าเข้าและกิจกรรมจ่ายเอง";return {title:{absolute:title},description,alternates:{canonical:url},openGraph:{title,description,url,images:[{url:SITE.website+(t.slug==="vientiane-2-days-1-night"?imageFor(t.photo):"/images/tour-covers/"+t.slug+".jpg"),alt:t.name+" "+duration(t)+" · "+t.alt}]}}}
export default async function Page(p:Props){
 const t=await getTrip(p),i=trips.indexOf(t),url=SITE.website+pathFor(t)
 const faq=[
 ...(i===4?[["ทั้ง 4 โปรแกรมราคาเท่ากันไหม?","ราคาแพ็กเกจพื้นฐานเท่ากันเมื่อจำนวนคน รถ และจุดรับเหมือนกัน ค่าเข้าและกิจกรรมจ่ายตามจริง หากออกนอกเส้นทางหรือเพิ่มบริการ ทีมแจ้งส่วนต่างก่อน"],["ถ้ามีเวลาเที่ยวสองวันควรเลือกโปรแกรมไหน?","ครั้งแรกเลือก A เน้นวัดเลือก B ชอบร้านอาหารและตลาดเลือก C ส่วน D เผื่อเวลาเดินทางไปพิพิธภัณฑ์ศิลปะลาวทางเหนือของเมือง"]]:[]),
 ["เดินทาง 4 คน เลือกรถแบบไหนดี?","ถ้านัดรับฝั่งลาวและอยากเที่ยวกันเอง เลือก SUV พร้อมคนขับได้ ถ้าต้องการไกด์หรือให้ไปรับที่หนองคาย ให้เลือกรถตู้ ลองเปลี่ยนประเภทรถในตารางเพื่อเทียบยอดทั้งกลุ่ม"],
 ["ดูห้องพักก่อนจองได้ไหม?","ได้ แจ้งวันเดินทางทาง LINE OA ทีมจะตรวจห้องว่างและส่งภาพที่พักระดับ 3 ดาวขึ้นไป พร้อมแผนเที่ยวและยอดรวมให้พิจารณาก่อนจอง"],
 ["ทัวร์"+t.name+" "+duration(t)+" ราคาเท่าไร?",startingFare(t)+" ราคานี้รวมรถตู้พร้อมไกด์และที่พัก ค่าเข้า กิจกรรม และอาหารนอกเหนือจากอาหารเช้าที่โรงแรมจ่ายแยก ช่วงเทศกาลและวันหยุดยาวให้ตรวจราคาอีกครั้ง"],
 ["แพ็กเกจรวมไกด์ทุกกลุ่มไหม?","รถตู้สำหรับ 4–10 คนรวมไกด์ ส่วน SUV สำหรับ 2–4 คนรับที่ด่านฝั่งลาว มีคนขับและขอราคาไกด์เพิ่มได้"],
 ["ต้องจองล่วงหน้ากี่วัน?","สอบถามได้ทุกวัน ไม่มีจำนวนวันขั้นต่ำ ทีมตรวจรถและห้องว่างตามวันที่เลือก หากใบเสนอราคาเกิน 7 วัน ต้องตรวจราคาและความพร้อมอีกครั้งก่อนยืนยัน"],
 ...(i===3?[["ต่างจากทริปเมืองเฟือง 3 วันอย่างไร?","ทริปนี้พักวังเวียงทั้งสองคืนและมีวันเต็มสำหรับเที่ยวรอบเมือง หากอยากพักริมน้ำลิกด้วย ให้เลือกทริปเวียงจันทน์–เมืองเฟือง–วังเวียงที่แบ่งพักเมืองละคืน"]]:[]),
 ["รับที่หนองคายรวมค่าข้ามด่านไหม?",border],
 ["พักที่ไหนและรวมอาหารกี่มื้อ?",(i===4?"พักเวียงจันทน์หนึ่งคืน":i===3?"พักวังเวียงสองคืน วางแผนพักโรงแรมเดียวกัน โดยยืนยันชื่อโรงแรมและห้องว่างก่อนจอง":i===0?"พักวังเวียงหนึ่งคืน":i===1?"พักเมืองเฟืองหนึ่งคืน":"พักเมืองเฟืองคืนแรกและวังเวียงคืนที่สอง")+" พักโรงแรม 3 ดาวขึ้นไป รวมอาหารเช้าคืนละ 1 มื้อ เลือกร้านและจ่ายมื้อกลางวันกับมื้อเย็นเอง ทีมจะแจ้งชื่อที่พักและประเภทห้องให้ตรวจสอบก่อนจอง ภาพประกอบแสดงบรรยากาศของเมือง"],
 ["ปรับจุดเที่ยวได้ไหม?","เปลี่ยนจุดเที่ยวในเส้นทางเดิมได้ฟรีสำหรับกลุ่มส่วนตัว แจ้งทีมเพื่อนัดเวลาและตรวจรอบกิจกรรม ค่าเข้าและกิจกรรมชำระเอง หากออกนอกเส้นทางให้สอบถามราคาก่อน หากฝนตกให้เลือกจุดพักในร่มหรือปรับลำดับจุดเที่ยวกับทีม"],
 ["เริ่มจองอย่างไร?","แจ้งวันเดินทาง ประเภทรถ จำนวนผู้เดินทาง และเบอร์โทรผ่าน LINE OA ก่อนจองให้ตรวจจุดรับส่ง ห้องพัก ประกัน ยอดรวม และรายละเอียดทริปกับทีมงาน"]]
 const schema={"@context":"https://schema.org","@graph":[{"@type":"FAQPage","@id":url+"#questions",mainEntity:faq.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))},{"@type":"TouristTrip",name:t.name+" "+duration(t),url,description:t.intro,image:SITE.website+imageFor(t.photo),provider:{"@type":"TravelAgency",name:"HUGLAO",url:SITE.website},offers:prices[i].flatMap((rows,b)=>rows.map(r=>({"@type":"Offer",name:r.vehicle+" "+(b+2)+" คน",price:r.price*(b+2),priceCurrency:"THB",url:url+"#tour-price"}))),itinerary:{"@type":"ItemList",itemListElement:library.plans[i].map(({slug,name,days},j)=>({"@type":"ListItem",position:j+1,item:{"@type":"TouristTrip",name:"โปรแกรม "+"ABCD"[j]+" · "+name,url:url+"?program="+slug+"#"+slug,description:days.map((s,d)=> "วันที่ "+(d+1)+" "+s.map(({k})=>(library.places as Record<string,string[]>)[k][0]).join(" → ")).join(" / ")}}))}},{"@type":"BreadcrumbList",itemListElement:[["หน้าแรก",SITE.website+"/"],["แพ็กเกจเที่ยวลาว",SITE.website+"/tours/"],[t.name,url]].map(([name,item],j)=>({"@type":"ListItem",position:j+1,name,item}))}]}
 return <main className="tp-page">
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
<nav aria-label="เลือกดูข้อมูลทัวร์" className="flex flex-wrap items-center gap-x-4 text-sm">
  <Link href="/tours/">← แพ็กเกจเที่ยวลาว</Link>
  <a className="py-3 underline" href="#programs">ดู {library.plans[i].length} โปรแกรม</a>

</nav>
 <Calculator index={i}/>
 {(i===0||i===3)&&<section className="tp-box">
 <h2>{i===0?"อยากเที่ยวเพิ่มอีกวัน?":"สองคืนที่วังเวียง ได้เวลาเพิ่มตรงไหน?"}</h2>
 <p>{i===0?"ทริปหนึ่งคืนต้องเผื่อเวลาเดินทางทั้งขาไปและขากลับ ถ้าอยากขึ้นจุดชมวิว เล่นน้ำ และนั่งคาเฟ่แบบไม่เร่ง แนะนำเพิ่มอีกหนึ่งคืน":"วันที่สองไม่ต้องย้ายโรงแรมหรือรีบกลับเวียงจันทน์ เลือกใช้ช่วงเช้าขึ้นจุดชมวิว แล้วพักที่คาเฟ่ หรือเก็บแรงไว้เล่นน้ำที่บลูลากูนช่วงบ่ายได้"}</p>
 <Link href={pathFor(trips[i===0?3:0])}><strong>{i===0?"ดูวังเวียง 3 วัน 2 คืน":"มีเวลาน้อยลง? ดูวังเวียง 2 วัน 1 คืน"} →</strong></Link>
 </section>}
 <nav className="tp-box" aria-label="คู่มือก่อนจอง"><Link href="/articles/laos-private-trip-budget/">ค่าใช้จ่ายที่ควรเผื่อเพิ่ม</Link> · <Link href="/articles/vang-vieng-or-muang-feuang/">เทียบสองเมืองก่อนเลือกทริป</Link></nav>
 {i===4&&<section className="tp-box"><h2>อ่านก่อนเที่ยวเวียงจันทน์</h2><Link href="/articles/pha-that-luang-vientiane/">พระธาตุหลวง</Link> · <Link href="/articles/patuxai-vientiane/">ประตูชัย</Link> · <Link href="/articles/lao-art-museum-vientiane/">พิพิธภัณฑ์ศิลปะลาว</Link></section>}
 {i<3&&<section className="tp-box">
<h2>อ่านก่อนเลือกจุดแวะ</h2>{i!==0&&<p>
<Link href="/articles/muang-feuang-day-or-overnight/">ไปเมืองเฟืองวันเดียวหรือค้างคืนริมน้ำลิกดี?</Link>
</p>}{i!==1&&<p>
<Link href="/articles/blue-lagoon-3-vang-vieng/">วางแผนเที่ยวบลูลากูน 3</Link> · <Link href="/articles/tham-chang-cave-vang-vieng/">ทางขึ้นถ้ำจัง</Link> · <Link href="/articles/bannam-cafe-vang-vieng/">บ้านน้ำคาเฟ่</Link>
</p>}</section>}
 {i===3&&<section className="tp-box">
<h2>เลือกจุดแวะให้เหมาะกับกลุ่ม</h2>
<p>อยากเล่นน้ำ ลองดู <Link href="/articles/blue-lagoon-3-vang-vieng/">บลูลากูน 3</Link> ก่อนเลือกกิจกรรมวันเต็ม หากอยากเดินเที่ยวใกล้เมือง ดูทางขึ้น <Link href="/articles/tham-chang-cave-vang-vieng/">ถ้ำจัง</Link> แล้วเลือกระหว่าง <Link href="/articles/the-mini-cafe-vang-vieng/">เดอะมินิคาเฟ่วิวทุ่งนา</Link> กับ <Link href="/articles/bannam-cafe-vang-vieng/">บ้านน้ำคาเฟ่วิวภูเขา</Link> ตามสภาพอากาศ</p>
<Link href="/tours/vientiane-muang-feuang-vang-vieng-3-days/">เปรียบเทียบทริป 3 วันที่พักเมืองเฟืองด้วย →</Link>
</section>}

 <section className="tp-box">
<a href="#programs">เลือกโปรแกรมเที่ยว ↑</a> · <Link href={i===4?'/vientiane/':'/routes/'+t.route+'/'}>ดูเส้นทางและราคาเฉพาะรถพร้อมคนขับ →</Link>
</section>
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


