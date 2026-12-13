"use client"
import {useSyncExternalStore,type ReactNode} from "react"
import Link from "next/link"
import fares from "@/data/tour-prices.json"
import {money,duration,pathFor,trips,border} from "@/data/tours"
import {startingFare} from "@/data/tour-summary"
import {lineBase} from "@/data/booking"
import {trackEvent} from "@/lib/analytics"
import "./TourCompare.css"
import "./planner.css"
function subscribe(fn:()=>void){
 window.addEventListener("popstate",fn);window.addEventListener("party-change",fn)
 return ()=>{window.removeEventListener("popstate",fn);window.removeEventListener("party-change",fn)}
}
function read(){if(new URLSearchParams(location.search).has("guests"))return location.search
 try{return sessionStorage.getItem("hlParty10")||""}catch{return ""}}
export function useParty(){
 const snapshot=useSyncExternalStore<string|null>(subscribe,read,()=>null)
 const p=new URLSearchParams(snapshot??"")
 const raw=Number(p.get("guests")),n=Number.isInteger(raw)&&raw>=2&&raw<=11?raw:10
 const options=fares[0][n-2]||[],vehicle=(!raw?options.find(r=>r.vehicle==="ตู้ ลาว")?.vehicle:options.find(r=>r.vehicle===p.get("ride"))?.vehicle)||""
 const query=n?"?"+new URLSearchParams({guests:String(n),ride:vehicle}):""
 function update(count:number,ride=vehicle){
 const rows=fares[0][count-2]||[],v=rows.find(r=>r.vehicle===ride)?.vehicle||(rows.length===1?rows[0].vehicle:"")
 const u=new URL(location.href);u.searchParams.delete("guests");u.searchParams.delete("ride")
 const q=new URLSearchParams();if(count){q.set("guests",String(count));u.searchParams.set("guests",String(count))}
 if(v){q.set("ride",v);u.searchParams.set("ride",v)}
 try{sessionStorage.setItem("hlParty10",q.toString())}catch{}
 history.replaceState(history.state,"",u);window.dispatchEvent(new Event("party-change"))
 trackEvent("party_select",{guest_count:count,ride:v,page_path:u.pathname})
 }
 return {ready:snapshot!==null,n,vehicle,options,update,chosen:!!vehicle,query}
}
export function rideLabel(v:string){return !v?"เลือกจุดรับ":v.startsWith("SUV")?"SUV · ด่านฝั่งลาว · ไม่มีไกด์":v.includes("หนองคาย")?"รถตู้พร้อมไกด์ · หนองคาย":"รถตู้พร้อมไกด์ · ด่านฝั่งลาว"}
export function Picker({index}:{index?:number}){
 const {n,vehicle,update,ready}=useParty()
 if(!ready)return <div className="hp min-h-48" role="status">กำลังเตรียมตัวเลือกรถและจำนวนคน</div>
 return <div className="hp"><div className="partyRow"><label>ผู้เดินทาง<select aria-label="จำนวนผู้เดินทาง" value={n} onChange={e=>update(+e.target.value,"")}>{Array.from({length:10},(_,j)=><option key={j} value={j+2}>{j===9?"11+":j+2} คน</option>)}</select></label><button aria-label="ลดจำนวน" disabled={n<=2} onClick={()=>update(n-1)}>−</button><button aria-label="เพิ่มจำนวน" disabled={n===11} onClick={()=>update(n?n+1:2)}>+</button></div>
  {n===11?<p>ตั้งแต่ 11 คน ทีมงานจัดรถและเสนอราคาเฉพาะกลุ่มผ่าน LINE</p>:n>0&&n<4?<p>รถ SUV ส่วนตัว · รับด่านฝั่งลาว · ไม่มีไกด์</p>:n>0&&index===undefined?<label>รถและจุดรับ<select style={{display:"block",width:"100%",padding:12,border:"1px solid #91a89c",borderRadius:12,background:"white"}} value={vehicle} onChange={e=>update(n,e.target.value)}><option value="">เปรียบเทียบทุกตัวเลือก</option>{fares[0][n-2].map(r=><option key={r.vehicle} value={r.vehicle}>{rideLabel(r.vehicle)}</option>)}</select></label>:n>0&&<><h3>รถและจุดรับ</h3>{fares[index??0][n-2].map(r=><button type="button" className="hpRide" key={r.vehicle} aria-pressed={vehicle===r.vehicle} onClick={()=>update(n,r.vehicle)}>{rideLabel(r.vehicle)} {index!==undefined&&<b>{money(r.price)} บาท/คน</b>}</button>)}</>}
 {vehicle.includes("หนองคาย")&&<p>{border}</p>}</div>
}
export function SelectedPrice({index,fallback}:{index:number;fallback:ReactNode}){
 const {n,vehicle,ready}=useParty()
 if(!ready)return <div className="tp-from min-h-20" role="status">กำลังคำนวณราคา</div>
 if(n===11)return <p>ขอราคากรุ๊ป 11 คนขึ้นไป</p>
 if(n&&!vehicle)return <p>เริ่ม {money(Math.min(...fares[index][n-2].map(r=>r.price)))} บาท/คน · {n} คน<br/>เลือกจุดรับเพื่อดูยอดรวม</p>;if(!vehicle)return fallback
 const price=fares[index][n-2].find(r=>r.vehicle===vehicle)!.price
 return <div className="tp-from">{money(price)} บาท/คน<small>{rideLabel(vehicle)} · รวม {n} คน {money(price*n)} บาท</small></div>
}
export function TripLine({location}: {index:number;location:string}){return <a className="tp-line" data-analytics-location={location} href={lineBase.slice(0,-1)}>ปรึกษาทริปทาง LINE</a>}
export function PriceTable({index}:{index:number}){return <details className="hp"><summary>ดูราคาทุกจำนวนคน · บาท/คน</summary>{fares[index].map((rows,j)=><div key={j}><b>{j+2} คน</b>{rows.map(r=><div className="hpRate" key={r.vehicle}>{rideLabel(r.vehicle)} <b>{money(r.price)}</b></div>)}</div>)}<p>{border}</p></details>}
export default function TourCompare({covers}:{covers:ReactNode[]}){
 const {query,n}=useParty()
 return <section id="compare-price" className="tp-cards"><h2>เทียบราคา 5 ทริปส่วนตัว</h2>
 <section><Picker/></section><p>ราคาช่วงปกติ กรุณายืนยันวันเดินทางและที่พักก่อนจอง ค่าเข้า กิจกรรม มื้อกลางวันและเย็นจ่ายเอง</p>
 <a className="tp-line" data-analytics-location="tour_compare" href={lineBase+encodeURIComponent("สนใจเทียบทริปส่วนตัว "+(n===11?"11 คนขึ้นไป":n?n+" คน":""))}>สอบถามผ่าน LINE OA</a>
 <div>{[0,1,3,2,4].map(i=><Link key={i} href={pathFor(trips[i])+query}>{covers[i]}<div><p>{duration(trips[i])}</p><SelectedPrice index={i} fallback={<p>{startingFare(trips[i])}</p>}/><b>เลือกโปรแกรม →</b></div></Link>)}</div>
 {trips.map((t,i)=><section key={i}><h3>{t.coverTitle} · {duration(t)}</h3><PriceTable index={i}/></section>)}</section>
}

