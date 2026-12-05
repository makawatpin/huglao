"use client"
import {useSyncExternalStore,type ReactNode} from "react"
import Link from "next/link"
import fares from "@/data/tour-prices.json"
import {money,duration,pathFor,trips,border} from "@/data/tours"
import {startingFare} from "@/data/tour-summary"
import {lineBase,tourContact} from "@/data/booking"
import {trackEvent} from "@/lib/analytics"
import "./TourCompare.css"
import "./planner.css"
function subscribe(fn:()=>void){
 window.addEventListener("popstate",fn);window.addEventListener("party-change",fn)
 return ()=>{window.removeEventListener("popstate",fn);window.removeEventListener("party-change",fn)}
}
function read(){if(new URLSearchParams(location.search).has("guests"))return location.search
 try{return sessionStorage.getItem("hlParty")||""}catch{return ""}}
export function useParty(){
 const p=new URLSearchParams(useSyncExternalStore(subscribe,read,()=>""))
 const raw=Number(p.get("guests")),n=Number.isInteger(raw)&&raw>=2&&raw<=11?raw:0
 const options=fares[0][n-2]||[],vehicle=options.find(r=>r.vehicle===p.get("ride"))?.vehicle||""
 const query=n?"?"+new URLSearchParams({guests:String(n),ride:vehicle}):""
 function update(count:number,ride=vehicle){
 const rows=fares[0][count-2]||[],v=rows.find(r=>r.vehicle===ride)?.vehicle||(rows.length===1?rows[0].vehicle:"")
 const u=new URL(location.href);u.searchParams.delete("guests");u.searchParams.delete("ride")
 const q=new URLSearchParams();if(count){q.set("guests",String(count));u.searchParams.set("guests",String(count))}
 if(v){q.set("ride",v);u.searchParams.set("ride",v)}
 try{sessionStorage.setItem("hlParty",q.toString())}catch{}
 history.replaceState(history.state,"",u);window.dispatchEvent(new Event("party-change"))
 trackEvent("party_select",{guest_count:count,ride:v,page_path:u.pathname})
 }
 return {n,vehicle,options,update,chosen:!!vehicle,query}
}
export function rideLabel(v:string){return !v?"เลือกจุดรับ":v.startsWith("SUV")?"SUV · ด่านฝั่งลาว · ไม่มีไกด์":v.includes("หนองคาย")?"รถตู้พร้อมไกด์ · หนองคาย":"รถตู้พร้อมไกด์ · ด่านฝั่งลาว"}
export function Picker({index}:{index?:number}){
 const {n,vehicle,update}=useParty()
 return <div className="hp"><b>เดินทางกี่คน?</b><div className="hpCount">{Array.from({length:10},(_,j)=><button type="button" key={j} aria-pressed={n===j+2} onClick={()=>update(j+2)}>{j===9?"11+":j+2} คน</button>)}</div>
 {n>0&&<button type="button" onClick={()=>update(0)}>ล้างตัวเลือก</button>}
 {n===11?<p>ตั้งแต่ 11 คน ทีมงานจัดรถและเสนอราคาเฉพาะกลุ่มผ่าน LINE</p>:n>0&&<><h3>รถและจุดรับ</h3>{fares[index??0][n-2].map(r=><button type="button" className="hpRide" key={r.vehicle} aria-pressed={vehicle===r.vehicle} onClick={()=>update(n,r.vehicle)}>{rideLabel(r.vehicle)} {index!==undefined&&<b>{money(r.price)} บาท/คน</b>}</button>)}</>}
 {vehicle.includes("หนองคาย")&&<p>{border}</p>}</div>
}
export function SelectedPrice({index,fallback}:{index:number;fallback:ReactNode}){
 const {n,vehicle}=useParty()
 if(n===11)return <p>ขอราคากรุ๊ป 11 คนขึ้นไป</p>
 if(!vehicle)return fallback
 const price=fares[index][n-2].find(r=>r.vehicle===vehicle)!.price
 return <div className="tp-from">{money(price)} บาท/คน<small>{rideLabel(vehicle)} · รวม {n} คน {money(price*n)} บาท</small></div>
}
export function TripLine({index,location}:{index:number;location:string}){
 const {n,vehicle}=useParty()
 return <a className="tp-line" data-analytics-location={location} href={n===11?lineBase+encodeURIComponent(trips[index].name+" กลุ่ม 11 คนขึ้นไป"):tourContact(trips[index],n||undefined,vehicle?rideLabel(vehicle):undefined)}>สอบถามผ่าน LINE OA</a>
}
export function PriceTable({index}:{index:number}){return <details className="hp"><summary>ดูราคาทุกจำนวนคน · บาท/คน</summary>{fares[index].map((rows,j)=><div key={j}><b>{j+2} คน</b>{rows.map(r=><div className="hpRate" key={r.vehicle}>{rideLabel(r.vehicle)} <b>{money(r.price)}</b></div>)}</div>)}<p>{border}</p></details>}
export default function TourCompare({covers}:{covers:ReactNode[]}){
 const {query,n}=useParty()
 return <section id="compare-price" className="tp-cards"><h2>เทียบราคา 4 ทริปส่วนตัว</h2>
 <Picker/><p>ราคาช่วงปกติ กรุณายืนยันวันเดินทางและที่พักก่อนจอง ค่าเข้า กิจกรรม มื้อกลางวันและเย็นจ่ายเอง</p>
 <a className="tp-line" data-analytics-location="tour_compare" href={lineBase+encodeURIComponent("สนใจเทียบทริปส่วนตัว "+(n===11?"11 คนขึ้นไป":n?n+" คน":""))}>สอบถามผ่าน LINE OA</a>
 <div>{[0,1,3,2].map(i=><Link key={i} href={pathFor(trips[i])+query}>{covers[i]}<div><p>{duration(trips[i])}</p><SelectedPrice index={i} fallback={<p>{startingFare(trips[i])}</p>}/><b>เลือกโปรแกรม →</b></div></Link>)}</div>
 {trips.map((t,i)=><section key={i}><h3>{t.coverTitle} · {duration(t)}</h3><PriceTable index={i}/></section>)}</section>
}
