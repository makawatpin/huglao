import Image from "next/image";
import Link from "next/link";

const photos = {
  islands: ["2_Islands_on_Nam_Ngum_Lake.JPG", "เกาะเล็กสองเกาะกลางอ่างเก็บน้ำน้ำงึม"],
  boats: ["Boats_on_Nam_Ngum_Lake.JPG", "เรือหลายลำบนอ่างน้ำงึม"],
  crossing: ["Boat_on_Nam_Ngum_Lake-2.JPG", "เรือแล่นผ่านผืนน้ำของอ่างน้ำงึม"],
} as const;

function LakePhoto({ id }: { id: keyof typeof photos }) {
  const [file, caption] = photos[id];
  return <figure className="my-5">
    <Image src={`/images/nam-ngum/${id}.webp`} width={1000} height={750} sizes="(max-width: 768px) 94vw, 760px" className="h-auto w-full rounded-2xl" alt={caption} />
    <figcaption className="mt-2 text-sm leading-6 text-[#59645d]">{caption} · <a className="underline" href={`https://commons.wikimedia.org/wiki/File:${file}`}>Chaoborus</a> · <a className="underline" href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a> · ย่อและแปลงเป็น WebP</figcaption>
  </figure>;
}

export default function NamNgumStops() {
  return <article className="bg-[#fffaf0] py-12"><div className="hl-shell"><div className="mx-auto max-w-3xl space-y-9 leading-8">
    <header><h2 className="city-heading">เที่ยวน้ำงึม เลือกฝั่งให้ตรงกับวันที่อยากใช้ริมอ่าง</h2>
      <p className="mt-4">ถ้าคืนนี้นอนวังเวียง บ้านท่าเฮือเป็นจุดแวะสำหรับเดินตลาด กินข้าว และชมเกาะกลางอ่างก่อนเข้าเมือง แต่ถ้าออกจากเวียงจันทน์แล้วอยากใช้วันหยุดกับการล่องเรือหรือเล่นกอล์ฟ ลองเลือกแดนสวรรค์ทางด้านใต้ ทั้งสองแห่งมองออกไปเห็นอ่างน้ำงึมเดียวกัน แต่ใช้คนละทางเข้าและคนละจุดขึ้นเรือ</p>
      <LakePhoto id="islands"/></header>
    <section><h2 className="city-heading">บ้านท่าเฮือ · เดินตลาดหมู่บ้านประมง แล้วกินข้าวริมอ่าง</h2>
      <p className="my-4">เริ่มที่บ้านท่าเฮือ (Ban Tha Heua) เพื่อดูบ้านยกพื้นและตลาดของชุมชนประมงก่อนลงไปริมน้ำ คนที่ชอบถ่ายภาพจะได้ทั้งบรรยากาศหมู่บ้านและผืนน้ำที่มีเกาะเล็ก ๆ กระจายอยู่ไกลออกไป หากแวะเพียงครึ่งวัน เลือกตลาดกับมื้อกลางวันจะเหลือเวลานั่งชมวิวได้สบาย</p>
      <h3 className="text-xl font-bold">มื้อกลางวันที่ Sala Nam Ngum</h3>
      <p className="my-4">ห้องอาหารของ Sanctuary Nam Ngum Beach Resort เปิดมุมมองออกไปยังทะเลสาบ ตัวร้านจัดที่นั่งสองระดับใต้หลังคาทรงร่มขนาดใหญ่ มีทั้งอาหารลาวและอาหารตะวันตก เหมาะกับครอบครัวที่อยากนั่งโต๊ะเดียวกันแต่สั่งอาหารคนละแบบ ถ้าแวะกินข้าวโดยไม่ได้เข้าพัก ให้สอบถามโต๊ะว่างและเวลารับลูกค้าภายนอกก่อนนัดรถ <a className="underline" href="https://sanctuaryhotelsandresorts.com/sanctuary-nam-ngum-beach-resort/">ดูห้องอาหารและภาพสถานที่จาก Sanctuary</a></p>
      <LakePhoto id="boats"/>
      <h3 className="text-xl font-bold">พายคายัก พักที่ Nautical Club Café หรือค้างริมอ่าง</h3>
      <p className="my-4">ถ้าอยากใช้ช่วงบ่ายบนผืนน้ำ Nautical Club มีคายัก แพดเดิลบอร์ด และเรือถีบ ส่วน Nautical Club Café เป็นจุดพักดื่มเครื่องดื่มหลังขึ้นฝั่ง ผู้ประกอบการระบุคาเฟ่ไว้ในรายการกิจกรรม Watersport Fun หากต้องการแวะเฉพาะคาเฟ่ควรสอบถามสิทธิ์เข้าใช้ก่อน เลือกกิจกรรมตามสภาพน้ำและเวลาที่คณะอยากไปถึงวังเวียง <a className="underline" href="https://sanctuaryhotelsandresorts.com/experiences/watersport-fun/">ดูกิจกรรมและรายละเอียดคาเฟ่จากผู้จัด</a></p>
      <p><strong>พักที่ไหน</strong> · Sanctuary Nam Ngum Beach Resort มีบังกะโลวิวทะเลสาบและห้องสำหรับครอบครัว เหมาะกับคนที่อยากเก็บมื้อเย็นและเช้าวันถัดไปไว้ริมอ่าง แล้วค่อยเดินทางเข้าวังเวียงหลังอาหารเช้า <a className="underline" href="https://sanctuaryhotelsandresorts.com/our-hotels/">ดูประเภทห้องพัก</a></p></section>
    <section><h2 className="city-heading">แดนสวรรค์ · เลือกล่องเรือหรือออกรอบจากเวียงจันทน์</h2>
      <p className="my-4">Dansavanh Nam Ngum Resort อยู่ริมอ่างด้านใต้ ผู้ประกอบการระบุระยะทางจากนครหลวงเวียงจันทน์ประมาณ 70 กิโลเมตร ฝั่งนี้เหมาะกับวันที่ตั้งใจมาเที่ยวรีสอร์ตเป็นจุดหมายหลัก โดยเลือกจุดลงรถให้ตรงกับกิจกรรมตั้งแต่ตอนออกเดินทาง</p>
      <h3 className="text-xl font-bold">ชมเกาะทางเรือจาก Sukhanberry</h3>
      <p className="my-4">รีสอร์ตระบุว่ามีบริการเช่าเรือส่วนตัวที่ Sukhanberry เหมาะกับกลุ่มที่อยากใช้เวลาอยู่ด้วยกันบนเรือและเห็นแนวเกาะจากกลางอ่าง ก่อนจองให้ถามขนาดเรือ ระยะเวลารอบ เสื้อชูชีพสำหรับเด็ก และหมุดท่าขึ้นจริง แล้วนัดคนขับรับที่ท่าเดิมเมื่อกลับขึ้นฝั่ง</p>
      <LakePhoto id="crossing"/>
      <h3 className="text-xl font-bold">กอล์ฟและที่พักในแดนสวรรค์</h3>
      <p className="my-4">คนที่มาเล่นกอล์ฟให้ใช้ Dansavanh Golf &amp; Country Club เป็นจุดหมายและยืนยันเวลาออกรอบ ส่วนคนที่อยากพักต่อมีตัวเลือกในโครงการ เช่น International Resort Hotel และโซน Butterfly Valley Villa ควรขอชื่ออาคารเช็กอินและหมุดทางเข้าจากที่พัก โรงแรม คลับเฮาส์ และท่าเรือเป็นจุดนัดที่ต่างกัน <a className="underline" href="https://dansavanh.net/">ดูที่พัก กอล์ฟ และบริการเรือจากแดนสวรรค์</a></p></section>
    <section><h2 className="city-heading">จัดมื้ออาหาร กิจกรรม และรถให้พอดีกับหนึ่งวัน</h2>
      <p className="my-4"><strong>ไปต่อวังเวียง</strong> · ช่วงเช้าออกจากเวียงจันทน์ แวะตลาดท่าเฮือ กินกลางวันที่ Sala Nam Ngum แล้วเลือกระหว่างพักดื่มเครื่องดื่มกับพายคายักสักรอบก่อนเข้าเมือง ถ้าออกเรือชมเกาะ ให้ใช้เวลาขึ้นฝั่งเป็นหลักในการนัดรถ <Link className="underline" href="/routes/nam-ngum-vang-vieng/">ดูแผนเดินทางต่อวังเวียง</Link></p>
      <p><strong>กลับเวียงจันทน์</strong> · เลือกแดนสวรรค์แล้วจองเรือหรือเวลาออกรอบไว้หนึ่งกิจกรรมหลัก ตกลงมื้อกลางวันและจุดรับกลับตามอาคารที่ใช้บริการ ราคาค่ารถในตารางเป็นคนละรายการกับค่าห้อง อาหาร เรือ และกอล์ฟ ให้ทีมยืนยันหมุดและเวลารอก่อนจอง <Link className="underline" href="#route-pricing">ดูราคารถเวียงจันทน์–น้ำงึม</Link></p>
      <Link className="mt-4 inline-block underline" href="/articles/ban-tha-heua-nam-ngum/">อ่านคู่มือบ้านท่าเฮือและมื้อริมอ่าง</Link></section>
  </div></div></article>;
}
