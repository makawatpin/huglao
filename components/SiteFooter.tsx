import Image from "next/image";
import Link from "next/link";
import FooterLine from "./FooterLine";
import {contacts} from "./Contacts";
import {channels} from "@/data/channels";
import {cities} from "@/data/directory";
import {SITE,ROUTE_GROUPS,SERVICE_GROUPS,VEHICLE_GROUPS,getVehicleHref} from "@/data/site";
import "./siteFooter.css";

type Item=[string,string];
const routes=["vientiane-city","vientiane-vang-vieng","vientiane-muang-feuang","muang-feuang-vang-vieng","vientiane-nam-pien-yorla-pa"];
const sections:{title:string;items:Item[]}[]=[
 {title:"แพ็กเกจและเส้นทางเที่ยว",items:[
  ["ดูแพ็กเกจทั้งหมด","/tours/"],...cities.map(([name,,url]):Item=>[name,url]),
  ["เที่ยวลาวกับเรา","/travel-with-us/"],
  ...ROUTE_GROUPS.filter(r=>routes.includes(r.slug)).map((r):Item=>[r.name,"/routes/"+r.slug+"/"])
 ]},
 {title:"รถพร้อมคนขับและบริการ",items:[
  ["บริการทั้งหมด","/services/"],["รถพร้อมคนขับ","/car-with-driver/"],["เหมารถตามเมือง","/car-with-driver/#city-services"],["ราคาเหมารถ","/car-with-driver/#pricing"],["รถรับส่ง","/services/#transfers"],
  ...VEHICLE_GROUPS.map((v):Item=>[v.name,getVehicleHref(v.slug)]),
  ...SERVICE_GROUPS.map((v):Item=>[v.name,"/services/"+v.slug+"/"])
 ]},
 {title:"เกี่ยวกับฮักลาวและข้อมูลสำคัญ",items:[
  ["รู้จักฮักลาว","/about/"],["ติดต่อทีมงาน","/about/#contact"],["คู่มือเที่ยวลาว","/articles/"],["คำถามที่พบบ่อย","/faq/"],["เงื่อนไขการใช้บริการ","/terms/"],["นโยบายความเป็นส่วนตัว","/privacy/"],["เครดิตภาพ","/image-credits/"]
 ]}
];

export default function SiteFooter(){
 return <footer className="endSite">
 <div className="endWrap">
  <div className="endHead">
   <Link href="/" aria-label="ฮักลาว หน้าแรก"><Image src="/assets/huglao-header-emblem.webp" alt="" width={56} height={45}/><span>HUGLAO<small>เที่ยวลาวในแบบคุณ</small></span></Link>
   <a href="#" aria-label="กลับขึ้นด้านบน">ขึ้นด้านบน ↑</a>
  </div>
  <div className="endColumns">
   <section aria-label="ติดต่อฮักลาว">
    <FooterLine fallback={SITE.lineUrl} className="endLine"/>
    <address>
     {contacts.map(c=><a key={c.id} href={c.href} data-contact={c.id}><span>คุณ{c.name}</span><strong>{c.number}<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M5 3h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4q0 2-3 2C10 20 4 14 3 6q0-3 2-3Z"/></svg></strong></a>)}
     <a href={"mailto:"+SITE.email}>อีเมล <span>{SITE.email}</span></a>
    </address>
    <nav className="endSocial" aria-label="ติดตามฮักลาว">{channels.map(c=><a href={c.url} key={c.name} target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd"><path d={c.path}/></svg>{c.name}</a>)}</nav>
   </section>
   <nav className="endLinks" aria-label="ข้อมูลท้ายเว็บไซต์">
    {sections.map((s,i)=><details name="footer-menu" key={s.title}><summary>{s.title}</summary>
     {s.items.map(([label,url])=><Link key={url+label} href={url}>{label}</Link>)}
     {i===2&&<p>{SITE.registeredAddress}<br/>เลขทะเบียนนิติบุคคล {SITE.registrationNumber}</p>}
    </details>)}
   </nav>
  </div>
  <div className="endCopyright">© 2026 {SITE.legalName}</div>
 </div></footer>
}
