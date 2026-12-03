import MuangFeuangGallery from "@/components/MuangFeuangGallery";
import Image from "next/image";
import Link from "next/link";
import { destinations } from "@/data/route-reading";

const photos = {
  panorama: ["ang-namtong-panorama", 1600, 900, "บ้านพักลอยน้ำเรียงตัวตามแนวเขารอบอ่างน้ำตง"],
  path: ["ang-namtong-boardwalk", 1200, 675, "ทางเดินไม้ไผ่เชื่อมบ้านพักกลางอ่างน้ำตง"],
  cabins: ["ang-namtong-cabins", 1200, 675, "บ้านหลังคาจั่วริมอ่างน้ำตง มีแนวเขาอยู่ด้านหลัง"],
  river: ["raft-riverview", 1200, 900, "วิวลำน้ำและภูเขาหินปูนเมื่อมองจากระเบียงแพเมืองเฟือง"],
  morning: ["raft-almsgiving", 1000, 1333, "ผู้เข้าพักใส่บาตรจากแพ ขณะพระมารับบาตรทางเรือ"],
} as const;

function Photo({ id }: { id: keyof typeof photos }) {
  const [file, width, height, caption] = photos[id];
  return <figure><Image src={`/assets/muangfeuang-${file}.webp`} width={width} height={height} sizes="(max-width: 700px) 92vw, 560px" alt={caption} className="h-auto w-full rounded-xl" />
    <figcaption className="mt-2 text-sm text-[#59645d]">{caption}</figcaption></figure>;
}

export default function MuangFeuangGuide() {
  return <article className="bg-[#fffaf0] py-12"><div className="hl-shell max-w-5xl space-y-10 text-[#183326]">
    <section><h2 className="city-heading">เที่ยวเมืองเฟือง จากอ่างน้ำตงถึงแพริมน้ำลิก</h2>
      <p className="my-5 max-w-3xl leading-8">ถ้าอยากได้ภาพภูเขากับบ้านลอยน้ำ ให้ปักหมุดอ่างน้ำตง ถ้าอยากกินมื้อเย็นบนแพแล้วตื่นมาดูเรือผ่านหน้าที่พัก ให้เลือกค้างริมน้ำลิก สองบรรยากาศนี้อยู่ในเมืองเฟืองเหมือนกัน แต่จุดลงรถและช่วงเวลาที่น่าอยู่ต่างกัน โดยเฉพาะเมื่อมีเวลาเพียงวันเดียว</p>
      <Photo id="panorama" /></section>
    <section><h2 className="city-heading">อ่างน้ำตงและวัด Sinxaynaram</h2>
      <p className="my-4 max-w-3xl leading-8">เสน่ห์ของอ่างน้ำตงอยู่ตรงระยะใกล้และไกลในภาพเดียวกัน ด้านหน้าเป็นทางเดินไม้ที่ทอดถึงบ้านพัก ด้านหลังเป็นสันเขาซ้อนกัน ลองเผื่อเวลานั่งมองวิวบนฝั่งก่อนเดินลงไปถ่ายภาพ และถามผู้ดูแลว่าทางเดินส่วนใดเปิดให้ผู้มาเยือนใช้ได้ หากมากับคนที่เดินบนพื้นต่างระดับลำบาก ให้เลือกจุดชมอ่างจากฝั่งเป็นหลัก</p>
      <div className="grid gap-5 sm:grid-cols-2"><Photo id="path"/><Photo id="cabins"/></div>
      <p className="mt-5 max-w-3xl leading-8">สำหรับครึ่งวันที่อยากผสมทั้งวัดและธรรมชาติ ให้เริ่มที่วัด Sinxaynaram ซึ่ง Tourism Laos ระบุเป็นจุดเที่ยวของเมืองเฟือง แล้วเลือกอ่างน้ำตงเป็นจุดที่สอง หากตั้งใจไปกินกลางวันที่แพน้ำลิก ให้แจ้งหมุดร้านแยกจากหมุดอ่างตั้งแต่ก่อนออกจากเวียงจันทน์</p></section>
    <section className="grid items-start gap-6 md:grid-cols-2"><div><h2 className="city-heading">หนึ่งคืนริมน้ำลิก พายเรือช่วงบ่าย ตื่นมาดูวิถีริมแพ</h2>
      <p className="mt-4 leading-8">ที่บ้านลาวเมืองเฟือง (Ban Lao Meuang Feuang) มีทั้งบ้านพักบนฝั่งและแพริมแม่น้ำ คนที่อยากลงน้ำลองสอบถามรอบพายคายักหรือเรือพาชมลำน้ำกับผู้ดูแลก่อน ส่วนคนที่อยากพักสามารถนั่งที่ระเบียงแล้วนัดกินข้าวพร้อมกันเมื่อเรือกลับถึงฝั่ง กลุ่มที่มีเด็กควรตกลงเรื่องเสื้อชูชีพ จุดขึ้นเรือ และสภาพน้ำในวันนั้นก่อนเลือกกิจกรรม</p>
      <p className="my-4 leading-8">เช้าวันถัดไป บางวันมีพระมารับบาตรทางเรือ ผู้ที่สนใจร่วมใส่บาตรควรถามเจ้าบ้านล่วงหน้าเรื่องเวลา ของที่เตรียม และจุดนั่งรอ หากอยากเก็บภาพ ให้ขออนุญาตและเว้นทางให้คนในชุมชนร่วมพิธีได้สะดวก</p><Photo id="river"/></div><Photo id="morning"/></section>
    <section><h2 className="city-heading">กาแฟสองบรรยากาศ เลือกวิวทุ่งหรือมื้อริมน้ำ</h2>
      <h3 className="mt-5 text-xl font-bold">Café Pha Leuang · มื้อเช้ากับแนวภูเขา</h3><p className="mt-2 max-w-3xl leading-8">คาเฟ่ของ Pavilion Pha Leuang เป็นตัวเลือกสำหรับคนที่อยากหยุดกินมื้อเช้าแล้วใช้เวลากับวิวทุ่งและภูเขาหินปูน เหมาะกับเช้าวันออกจากเมืองเฟือง หากไม่ได้พักที่นี่ ให้สอบถามเวลาครัวและการรับลูกค้าภายนอกก่อนให้รถมาส่ง <a className="underline" href="https://phaleuang.com/home/activities">ดูข้อมูลจาก Pavilion Pha Leuang</a></p>
      <h3 className="mt-5 text-xl font-bold">บ้านลาวเมืองเฟือง · กาแฟและอาหารลาวริมน้ำลิก</h3><p className="mt-2 max-w-3xl leading-8">Tourism Laos กล่าวถึงร้านกาแฟของที่พักและอาหารลาวที่คนในพื้นที่จัดเตรียม จุดนี้เข้ากับแผนที่สมาชิกอยากทำกิจกรรมต่างกัน เพราะนัดกลับมากินมื้อเดียวกันได้ หากพาผู้สูงอายุไปด้วย ให้ถามเรื่องโต๊ะบนฝั่งและระยะเดินจากรถถึงโต๊ะก่อนเลือกที่นั่ง <a className="underline" href={destinations.fuang.href}>อ่านเรื่องบ้านลาวเมืองเฟืองจาก Tourism Laos</a></p></section>
    <MuangFeuangGallery />
    <section><h2 className="city-heading">จัดวันอย่างไรเมื่อเริ่มจากเวียงจันทน์</h2>
      <p className="mt-4 max-w-3xl leading-8"><strong>ไปเช้าเย็นกลับ</strong> · ช่วงเช้ารับที่โรงแรมแล้วแวะวัด เลือกมื้อกลางวันที่บ้านลาวเมืองเฟือง ช่วงบ่ายใช้เวลากับริมน้ำ หรือสลับเป็นอ่างน้ำตงหากอยากถ่ายภาพภูเขาเป็นหลัก ตกลงเวลาออกจากจุดสุดท้ายก่อนเพิ่มรอบเรือ</p>
      <p className="my-4 max-w-3xl leading-8"><strong>สองวันหนึ่งคืน</strong> · วันแรกแวะอ่างน้ำตงก่อนเข้าแพที่น้ำลิก ใช้บ่ายสำหรับพายเรือหรือพักบนระเบียงแล้วกินมื้อเย็นที่พัก วันที่สองเก็บช่วงเช้าริมแพ เลือกแวะวัดหรือ Café Pha Leuang ก่อนกลับเวียงจันทน์ หากจะไปวังเวียงต่อ ให้เลือกตารางรถสำหรับเส้นทางต่อเมืองโดยเฉพาะ</p>
      <div className="flex flex-wrap gap-5 font-semibold underline"><Link href="#route-pricing">ดูราคาเหมารถเวียงจันทน์–เมืองเฟือง</Link><Link href="/routes/muang-feuang-vang-vieng/">ดูแผนเมืองเฟืองต่อวังเวียง</Link><Link href="/articles/muang-feuang-day-or-overnight/">เปรียบเทียบไปวันเดียวกับพักแพ</Link></div></section>
  </div></article>;
}
