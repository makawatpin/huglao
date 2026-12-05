"use client"
import {useSyncExternalStore,type ReactNode} from "react"
import Link from "next/link"
import fares from "@/data/tour-prices.json"
import {money,duration,pathFor,trips,border} from "@/data/tours"
import {lineBase,tourContact} from "@/data/booking"
import "./TourCompare.css"

function subscribe(fn:()=>void){
 window.addEventListener("popstate",fn)
 window.addEventListener("party-change",fn)
 return ()=>{window.removeEventListener("popstate",fn);window.removeEventListener("party-change",fn)}
}
export function useParty(){
 const query=useSyncExternalStore(subscribe,()=>location.search,()=>"")
 const params=new URLSearchParams(query)
 const raw=Number(params.get("guests"))
 const n=Number.isInteger(raw)&&raw>=2&&raw<=10?raw:4
 const options=fares[0][n-2]
 const vehicle=options.find(r=>r.vehicle===params.get("ride"))?.vehicle??options[0].vehicle
 function update(count:number,ride=vehicle){
  const url=new URL(location.href)
  url.searchParams.set("guests",String(count))
  url.searchParams.set("ride",fares[0][count-2].some(r=>r.vehicle===ride)?ride:fares[0][count-2][0].vehicle)
  history.replaceState(null,"",url)
  window.dispatchEvent(new Event("party-change"))
 }
 return {n,vehicle,options,update,chosen:raw===n,query:"?"+new URLSearchParams({guests:String(n),ride:vehicle})}
}
export function rideLabel(v:string){
 return v.startsWith("SUV")?"SUV รับด่านฝั่งลาว":v.includes("หนองคาย")?"รถตู้รับหนองคาย":"รถตู้รับด่านฝั่งลาว"
}
export function SelectedPrice({index,fallback}:{index:number;fallback:ReactNode}){
 const {n,vehicle,chosen}=useParty()
 if(!chosen)return fallback
 const price=fares[index][n-2].find(r=>r.vehicle===vehicle)!.price
 return <div className="tp-from">{money(price)} บาท/คน<small>{rideLabel(vehicle)} · รวม {n} คน {money(price*n)} บาท</small><small>ราคาปกติ ไม่รวมค่าเข้า กิจกรรม มื้อกลางวันและเย็น</small>{vehicle.includes("หนองคาย")&&<small>ผู้เดินทางจ่ายค่าข้ามด่านเอง</small>}</div>
}
export function TripLine({index,location}:{index:number;location:string}){
 const {n,vehicle,chosen}=useParty()
 return <a className="tp-line" data-analytics-location={location} href={tourContact(trips[index],chosen||location==="tour_price"?n:undefined,chosen?rideLabel(vehicle):undefined)}>ขอราคาผ่าน LINE OA</a>
}
export default function TourCompare({covers}:{covers:ReactNode[]}){
 const {n,vehicle,options,update,query}=useParty()
 const items=[0,1,3,2].map(i=>{
  const t=trips[i],price=fares[i][n-2].find(r=>r.vehicle===vehicle)!.price
  return {i,t,price,href:pathFor(t)+query}
 })
 const line=lineBase+encodeURIComponent("ขอเปรียบเทียบแพ็กเกจทัวร์ส่วนตัว\nวันเดินทาง: \nประเภทรถ: "+rideLabel(vehicle)+"\nจำนวนผู้เดินทาง: "+n+" คน\nเบอร์โทร: ")
 return <section id="compare-price" className="tp-cards">
 <h2>เทียบราคาแพ็กเกจทัวร์ส่วนตัว</h2>
 <section className="tc">
 <label>เดินทางกี่คน?<select value={n} onChange={e=>update(+e.target.value)}>{fares[0].map((_,i)=><option key={i} value={i+2}>{i+2} คน</option>)}</select></label>
 <fieldset><legend>รถและจุดรับ</legend>{options.map(r=><button key={r.vehicle} type="button" aria-pressed={vehicle===r.vehicle} onClick={()=>update(n,r.vehicle)}>{vehicle===r.vehicle?"✓ ":""}{rideLabel(r.vehicle)}</button>)}</fieldset>
 <p>{n<4?"2–3 คน ใช้ SUV ไม่มีไกด์ รับด่านฝั่งลาว":n===4?"4 คนเลือก SUV ไม่มีไกด์ หรือรถตู้พร้อมไกด์":"รถตู้พร้อมไกด์ เลือกจุดรับได้"}</p>
 {vehicle.includes("หนองคาย")&&<p>{border}</p>}
 <div className="tc-head"><span>เลือกทริปดูรายละเอียด</span><span>บาทต่อคน</span></div>
 <section aria-live="polite" aria-atomic="true">{items.map(({t,price,href})=><Link className="tc-row" key={t.slug} href={href}><span>{t.coverTitle}<small>{duration(t)}</small><small>{t.days.length===3?(t.coverTitle==="วังเวียง"?"พักวังเวียงทั้งสองคืน":"พักเมืองละคืน"):"เลือกเที่ยวเมืองเดียว"}</small></span><span>{money(price)}<small>รวม {n} คน {money(price*n)} บ.</small></span></Link>)}</section>
<a className="tp-line tc-line" data-analytics-location="tour_compare" href={line}>เช็กวันว่างและราคาผ่าน LINE OA</a>
 <p>ราคาช่วงปกติ รวมรถ ที่พัก และอาหารเช้า<br/>ค่าเข้า กิจกรรม มื้อกลางวันและเย็นจ่ายเอง<br/>วันหยุดยาวและเทศกาล กรุณาเช็กราคาอีกครั้ง</p>
 </section>
 <h2>เลือกดูโปรแกรมเที่ยว</h2>
 <div>{items.map(({i,t,price,href})=><Link key={t.slug} href={href}>{covers[i]}<div><p className="tour-caption">{t.coverLine}</p><div className="tp-from">{money(price)} บาท/คน<small>{rideLabel(vehicle)} · รวม {n} คน {money(price*n)} บาท</small></div><b>ดูโปรแกรมและเงื่อนไข →</b></div></Link>)}</div>
 </section>
}

