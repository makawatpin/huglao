import Image from "next/image"
import Link from "next/link"
import PageHero from "./PageHero"
import {guides,guidePath} from "@/data/trip-guides"
import {trips,imageFor,pathFor,duration,money} from "@/data/tours"
import fares from "@/data/tour-prices.json"
import {lineBase} from "@/data/booking"
import s from "./TripGuide.module.css"

const base="https://www.huglao.com"
export function guideMeta(i:number){
 const g=guides[i]
 return {title:g.title,description:g.excerpt,alternates:{canonical:guidePath(i)},openGraph:{type:"article" as const,title:g.title,description:g.excerpt,url:guidePath(i),images:[{url:base+g.cover,alt:g.coverAlt}]}}
}
function photo(i:number){return <figure><Image width={960} height={580} src={imageFor(trips[i].photo)} alt={trips[i].alt}/><figcaption>{trips[i].alt}</figcaption></figure>}
function Budget(){
 const four=fares[0][2]
 return <>
 <h2>สี่คนไปวังเวียงหนึ่งคืน เตรียมเงินเท่าไหร่?</h2>
 <p>ถ้าเริ่มจากด่านฝั่งลาวและใช้ SUV พร้อมคนขับ ราคาปกติทั้งกลุ่ม {money(four[0].price*4)} บาท หากอยากมีไกด์ ให้เทียบรถตู้ที่จุดรับเดียวกันก่อน แล้วจึงดูส่วนต่างของการรับที่หนองคาย</p>
 {four.map(r=><p className={s.rate} key={r.vehicle}>{r.vehicle.replace("ลาว","รับฝั่งลาว")} · {r.vehicle.startsWith("SUV")?"ไม่มีไกด์":"พร้อมไกด์"}<br/><b>{money(r.price)} บาท/คน</b> · รวม {money(4*r.price)} บาท</p>)}
 <h2>เทียบงบตามจำนวนคน</h2><p>ราคาปกติต่อคน รับด่านฝั่งลาว รวมรถพร้อมคนขับ ที่พักระดับ 3 ดาวขึ้นไป อาหารเช้า น้ำดื่มและประกัน ตัวอย่าง 2 และ 4 คนใช้ SUV ส่วน 6 และ 10 คนใช้รถตู้พร้อมไกด์</p>
 <table><caption>หน่วยเป็นบาทต่อคน</caption><thead><tr><th>ทริป</th>{[2,4,6,10].map(n=><th key={n}>{n} คน</th>)}</tr></thead><tbody>{trips.map((t,i)=><tr key={i}><th scope="row"><Link href={pathFor(t)}>{t.coverTitle}<br/>{t.days.length} วัน</Link></th>{[2,4,6,10].map(n=><td key={n}>{money(fares[i][n-2][0].price)}</td>)}</tr>)}</tbody></table>
 <p>ราคาอาจขยับขึ้นเมื่อเปลี่ยนจาก SUV เป็นรถตู้พร้อมไกด์ หากเดินทาง 3, 5, 7, 8 หรือ 9 คน ให้เลือกจำนวนจริงในเครื่องคำนวณ วันหยุดยาวและเทศกาลต้องตรวจราคาอีกครั้ง</p>
 <Link className={s.cta} href="/tours/#compare-price">คำนวณยอดรวมของกลุ่ม</Link>
 {photo(0)}
 <h2>บวกค่าใช้จ่ายอะไรอีกบ้าง?</h2>
 <p>แยกเงินเป็นสามส่วน ได้แก่ ยอดแพ็กเกจทั้งกลุ่ม ค่าใช้จ่ายรายคน เช่น มื้อกลางวัน มื้อเย็น ค่าเข้าและค่าข้ามด่าน และกิจกรรมที่คิดเหมาทั้งกลุ่ม เช่น เรือที่ตกลงราคาเป็นลำ</p>
 <p>ตัวอย่างสมมติ หากสี่คนเลือก SUV ไปวังเวียงหนึ่งคืนและกันเงินส่วนตัวคนละ 1,000 บาท งบรวมจะเป็น {money(four[0].price*4+4000)} บาทก่อนบวกกิจกรรมเหมาลำ เงินสำรองนี้เป็นตัวอย่างวิธีคิด ปรับตามร้านและกิจกรรมที่เลือกได้</p>
 <h2>จองเองหรือซื้อแพ็กเกจ แบบไหนคุ้มกว่า?</h2>
 <p>ขอราคารถในวันเดียวกัน บวกค่าห้องตามจำนวนห้องและคืนจริง รวมเตียงเสริม อาหารเช้า และค่าไกด์ถ้าต้องการ จากนั้นเปรียบเทียบกับยอดแพ็กเกจที่รับจุดเดียวกัน ค่าใช้จ่ายที่ทั้งสองทางเลือกต้องจ่ายเหมือนกันให้แยกไว้ต่างหาก</p>
 <p>ถ้ามีที่พักแล้ว เริ่มจาก <Link href="/car-with-driver/">ราคาเหมารถต่อคัน</Link> หากมากับครอบครัวหลายรุ่น ให้แจ้งจำนวนห้อง เตียง และกระเป๋าเพื่อยืนยันรถและที่พักก่อนจอง</p>
 </>
}
function Cities(){return <>
 <h2>หนึ่งคืน เลือกจากช่วงเวลาที่อยากเก็บไว้</h2>
 <p>ลองนึกถึงช่วงบ่ายหลังเดินทางถึง ถ้าอยากเปลี่ยนชุดลงน้ำ เดินข้ามสะพาน แล้วหาร้านนั่งริมแม่น้ำซอง ให้เลือกวังเวียง แต่ถ้าอยากวางกระเป๋าแล้วนั่งดูเมฆคลุมภูเขาจากริมน้ำจนเย็น เมืองเฟืองเหมาะกับจังหวะนั้นมากกว่า</p>
 <table><caption>เทียบสองเมืองจากเวียงจันทน์</caption><thead><tr><th>เลือกจาก</th><th>วังเวียง</th><th>เมืองเฟือง</th></tr></thead><tbody>
 <tr><th>ช่วงบ่าย</th><td>ถ้ำจังหรือลากูน</td><td>แวะวัดแล้วพักริมน้ำลิก</td></tr>
 <tr><th>เช้าวันกลับ</th><td>คาเฟ่วิวทุ่งนา</td><td>มื้อเช้าริมน้ำหรือออกเรือเมื่อสภาพน้ำเหมาะสม</td></tr>
 <tr><th>จุดที่ควรถาม</th><td>เวลาเปิดและสภาพทางขึ้นถ้ำ</td><td>ทางลงแพ จุดจอดรถ และวิวจากห้องจริง</td></tr>
 <tr><th>หนึ่งคืน*</th><td>{money(fares[0][2][0].price)} บาท</td><td>{money(fares[1][2][0].price)} บาท</td></tr></tbody></table>
 <p>* ราคาปกติต่อคนสำหรับ 4 คน ใช้ SUV ไม่มีไกด์ รับด่านฝั่งลาว รวมรถ ที่พักและอาหารเช้า ค่าเข้า กิจกรรม มื้อกลางวัน มื้อเย็นและค่าข้ามด่านจ่ายเอง</p>
 {photo(0)}<h2>วังเวียงสำหรับคนที่อยากออกไปเที่ยวหลายจุด</h2>
 <p>ถ้ามาถึงบ่าย เลือก <Link href="/articles/tham-chang-cave-vang-vieng/">ถ้ำจัง</Link> แล้วนั่งพักริมซอง หากอยากใช้เวลาที่ <Link href="/articles/blue-lagoon-3-vang-vieng/">บลูลากูน 3</Link> ให้จัดครึ่งวันสำหรับเดินทาง เล่นน้ำและเปลี่ยนเสื้อผ้า ถ้าต้องต่อรถไฟเช้า ควรพักสองคืน</p>
 {photo(1)}<h2>เมืองเฟืองสำหรับคนที่อยากให้ที่พักเป็นส่วนหนึ่งของทริป</h2>
 <p>ถามก่อนว่าภาพริมน้ำถ่ายจากระเบียงห้องหรือส่วนกลาง หากพาผู้สูงอายุไปด้วย ขอภาพทางเดินจากรถถึงห้องและทางเข้าห้องน้ำด้วย ลองอ่าน <Link href="/articles/muang-feuang-day-or-overnight/">ไปกลับหรือค้างเมืองเฟือง</Link> ก่อนเลือกคืนพัก</p>
 <h2>ถ้ามีสามวัน ควรเก็บทั้งสองเมืองไหม?</h2>
 <p>ถ้าออกจากเวียงจันทน์ได้เช้า ให้พักเมืองเฟืองคืนแรก เช้าวันถัดไปค่อยเก็บกระเป๋าแล้ว <Link href="/routes/muang-feuang-vang-vieng/">เดินทางต่อไปวังเวียง</Link> คืนที่สอง วันกลับเลือกจุดใกล้เมือง ถ้าไม่อยากย้ายห้องหรืออยากมีวันเต็มเผื่อฝน ให้พักวังเวียงสองคืนแทน</p>
 <p>เวลาบนรถขึ้นกับจุดรับและโรงแรม ควรแยกเวลาผ่านแดนและต่อเรือออกจากเวลาขับ ผู้เดินทางชาวไทยควรเตรียมพาสปอร์ตสำหรับทั้งสองเมือง <Link href="/articles/border-pass-vs-passport-laos/">ตรวจเอกสารก่อนข้ามด่าน</Link></p>
 </>}
export default function TripGuide({index:i}:{index:number}){
 const g=guides[i],url=base+guidePath(i)
 const schema={"@context":"https://schema.org","@type":"Article",headline:g.title,description:g.excerpt,mainEntityOfPage:url,image:base+g.cover,inLanguage:"th",datePublished:"2026-12-05",author:{"@type":"Organization",name:"HUGLAO",url:base}}
 return <main><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
 <PageHero eyebrow="คู่มือเที่ยวลาว · HUGLAO" title={g.title} description={g.excerpt} showServiceFacts={false} breadcrumbs={[{label:"หน้าแรก",href:"/"},{label:"บทความ",href:"/articles/"},{label:g.title}]}/>
 <article className={s.story}><small>ทีม HUGLAO · {g.publishDate} · อ้างอิงราคาปกติของ HUGLAO</small>
 {photo(i?1:3)}{i?<Budget/>:<Cities/>}
 <h2>ดูโปรแกรมและเงื่อนไขก่อนจอง</h2>
 {trips.map(t=><Link className={s.row} key={t.slug} href={pathFor(t)}>{t.coverTitle} · {duration(t)} →</Link>)}
 <p>ทีมตรวจรถและห้องตามวันเดินทาง ส่งภาพที่พักและแผนให้ดูก่อนยืนยันการจอง <Link href="/terms/">อ่านเงื่อนไข</Link></p>
 <Link className={s.cta} href="/tours/">เทียบราคา 5 ทริป</Link>
 <a className={s.cta} data-analytics-location={(i?"budget":"cities")+"_guide"} href={lineBase+encodeURIComponent("สนใจทริปส่วนตัว\nวันเดินทาง: \nประเภทรถ: \nจำนวนผู้เดินทาง: \nเบอร์โทร: ")}>ขอราคาผ่าน LINE OA</a>
 <h2>อ่านต่อ</h2><Link href={guidePath(1-i)}>{guides[1-i].title}</Link>
 {i===1 && <p className="my-5"><a className="font-bold underline" href="/articles/suv-van-two-day-cost/">เที่ยวลาว 4 คน ใช้ SUV วันเที่ยวแล้วเปลี่ยนเป็นรถตู้วันย้ายเมือง คุ้มไหม →</a></p>}
</article></main>
}
