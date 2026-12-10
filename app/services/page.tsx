import type {Metadata} from "next";
import {groups} from "@/data/directory";
import {Tiles} from "@/components/HomeServiceCards";
import PageHero from "@/components/PageHero";
import LineCta from "@/components/LineCta";
export const metadata:Metadata={title:"บริการเที่ยวลาว | ทัวร์ส่วนตัว รถรับส่ง และตั๋วเดินทาง",description:"เลือกทัวร์ เหมารถ จองรถรับส่ง ตั๋วรถไฟและเครื่องบิน หรือดูบริการไกด์ บัตรผ่านแดน และฝากรถหนองคาย",alternates:{canonical:"/services/"}};
export default function ServicesPage(){return <main>
<PageHero showServiceFacts={false} eyebrow="HUGLAO" title="บริการเที่ยวลาว" description="เลือกทั้งทริป หรือจองเฉพาะบริการที่ต้องการ" breadcrumbs={[{label:"หน้าแรก",href:"/"},{label:"บริการทั้งหมด"}]}/>
<div className="hl-shell directory"><nav aria-label="เลือกหมวดบริการ">{groups.map(g=><a key={g.id} href={"#"+g.id}>{g.title}</a>)}</nav>
{groups.map(g=><section key={g.id} id={g.id}><h2>{g.title}</h2><Tiles items={g.items}/></section>)}</div>
<LineCta title="อยากให้ช่วยเลือกบริการสำหรับทริปนี้ไหม?"/></main>}
