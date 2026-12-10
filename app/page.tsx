import HomeTours from "@/components/HomeTours";

import HomeArticleCards from "@/components/HomeArticleCards";
import HomeServiceCards from "@/components/HomeServiceCards";


import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";


import { getAllArticles } from "@/lib/contentful";
import { mergeArticlePreviews } from "@/data/articles";
import { getMedia } from "@/data/media";
import { LINE_PLANNING_URL } from "@/data/booking";

const TITLE = "ทัวร์ลาวส่วนตัว วังเวียง เมืองเฟือง เวียงจันทน์ 2–3 วัน และรถพร้อมคนขับ | HUGLAO";
const DESCRIPTION = "เลือกทริปวังเวียง เมืองเฟือง หรือเวียงจันทน์ 2 วัน 1 คืน และ 3 วัน 2 คืน ดูราคาต่อคนและทั้งกลุ่ม รวมรถและโรงแรมพร้อมอาหารเช้า หรือจองรถและตั๋วรถไฟลาว–จีนแยกได้";
export const metadata: Metadata = {
  title: { absolute: TITLE }, description: DESCRIPTION, alternates: { canonical: "/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/", type: "website", images: [{ url: getMedia("vangVieng").src, alt: getMedia("vangVieng").alt }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [getMedia("vangVieng").src] },
};


const FAQS = [
  { q: "มีเวลา 2 หรือ 3 วัน เลือกทริปไหนดี?", a: "ถ้ามี 2 วัน เที่ยวในเวียงจันทน์ หรือเลือกเที่ยวถ้ำและแอ่งน้ำที่วังเวียง หรือไปพักริมน้ำลิกที่เมืองเฟือง ถ้ามี 3 วัน เลือกพักวังเวียงสองคืนหรือแบ่งพักเมืองละคืนได้" },
  { q: "แพ็กเกจส่วนตัวรวมอะไรบ้าง?", a: "รวมรถพร้อมคนขับ โรงแรมระดับ 3 ดาวขึ้นไป อาหารเช้าตามจำนวนคืน น้ำดื่ม และประกันการเดินทาง รถตู้รวมไกด์ ส่วน SUV ขอราคาไกด์เพิ่มได้ ค่าเข้าสถานที่ กิจกรรม มื้ออื่น และค่าใช้จ่ายข้ามด่านชำระเอง" },
  { q: "ได้ดูโรงแรมก่อนจองไหม?", a: "ทีมส่งภาพห้องพัก แผนเที่ยว และยอดทั้งกลุ่มผ่าน LINE OA ก่อนยืนยันการจอง" },
  { q: "เริ่มเดินทางได้จากเมืองไหนบ้าง?", a: "แพ็กเกจทั้ง 5 ทริปนัดรับที่ด่านฝั่งลาว รถตู้เลือกรับที่หนองคายได้โดยผู้เดินทางจ่ายค่าข้ามด่านเอง สำหรับบริการเหมารถ มีบริการเริ่มรับในเวียงจันทน์ วังเวียง และหลวงพระบาง แต่ละเมืองมีประเภทรถ จุดรับ และขอบเขตบริการต่างกัน เลือกเมืองและแจ้งแผนให้ทีมตรวจสอบก่อนจอง" },
  { q: "มีแค่บริการรถพร้อมคนขับหรือไม่?", a: "HUGLAO ช่วยวางแผนทริปส่วนตัว เลือกเส้นทางและจุดแวะ พร้อมบริการรถ คนขับ ตั๋วรถไฟ ไกด์ และบริการเสริมตามรายการที่ตกลงกัน รายละเอียดและความพร้อมต้องยืนยันก่อนจอง" },
  { q: "ยังไม่มีแผนเที่ยว ติดต่อได้ไหม?", a: "ได้ บอกวันเดินทาง จำนวนวัน เมืองที่สนใจ จำนวนคน และสไตล์ที่ชอบ ทีมจะช่วยเรียบเรียงเส้นทางและตรวจบริการที่เหมาะกับแผน" },
  { q: "ราคาเส้นทางรวมทุกบริการแล้วหรือยัง?", a: "ราคาบนหน้ารถเป็นราคาบริการรถตามขอบเขตที่ระบุ บริการเสริม ค่าเข้าสถานที่ กิจกรรม อาหาร และที่พักให้ตรวจตามรายการที่ตกลง ไม่ได้รวมอยู่ในราคาทุกรายการโดยอัตโนมัติ" },
];

export default async function Home() {
  const articles = mergeArticlePreviews(await getAllArticles()).slice(0, 4);

  return <main className="hl-home">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }) }} />
    <HomeTours /><HomeServiceCards />
    <section className="bg-white py-12"><div className="hl-shell max-w-4xl">
      <h2 className="city-heading">ทำไมต้องเที่ยวกับฮักลาว</h2>
      <p className="mt-4 leading-8">เลือกวันและจำนวนคน แล้วคุยกับทีมทาง LINE OA เราจะตรวจรถและห้องว่าง ส่งภาพที่พัก แผนเที่ยว จุดนัดรับ และยอดรวมทั้งกลุ่มให้ดูก่อนจอง คุณเลือกร้านอาหารเองได้ ไม่มีการบังคับเข้าร้านค้าหรือให้ทิป</p>
      <Link className="mt-3 inline-block underline" href="/terms/">อ่านเงื่อนไขการจอง</Link>
    </div></section>
    <section className="bg-[#f7f3e9] py-12 sm:py-16"><div className="hl-shell max-w-4xl"><h2 className="city-heading">ก่อนเริ่มวางแผนกับ HUGLAO</h2><div className="mt-6 divide-y divide-[#ddd4c1]">{FAQS.map(f => <details key={f.q} className="py-4"><summary className="min-h-11 cursor-pointer py-2 text-lg font-semibold text-[#0a2d20]">{f.q}</summary><p className="pb-4 pt-2 leading-8 text-[#59645d]">{f.a}</p></details>)}</div></div></section>
    <figure className="hl-shell"><Image src="/assets/muangfeuang-raft-almsgiving.webp" width={1200} height={600} className="w-full max-h-96 object-cover rounded-2xl" alt="บรรยากาศตักบาตรริมน้ำที่เมืองเฟือง"/><figcaption className="py-3">เช้าริมน้ำที่เมืองเฟือง</figcaption></figure>
    <HomeArticleCards articles={articles} />
    <section className="bg-[#071d13] py-16 text-white sm:py-24"><div className="hl-shell text-center"><p className="text-sm font-semibold text-[#efd276]">เริ่มจากความอยากไปของคุณ</p><h2 className="mx-auto mt-5 max-w-3xl font-serif-th text-[clamp(2.3rem,5vw,4rem)] font-bold leading-tight">ลาวครั้งนี้<br />อยากให้เป็นการเดินทางแบบไหน?</h2><p className="mx-auto mt-5 max-w-2xl leading-8 text-[#d5ddd7]">ส่งเมืองที่สนใจ วันเดินทาง และจำนวนคน ให้เราช่วยต่อไอเดียเป็นแผนที่เหมาะกับคุณ</p><a href={LINE_PLANNING_URL} target="_blank" rel="noopener noreferrer" className="hl-button-primary mt-8">ให้ช่วยวางแผนเที่ยว</a><Link href="/about/" className="mt-6 block text-sm text-[#d5ddd7] underline">รู้จัก HUGLAO และทีมงาน</Link></div></section>
    <div className="hl-shell py-5 text-xs leading-6 text-[#687169]">ภาพภูมิทัศน์: <Link href="/image-credits/" className="underline">ดูที่มา ผู้สร้าง และใบอนุญาตภาพ</Link></div>
  </main>;
}
