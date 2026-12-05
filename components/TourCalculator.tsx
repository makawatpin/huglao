"use client"
import {useState,useEffect} from "react"
import Image from "next/image"
import {Picker,PriceTable,useParty,rideLabel} from "./TourCompare"
import prices from "@/data/tour-prices.json"
import {trips,imageFor,money,duration} from "@/data/tours"
import {startingFare} from "@/data/tour-summary"
import {lineBase} from "@/data/booking"
import {trackEvent} from "@/lib/analytics"
import {plans,stops,extras,routeInfo,dayInfo} from "@/data/programs"

export default function Calculator({index:i}:{index:number}){
 const t=trips[i],list=plans[i],{n,vehicle}=useParty()
 const [id,set]=useState(0),[edits,edit]=useState<Record<string,boolean>>({}),[date,D]=useState(""),[phone,P]=useState(""),[note,N]=useState("")
 useEffect(()=>{function sync(){const k=list.findIndex(p=>"#"+p[0]===location.hash.replace(/(\d)$/,m=>list.some(a=>"#"+a[0]===location.hash)?m:""));if(k>=0)set(k)}sync();window.addEventListener("hashchange",sync);return()=>window.removeEventListener("hashchange",sync)},[list])
 const [key,title,...days]=list[id],original=days.join(" ").split(" ")
 const allowed=Object.keys(stops).filter(k=>i===1?!'river cave blue near hill kayak buggy balloon mini cafe lake dinner resort'.split(' ').includes(k):i===2||!'wat lik boat field local'.split(' ').includes(k))
 const on=(k:string)=>edits[key+k]??original.includes(k)
 const labels=(ks:string[])=>ks.map(k=>stops[k][0]).join(" · ")||"ไม่มี"
 const price=prices[i][n-2]?.find(r=>r.vehicle===vehicle)?.price,total=price?price*n:0
 const msg=[t.name+" "+duration(t),"โปรแกรม "+title,"วันที่ "+(date||"ยังไม่กำหนด"),n===11?"11 คนขึ้นไป":n?n+" คน":"รอยืนยันจำนวนคน",vehicle?rideLabel(vehicle):"ขอคำแนะนำรถและจุดรับ","เพิ่ม "+labels(allowed.filter(k=>on(k)&&!original.includes(k))),"ตัด "+labels(original.filter(k=>!on(k))),total?"ราคาพื้นฐาน "+money(total)+" บาท ยังไม่รวมรายการเสริม":"ขอราคา",phone&&"โทร "+phone,note,"ขอเช็กวันว่าง ที่พัก และแผนก่อนจอง"].filter(Boolean).join("\n")
 const href=lineBase+encodeURIComponent(msg)
 const photo=(path:string,alt:string)=><Image src={imageFor(path)} alt={alt} width={640} height={400}/>
 const groups=extras.map(s=>s.split(" "));groups.unshift(allowed.filter(k=>!groups.flat().includes(k)))
 return <section className="hp plan" id="programs"><h2>อยากเที่ยวแบบไหน?</h2><p>เลือกแผนตั้งต้น แล้วปรับจุดแวะให้เข้ากับกลุ่มของคุณ</p>
 <div className="hpGrid">{list.map(([slug,name,...ds],j)=>{
 const pic=ds.join(" ").split(" ").map(k=>stops[k][3]).find(Boolean)||t.days[j%t.days.length][2]
 return <a key={slug} href={"#"+slug} aria-current={id===j?"true":undefined} onClick={()=>{set(j);trackEvent("program_select",{tour_slug:t.slug,program:slug})}}>{photo(pic,"")}<b>{id===j?"✓ ":""}{name}</b></a>})}</div>
 {list.map(([slug,name,...ds],j)=><article id={slug} key={slug} hidden={id!==j}><h2>{name}</h2><p>{routeInfo[i]}</p><small>แผนตัวอย่างหลังผ่านด่าน เวลาและลำดับปรับตามวันจริง หากฝนตกเปลี่ยนกิจกรรมกลางแจ้งเป็นคาเฟ่หรือพักที่โรงแรม</small>
 <nav>{ds.map((_,d)=><a key={d} href={"#"+slug+d}>วันที่ {d+1}</a>)}</nav>
 {ds.map((s,d)=><section key={d} id={slug+d}><h3>วันที่ {d+1} · {d===ds.length-1?"เดินทางกลับ":i===1||i===2&&!d?"พักเมืองเฟือง":"พักวังเวียง"}</h3><p>{dayInfo(i,d,d===ds.length-1)}</p>
 <ol>{s.split(" ").map(k=>{const [l,h,u,p]=stops[k];return <li key={k}><b>{l}{id===j&&!on(k)?" · ขอข้ามจุดนี้":""}</b>{p&&photo(p,l+" และบรรยากาศโดยรอบ")}<p>{h}</p>{u&&<a href={"/articles/"+u+"/"}>อ่านเพิ่มเติมเรื่อง{l} →</a>}</li>})}</ol></section>)}</article>)}
 <h2>ปรับแผนของคุณ</h2><p>เอาเครื่องหมายออกเพื่อข้ามจุดเดิม หรือติ๊กเพิ่มเพื่อให้ทีมจัดเส้นทาง การตัดจุดไม่ลดราคาพื้นฐานอัตโนมัติ</p>
 {groups.map((ks,j)=><details key={j}><summary>{["สถานที่","กิจกรรม · สอบถามราคา","ร้านอาหารและคาเฟ่"][j]} · เลือก {ks.filter(k=>allowed.includes(k)&&on(k)).length}</summary>{ks.filter(k=>allowed.includes(k)).map(k=><label key={k} className="hpOption"><input type="checkbox" checked={on(k)} onChange={e=>{edit({...edits,[key+k]:e.target.checked});trackEvent("activity_select",{tour_slug:t.slug,program:key,item_id:k,selected:Number(e.target.checked)})}}/>{stops[k][3]&&photo(stops[k][3],"")}<span>{stops[k][0]}<small>{stops[k][1]}</small></span></label>)}</details>)}
 <p>ทีมตรวจเวลาและแจ้งส่วนต่างสำหรับเส้นทางพิเศษก่อนจอง โรงแรม 3 ดาวขึ้นไป ส่งภาพและเสนอห้องผ่าน LINE ก่อนมัดจำ</p>
 <section id="tour-price"><h2>ราคาสำหรับกลุ่มของคุณ</h2><Picker index={i}/>
 <div className="hpBill" aria-live="polite">{total?<><strong>{money(price!)} บาท/คน</strong><p>{rideLabel(vehicle)} · {n===3?"1 ห้องพร้อมเตียงเสริม":Math.ceil(n/2)+" ห้อง"} ต่อคืน</p><b>รวม {n} คน {money(total)} บาท</b><p>มัดจำ 50% {money(total/2)} บาท หลังยืนยันแผน ส่วนที่เหลือชำระหลังจบทริป</p></>:n===11?"ขอราคาพิเศษผ่าน LINE":n?"เลือกรถและจุดรับเพื่อดูยอดรวม":startingFare(t)}</div>
 <p>รวมรถ ที่พัก อาหารเช้า น้ำดื่ม และประกัน ค่าเข้า กิจกรรม มื้อกลางวันและเย็นจ่ายเอง วันหยุดและเทศกาลโปรดเช็กราคาอีกครั้ง</p>
 <PriceTable index={i}/><a href="#booking">อ่านเงื่อนไขการจอง</a>
 <h3>ขอแผนและภาพที่พัก</h3><label>วันเริ่มทริป · เว้นว่างได้<input type="date" value={date} onChange={e=>D(e.target.value)}/></label><label>เบอร์โทร · ไม่บังคับ<input type="tel" maxLength={24} value={phone} onChange={e=>P(e.target.value)}/></label><label>ความต้องการเพิ่มเติม<textarea maxLength={300} value={note} onChange={e=>N(e.target.value)}/></label>
 <details><summary>ตรวจข้อความก่อนเปิด LINE</summary><p style={{whiteSpace:"pre-line"}}>{msg}</p></details>
 <button className="hpSend" onClick={()=>{trackEvent("line_click",{placement:"tour_plan",tour_slug:t.slug});window.open(href,"_blank","noopener,noreferrer")}}>ส่งแผนที่เลือกผ่าน LINE</button><small>ตรวจข้อความแล้วกดส่งใน LINE อีกครั้ง</small></section>
 <div className="hpDock"><span>{total?"รวม "+money(total):n?"เช็กราคา":startingFare(t).split(" · ")[0]}{total?" บาท":""}</span><a data-analytics-location="tour_dock" href="#tour-price">{total?"ดูยอดและส่ง LINE":"เลือกกลุ่มและดูราคา"}</a></div></section>
}
