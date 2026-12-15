import type {Metadata} from "next";
import Image from "next/image";
import Link from "next/link";
import {groups,rentalOverview} from "@/data/directory";
import {Tiles} from "@/components/HomeServiceCards";
import PageHero from "@/components/PageHero";
import LineCta from "@/components/LineCta";
export const metadata:Metadata={title:"บริการเที่ยวลาว | ทัวร์ส่วนตัว รถรับส่ง และตั๋วเดินทาง",description:"เลือกทัวร์ เหมารถ จองรถรับส่ง ตั๋วรถไฟและเครื่องบิน หรือดูบริการไกด์ บัตรผ่านแดน และฝากรถหนองคาย",alternates:{canonical:"/services/"}};
export default function ServicesPage(){return <main>
<PageHero showServiceFacts={false} eyebrow="HUGLAO" title="บริการเที่ยวลาว" description="เลือกทั้งทริป หรือจองเฉพาะบริการที่ต้องการ" breadcrumbs={[{label:"หน้าแรก",href:"/"},{label:"บริการทั้งหมด"}]}/>
<div className="hl-shell directory"><nav aria-label="เลือกหมวดบริการ">{groups.map(g=><a key={g.id} href={"#"+g.id}>{g.shortTitle ?? g.title}</a>)}</nav>
{groups.map(g=><section key={g.id} id={g.id}><h2>{g.title}</h2>
  {g.id==="cars" && <>
    <p>เปรียบเทียบประเภทรถ ราคา และเส้นทางตามเมือง</p>
    <Link className="hlJump" href={rentalOverview[2]}>ดูบริการเหมารถและราคาทั้งหมด →</Link>
    <h3>เลือกประเภทรถ</h3>
  </>}
  {g.id==="routes" ? (
    <Link className="routeFeature" href={g.items[0][2]}>
      <Image src="/images/vang-vieng-scenery/river-limestone-mountains.webp" alt="แม่น้ำและภูเขาหินปูนที่วังเวียง" width={1280} height={960}/>
      <div>
        <p>เที่ยวในเวียงจันทน์ หรือเดินทางต่อไป<span className="whitespace-nowrap">วังเวียง</span>และ<span className="whitespace-nowrap">เมืองเฟือง</span> เลือกเส้นทางและจุดแวะที่เหมาะกับทริปของคุณ</p>
        <span className="hlJump">ดูเส้นทางท่องเที่ยวทั้งหมด →</span>
      </div>
    </Link>
  ) : <Tiles items={g.items}/>}
</section>)}</div>
<LineCta title="อยากให้ช่วยเลือกบริการสำหรับทริปนี้ไหม?"/></main>}
