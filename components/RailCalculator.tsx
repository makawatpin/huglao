"use client"
import {trainNumber,referenceFare} from "@/lib/rail-fare"
import {useEffect,useState,useSyncExternalStore} from "react"
import {times,labels,fares} from "@/data/rail"
import {lineBase} from "@/data/booking"
const clock=(s:string)=>s.slice(0,2)+":"+s.slice(2)
const trip=(s:string)=>{const [n,a,b]=s.split("/");return n+" · "+clock(a)+"–"+clock(b)}
const subscribe=(fn:()=>void)=>{
 window.addEventListener("popstate",fn)
 return ()=>window.removeEventListener("popstate",fn)
}
function selection(initial:number,search:string){
 const params=new URLSearchParams(search)
 const rail=params.get("rail")??""
 const hasJourney=/^[0-5]$/.test(rail)
 const j=hasJourney?Number(rail):initial*2
 const route=j>>1, reverse=j%2===1
 const choices=times[route][Number(reverse)].split(" ")
 const train=Math.max(0,choices.findIndex(s=>trainNumber(s)===params.get("train")))
 const options=labels.filter(s=>s.startsWith(choices[train][0]))
 const seat=options.indexOf(labels[Number(params.get("seat"))])
 const n=params.get("people")??"", kids=params.get("kids")??""
 const people=hasJourney&&/^[1-9]\d{0,2}$/.test(n)?n:"1"
 const transfer=hasJourney?params.get("transfer")??"":""
 return {route,reverse,train:hasJourney?train:0,seat:hasJourney?Math.max(0,seat):0,people,
  children:hasJourney&&/^\d{1,3}$/.test(kids)&&Number(kids)<=Number(people)?kids:"",
  car:["both","departure","arrival"].includes(transfer),
  direction:["departure","arrival"].includes(transfer)?transfer:"both"}
}

export default function Calculator({initial=0}:{initial?:number}){
 // Static exports hydrate the URL selection only on the client.
 const search=useSyncExternalStore(subscribe,()=>location.search,()=>"")
 return <RailQuote key={initial+search} start={selection(initial,search)}/>
}
function RailQuote({start}:{start:ReturnType<typeof selection>}){
 const [r,R]=useState(start.route),[back,B]=useState(start.reverse),[t,T]=useState(start.train),[k,K]=useState(start.seat),[n,N]=useState(start.people),[car,A]=useState(start.car)
 const routes=fares.map(([s])=>back?s.split(" → ").reverse().join(" → "):s), trains=times[r][Number(back)].split(" "), train=trains[t], classes=labels.filter(x=>x.startsWith(trainNumber(train)[0])), seat=classes[k]
 const [kids,setKids]=useState(start.children),[direction,setDirection]=useState(start.direction)
 const [from,to]=routes[r].split(" → ")
 const transfer=[direction!=="arrival"?"ส่งจากที่พักไปสถานี"+from:"",direction!=="departure"?"รับจากสถานี"+to+" ไปที่พัก":""].filter(Boolean).join(" และ ")
 const countOK=Number.isSafeInteger(+n)&&+n>0&&+n<=999
 const valid=countOK&&Number.isSafeInteger(+kids)&&+kids>=0&&+kids<=+n
 useEffect(()=>{
  const link=document.querySelector<HTMLAnchorElement>('header a[hreflang="en"]')
  if(!link?.pathname.startsWith("/en/services/train-ticket/"))return
  const query=new URLSearchParams({rail:String(r*2+Number(back)),train:trainNumber(train),
   seat:String(labels.indexOf(seat)),transfer:car?direction:"none"})
  if(valid){query.set("people",String(+n));query.set("kids",String(+kids))}
  link.search=query.toString()
 },[r,back,train,seat,car,direction,n,kids,valid])
 const price=referenceFare(r,back,train,seat)
 const total=price!==null&&valid?(price*Number(n)).toLocaleString("th-TH")+" บาท":null
 const msg=["สอบถามตั๋วรถไฟลาว–จีน","เส้นทาง: "+routes[r],"ขบวน: "+trainNumber(train),"เวลา: "+trip(train).split(" · ")[1]+" น.","วันเดินทาง: ","ชั้นโดยสาร: "+seat.slice(2),"จำนวนผู้โดยสาร: "+n+" คน",+kids?"รวมเด็ก "+kids+" คน กรุณาตรวจค่าโดยสารและสิทธิ์ที่นั่ง":"",total?"ราคาประมาณการตามค่าโดยสารผู้ใหญ่: "+total:"ราคา: สอบถามก่อนจอง",car?"ขอราคารถเที่ยวเดียวแยกตามจุด: "+transfer+" (เฉพาะส่วนที่ไม่รวมในรถเหมารายวัน)":"","กรุณาตรวจสอบชั้นโดยสารและราคาให้ก่อนครับ/ค่ะ"].filter(Boolean).join("\n")

 const field="mt-1 block h-12 w-full min-w-0 rounded-xl border border-[#81958b] bg-white px-3 text-base font-normal text-[#122f25] focus:outline-2 focus:outline-[#086544]"
 return <section id="calculator" className="my-6 scroll-mt-20 overflow-hidden rounded-2xl border border-[#d4ded7] bg-white text-[#13392b] shadow-sm">
 <div className="!static !block !bg-[#103b30] px-5 py-4 !text-white">
 <h2 className="!m-0 !text-xl !font-bold !text-white">คำนวณราคาตั๋วรถไฟ</h2>
 <div className="text-sm text-[#f5d687]">เที่ยวเดียว · รวมค่าจองแล้ว</div></div>
 <div className="grid min-w-0 gap-3 p-4 text-base leading-6 sm:grid-cols-2 sm:p-6">
 <div className="min-w-0 sm:col-span-2"><div className="flex items-center justify-between"><label htmlFor="rail-route" className="font-semibold">เส้นทาง</label>
 <button type="button" className="min-h-11 rounded-lg bg-[#edf5ef] px-3 font-semibold text-[#14543c]" onClick={()=>{B(!back);T(0);K(0)}}>⇄ สลับทาง</button></div>
 <select id="rail-route" className={field} value={r} onChange={e=>{R(+e.target.value);T(0);K(0)}}>{routes.map((s,j)=><option key={s} value={j}>{s}</option>)}</select></div>
 <label className="min-w-0 font-semibold">ขบวนและเวลาโดยประมาณ<select className={field} value={t} onChange={e=>{T(+e.target.value);if(trains[+e.target.value][0]!==train[0])K(0)}}>{trains.map((s,j)=><option key={s} value={j}>{trip(s)}</option>)}</select></label>
 <label className="min-w-0 font-semibold">ประเภทที่นั่ง<select className={field} value={k} onChange={e=>K(+e.target.value)}>{classes.map((s,j)=><option key={s} value={j}>{s.slice(2)}</option>)}</select></label>
 <div className="flex items-center justify-between gap-1"><label htmlFor="rail-count" className="font-semibold">ผู้โดยสารทั้งหมด</label><div className="flex items-center rounded-xl border border-[#81958b]">
 <button type="button" aria-label="ลดจำนวนผู้โดยสาร" disabled={+n<=1} className="size-11 text-2xl disabled:opacity-40" onClick={()=>N(String(Math.max(1,+n-1)))}>−</button>
 <input id="rail-count" type="number" min="1" max="999" inputMode="numeric" className="h-11 w-14 text-center font-bold [&::-webkit-inner-spin-button]:appearance-none" value={n} onChange={e=>N(e.target.value)}/>
 <button type="button" aria-label="เพิ่มจำนวนผู้โดยสาร" disabled={+n>=999} className="size-11 text-2xl" onClick={()=>N(String(+n+1))}>+</button></div></div>
 <label>จำนวนเด็ก (ถ้ามี รวมในยอดผู้โดยสารแล้ว)<input type="number" min="0" max={n} inputMode="numeric" className={field} value={kids} onChange={e=>setKids(e.target.value)}/></label>
 <label className="flex min-h-11 items-center gap-2"><input className="size-5 accent-[#086544]" type="checkbox" checked={car} onChange={e=>A(e.target.checked)}/> ขอราคารถรับส่งแยกด้วย</label>
 {car&&<label className="sm:col-span-2">รถรับส่งเที่ยวเดียว<select className={field} value={direction} onChange={e=>setDirection(e.target.value)}><option value="departure">ที่พัก → สถานี{from}</option><option value="arrival">สถานี{to} → ที่พัก</option><option value="both">ทั้งต้นทางและปลายทาง</option></select>{transfer} · ขอราคาแยกจากตั๋ว หากรวมอยู่ในช่วงเวลาเหมาเต็มวันที่ตกลงแล้วจะไม่คิดซ้ำ</label>}
 <div className="rounded-xl bg-[#faf4e4] p-4 sm:col-span-2"><output className="block">{!countOK?"กรอกจำนวนเต็ม 1–999 คน":!valid?"จำนวนเด็กต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึงจำนวนผู้โดยสารทั้งหมด":price===null?<><strong className="block">สอบถามก่อนจอง</strong>กรุณาสอบถามราคาและตรวจสอบชั้นโดยสารตามวันเดินทางจริงกับทีมงานก่อนจอง</>:<><span className="block text-sm">ราคาประมาณการ · {price.toLocaleString("th-TH")} บาท × {+n} คน</span><strong className="block py-1 text-3xl">{total}</strong><span className="block text-sm">ราคาประมาณการนี้คำนวณจากค่าโดยสารผู้ใหญ่ หากมีเด็กเดินทางด้วย กรุณาแจ้งจำนวนเด็กเพื่อให้ทีมงานตรวจสอบค่าโดยสารและสิทธิ์ที่นั่งตามเที่ยวจริงก่อนชำระเงิน</span></>}</output></div>
 {valid&&<a data-analytics-location="rail-calculator" className="rounded-xl bg-[#076044] px-3 py-3 text-center font-bold !text-white !no-underline sm:col-span-2" href={lineBase+encodeURIComponent(msg)}>เช็กที่นั่งและราคาผ่าน LINE OA</a>}
 <div className="text-sm text-[#455c52] sm:col-span-2">แจ้งวันเดินทางใน LINE ทีมงานจะยืนยันรอบ ที่ว่าง และราคาก่อนชำระเงิน</div>
 </div></section>
}
