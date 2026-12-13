"use client"
import Image from "next/image"
import {useEffect,useState,useSyncExternalStore} from "react"
import {Picker,SelectedPrice,TripLine,useParty,rideLabel} from "./TourCompare"
import {StayDetails,BookingSteps} from "./TourBooking"
import {trips,money,imageFor,border,duration} from "@/data/tours"
import library from "@/data/tour-library.json"
import prices from "@/data/tour-prices.json"
import {trackEvent} from "@/lib/analytics"
import "./journey.css"

const sites:Record<string,string[]>=library.places
const listen=(fn:()=>void)=>{window.addEventListener("hashchange",fn);window.addEventListener("popstate",fn);return()=>{window.removeEventListener("hashchange",fn);window.removeEventListener("popstate",fn)}}
const snapshot=()=>location.hash+"|"+location.search
const photo=(src:string,alt:string,first=false)=><Image src={src} width={760} height={475} alt={alt} priority={first} />
const ideas=[
 ["บอลลูนและพารามอเตอร์","ลอยชมแนวเขาจากบอลลูน หรือบินคู่กับนักบินพารามอเตอร์ รอบบินขึ้นกับสภาพลม","balloon"],
 ["ถ้ำนางฟ้าและสะพานฟ้า","ลองจัดวันเที่ยวฝั่งเหนือ แวะถ้ำและถ่ายรูปสะพาน แล้วยังเลือกซิปไลน์ได้ตามรอบ",""],
 ["บักกี้ชมชนบท","แบ่งเวลาครึ่งวันออกไปตามทางชนบทกับกลุ่มเพื่อน","buggy"],
 ["ผาหอคำและผาเงิน","ถ้าอยากเปลี่ยนจากผาหนามไซ ลองถามถึงผาหอคำหรือจุดแรกของผาเงิน ทางยังมีช่วงชัน",""],
 ["แฟรี่ คาเฟ่","เดินชมสวนดอกไม้ตามฤดู แล้วพักที่ระเบียงมองแนวเขา","fairy"],
 ["วิวสวยโดยไม่ขึ้นผา","เลือกทางไม้กลางทุ่งที่ The Mini Cafe หรือชมแสงเย็นจากดาดฟ้าในเมือง","mini"],
 ["ล่องน้ำลิก","แบ่งช่วงบ่ายไว้ชมแนวผาจากเรือ หากระดับน้ำไม่เหมาะเลือกพักริมฝั่ง","boat"],
 ["เช้าในเมืองเฟือง","ร่วมตักบาตรทางน้ำตามรอบชุมชน แล้วค่อยออกไปชมทุ่งนา","morning"]]
export default function Calculator({index:i}:{index:number}){
 const t=trips[i],list=library.plans[i],nights=t.days.length-1
 const {ready,n,vehicle,update}=useParty()
 const route=useSyncExternalStore(listen,snapshot,()=>"|")
 const [hash,search]=route.split("|"),selected=new URLSearchParams(search).get("program")
 const j=Math.max(0,list.findIndex(a=>hash==="#"+a.slug||(!list.some(b=>hash==="#"+b.slug)&&selected===a.slug)))
 const current=list[j],letter="ABCD"[j],fare=ready?prices[i][n-2]?.find(x=>x.vehicle===vehicle)?.price:undefined
 const [copied,setCopied]=useState(""),[meal,M]=useState("150"),[fees,F]=useState("0")
 useEffect(()=>{if(location.hash==="#"+current.slug)document.getElementById(current.slug)?.scrollIntoView()},[current.slug])
 function choose(slug:string){const u=new URL(location.href);u.searchParams.set("program",slug);u.hash=slug;u.searchParams.set("guests",String(n));u.searchParams.set("ride",vehicle);history.pushState(history.state,"",u);window.dispatchEvent(new Event("hashchange"));setCopied("");trackEvent("program_select",{tour_slug:t.slug,program:slug})}
 async function share(){const u=new URL(location.href);u.hash=current.slug;u.searchParams.set("guests",String(n));u.searchParams.set("ride",vehicle);u.searchParams.set("program",current.slug);try{await navigator.clipboard.writeText(u.href);setCopied("คัดลอกลิงก์แล้ว")}catch{setCopied(u.href)}}
 const options=i===4?[]:i===1?[6,7]:i===2?[6,7,4,1]:[0,1,2,3,4,5]
 const highlights=Array.from(new Set(current.days.flat().map(x=>x.k).filter(k=>sites[k][2]&&!["f","pho"].includes(k)))).slice(0,4)
 return <div className="journey" data-active-program={letter}>
 <section className="jrHero">
 {photo(imageFor(t.photo),t.alt,true)}
 <div><span>ทัวร์ส่วนตัว · {duration(t)}</span><h1>{t.coverTitle}</h1>รถพร้อมคนขับ · ที่พัก 3 ดาวขึ้นไป · <span style={{whiteSpace:"nowrap"}}>อาหารเช้า {nights} มื้อ</span></div>
 </section>
 <div className="jrBand"><SelectedPrice index={i} fallback={null}/><small>ราคาปกติ ค่าเข้า กิจกรรม และมื้อกลางวันกับเย็นจ่ายเอง</small><div className="jrActions"><a href="#tour-price">เทียบราคาตามจำนวนคน</a><TripLine index={i} location="tour_hero"/></div></div>
 <p className="jrIntro">{library.intros[i]}</p>
 <section id="programs"><h2>อยากเที่ยวแบบไหน?</h2><p>ดูเส้นทางตัวอย่างได้ {list.length} แบบ ราคาพื้นฐานเท่ากันสำหรับจำนวนคน รถ และจุดรับเดียวกัน</p>
 {i===4&&<aside className="my-4 rounded-xl bg-[#faf4e4] p-4 leading-7"><strong>ถ้าเริ่มทริปวันอาทิตย์</strong> วันที่สองตรงกับวันจันทร์ ซึ่งปกติพระธาตุหลวงปิดให้เข้าชมด้านใน ทีมงานจะตรวจสอบอีกครั้งและอาจสลับวันเที่ยวหรือพาชมด้านนอกหากเข้าถึงได้<p>เวลาเย็น 20.30–20.45 น. เป็นตัวอย่างในแผนเที่ยว กรุณาตกลงเวลารับส่งจริงกับทีมงานก่อนจอง</p></aside>}
 <div className="jrGrid">{list.map((a,k)=><a key={a.slug} href={"?guests="+n+"&ride="+encodeURIComponent(vehicle)+"&program="+a.slug+"#"+a.slug} aria-current={k===j?"true":undefined} onClick={e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();choose(a.slug);requestAnimationFrame(()=>document.getElementById(a.slug)?.scrollIntoView())}}>{photo(imageFor(sites[a.cover][2]),sites[a.cover][0])}<div><small>โปรแกรม {"ABCD"[k]} {k===j?"✓":""}</small><strong>{a.name}</strong><span>{a.about}</span></div></a>)}</div></section>
 {list.map((a,k)=><article key={a.slug} id={a.slug} hidden={k!==j}><small>โปรแกรม {"ABCD"[k]} · {duration(t)}</small><h2>{a.name}</h2>
 {k===j&&<><div className="jrChips">{highlights.map(h=><span key={h}>{sites[h][0]}</span>)}</div><button onClick={share}>คัดลอกลิงก์โปรแกรมนี้</button><small role="status">{copied}</small></>}
 <h2>แผนการเดินทาง</h2>{i===4&&<p>จากด่านฝั่งลาวและกลับด่านเดิม วันที่หนึ่งประมาณ {[44,31,34,39][k]} กม. วันที่สองประมาณ {[31,42,43,72][k]} กม. คิดจากที่พักตัวอย่างในเมือง ระยะทางเปลี่ยนตามโรงแรมและร้านที่เลือก <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a> · OSRM</p>}<p>เวลาโดยประมาณ เริ่มหลังผ่านด่านฝั่งลาว ปรับตามจุดรับ สภาพอากาศ และเวลาเดินทางกลับ ทีมยืนยันเวลารถช่วงเย็นและค่าใช้จ่ายก่อนจอง</p>
 {a.days.map((day,d)=><details className="jrDay" key={d} open={d===0}><summary>วันที่ {d+1} · {i===4?(d===0?"เที่ยวจนค่ำ พักในเมือง":"เที่ยวต่อและกลับด่าน"):d===nights?"กลับเวียงจันทน์":i===1||i===2&&d===0?"เมืองเฟือง":"วังเวียง"}<small>{day[0].t}–{day[day.length-1].t} น. · {i===4?[["สวนพระ · วัดสีเมือง · ประตูชัย","พระธาตุหลวง · ตลาด · คาเฟ่"],["วัดสีเมือง · หอพระแก้ว · วัดอินแปง","พระธาตุหลวง · ประตูชัย · สวนพระ"],["เฝอแซ่บ · คาเฟ่ · ตลาดกลางคืน","ตลาดขัวดิน · พระธาตุหลวง · สวนพระ"],["สวนพระ · ศูนย์ COPE · เมืองเก่า","พิพิธภัณฑ์ศิลปะลาว · พระธาตุหลวง · ประตูชัย"]][k][d]:day.filter(o=>sites[o.k][2]&&o.k!=="f").slice(0,3).map(o=>sites[o.k][0]).join(" · ")||"พักผ่อนตามแผน"}</small></summary>
 <ol>{day.map(({k:key,t:time,stay},idx)=>{const [title,desc,img,link]=sites[key];return <li key={idx}><time>{time} น.</time><h3>{title}</h3><p>{desc}</p>{img&&photo(imageFor(img),title)}{stay>0&&<small>ประมาณ {stay} นาที </small>}{link&&<a href={link.replace(/^https:\/\/www\.huglao\.com/,"")}>อ่านเพิ่มเติมเกี่ยวกับ{title}</a>}</li>})}</ol><p>{d===nights?"หากต้องต่อรถหรือเครื่องบิน แจ้งเวลานัดส่งเพื่อวางแผนขากลับ":'คืนนี้พัก'+(i===4?'เวียงจันทน์':i===1||i===2&&d===0?'เมืองเฟือง':'วังเวียง')+' รวมอาหารเช้าวันถัดไป'}</p></details>)}
 <a href="#programs">กลับไปดูโปรแกรมอื่น ↑</a></article>)}
 <section><h2>อยากแวะที่อื่นด้วยไหม?</h2><p>ถ้าอยากเที่ยวช้าลงหรือแวะเพิ่ม ทักมาคุยได้เลย เราช่วยดูว่าจุดไหนไปด้วยกันได้ในวันเดียว</p><div className="jrGrid">{i===4&&["vt_wat","vt_museum","vt_pho","vt_night"].map(key=><div key={key}>{photo(imageFor(sites[key][2]),sites[key][0])}<div><strong>{sites[key][0]}</strong>{sites[key][1]}</div></div>)}{options.map(id=>{const [title,desc,key]=ideas[id];return <div key={id}>{key&&photo(imageFor(sites[key][2]),sites[key][0])}<div><strong>{title}</strong>{desc}</div></div>})}</div><TripLine index={i} location="tour_ideas"/></section>
 <section><h2>รถและที่พักสำหรับกลุ่มคุณ</h2><div className="jrGrid">{[["/assets/huglao-suv-vinfast-front-branded.webp","SUV · 2–4 คน"],["/assets/huglao-hiace-front-quarter.webp","รถตู้ · 4–10 คน"],...(i!==1&&i!==4?[[imageFor("trip13/stayV"),"ตัวอย่างห้องวังเวียง"]]:[]),...([1,2].includes(i)?[[imageFor("trip13/stayM"),"ตัวอย่างห้องเมืองเฟือง"]]:[])].map(([src,label])=><figure key={src}>{photo(src,label)}<figcaption>{label}</figcaption></figure>)}</div><small>ภาพรถเป็นตัวอย่าง ทีมยืนยันรถและห้องพักตามวันเดินทาง</small><StayDetails trip={t}/></section>
 <section id="tour-price"><h2>ราคาสำหรับกลุ่มของคุณ</h2><Picker index={i}/><div className="jrBand" aria-live="polite"><SelectedPrice index={i} fallback={null}/>{fare&&<small>เฉลี่ย {money(Math.round(fare/t.days.length))} บาท/คน/วัน ก่อนค่าใช้จ่ายแยก</small>}</div>
 <p>ราคาปกติสำหรับทริปส่วนตัว วันหยุดและเทศกาลกรุณายืนยันอีกครั้ง</p>
 <table><caption>เปรียบเทียบราคา · บาทต่อคน</caption><thead><tr><th>คน</th><th>SUV<br/>ด่านลาว</th><th>รถตู้<br/>ด่านลาว</th><th>รถตู้<br/>หนองคาย</th></tr></thead><tbody>{prices[i].map((rows,b)=><tr key={b}><th>{b+2}</th>{["SUV ลาว","ตู้ ลาว","ตู้ หนองคาย"].map(v=>{const row=rows.find(x=>x.vehicle===v);return <td key={v}>{row?<button aria-label={(b+2)+" คน "+rideLabel(v)+" "+money(row.price)+" บาท"} aria-pressed={n===b+2&&vehicle===v} onClick={()=>{update(b+2,v);document.getElementById("tour-price")?.scrollIntoView()}}>{money(row.price)}</button>:"—"}</td>})}</tr>)}</tbody></table>
 {fare&&<details><summary>ลองคำนวณงบกินและเที่ยวเพิ่ม</summary><label>ค่าอาหารต่อมื้อ (บาท/คน) <input type="number" min="0" value={meal} onChange={e=>M(e.target.value)}/></label><label>ค่าเข้าและกิจกรรมทั้งทริป (บาท/คน) <input type="number" min="0" value={fees} onChange={e=>F(e.target.value)}/></label><p>รวมประมาณ {money(fare+Math.max(0,+meal)*(2*nights+1)+Math.max(0,+fees))} บาท/คน รวมอาหารที่จ่ายเอง {2*nights+1} มื้อ ตัวเลขตัวอย่าง ยังไม่รวมค่าข้ามด่านและบริการเพิ่ม</p></details>}
 <h3>รวมในราคา</h3><p>รถส่วนตัว คนขับ น้ำมันหรือค่าไฟ ทางด่วน {i===4?"น้ำดื่ม ":""}ที่พัก อาหารเช้า และประกันการเดินทาง รถตู้มีไกด์ ส่วน SUV ไม่มีไกด์</p>
 <h3>ค่าใช้จ่ายแยก</h3><p>ค่าเข้าชม กิจกรรม อาหารกลางวันและเย็น เครื่องดื่ม และค่าใช้จ่ายส่วนตัว ทิปตามสมัครใจ</p><p>{border}</p><TripLine index={i} location="tour_price"/></section>
 <section><h2>เที่ยวกับฮักลาว</h2><p>เดินทางเฉพาะกลุ่มของคุณ เลือกร้านอาหารได้เอง และดูภาพห้องจริงที่ทีมเสนอก่อนจอง หากอยากเปลี่ยนเส้นทาง เราจะแจ้งเวลาและส่วนต่างให้ทราบก่อน</p></section>
 <BookingSteps/>
 <div className="jrDock"><a href="#tour-price">โปรแกรม {letter}{ready&&(" · "+(n===11?"11+":n)+" คน")}<br/><b>{!ready?"กำลังคำนวณราคา":fare?money(fare)+" บาท/คน":"ดูราคา"}</b></a><TripLine index={i} location="tour_mobile"/></div>
 </div>
}

