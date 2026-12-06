
import type { Trip } from "@/data/tours";

const nights: Record<string, string[]> = {
  "vientiane-2-days-1-night": ["เวียงจันทน์"],
  "vang-vieng-2-days-1-night": ["วังเวียง"],
  "muang-feuang-2-days-1-night": ["เมืองเฟือง"],
  "vientiane-muang-feuang-vang-vieng-3-days": ["เมืองเฟือง", "วังเวียง"],
  "vang-vieng-3-days-2-nights": ["วังเวียง", "วังเวียง"],
};

export function StayDetails({trip}: {trip: Trip}) {
  const stays = nights[trip.slug];
  return <section className="tp-box" id="stay">
    <h2>ที่พักและอาหารเช้า</h2>
    <p>พักโรงแรมระดับ 3 ดาวขึ้นไป รวมอาหารเช้า {stays.length} มื้อ ทีมส่งภาพห้องพักและแผนเที่ยวทาง LINE OA ให้เลือกก่อนยืนยันการจอง</p><ol className="my-4 flex flex-wrap gap-3">
      {stays.map((city, i) => <li key={i} className="rounded-xl bg-[#edf3eb] px-5 py-3">
        คืนที่ {i+1} · <strong>{city}</strong>
      </li>)}
    </ol>

    {stays.includes("วังเวียง") && <p>{stays.every(c=>c==="วังเวียง") && stays.length===2 ? "วางแผนพักโรงแรมเดียวกันทั้งสองคืนเพื่อไม่ต้องย้ายกระเป๋า โปรดตรวจห้องว่างต่อเนื่องก่อนจอง " : ""}หากอยากเดินไปร้านอาหารในเมือง หรืออยากได้ห้องเงียบ แจ้งความต้องการตอนขอราคาได้</p>}
    <p><b>การจัดห้อง</b> คำนวณจากห้องละ 2 คน {trip.slug==="vientiane-2-days-1-night"?"จำนวนคี่จัดห้องเพิ่มอีก 1 ห้อง หากต้องการเตียงเสริมสอบถามทาง LINE":"กลุ่ม 3 คนพักห้องเดียวพร้อมเตียงเสริมและอาหารเช้า"} หากต้องการแยกห้อง เตียงคู่ หรือพักเดี่ยว ให้ตรวจส่วนต่างก่อนจอง</p>
    <p>ภาพบนหน้าเว็บแสดงบรรยากาศสถานที่ โปรดยึดชื่อที่พัก ประเภทห้อง และอาหารเช้าที่ระบุในใบเสนอราคาของกลุ่ม</p>
  </section>;
}

export function BookingSteps() {
  return <section className="tp-box" id="booking">
    <h2>ขอราคาและยืนยันการจอง</h2>
    <ol className="my-4 list-decimal space-y-3 pl-6">
      <li><b>ทัก LINE OA</b> เริ่มจากโปรแกรมที่ชอบ ถ้าทราบวันและจำนวนคนแล้วแจ้งทีมได้เลย</li>
      <li><b>เลือกวันได้ทุกวัน</b> ทีมตรวจรถและห้องว่าง แล้วส่งแผนเที่ยว ภาพที่พัก จุดนัดรับส่ง และใบเสนอราคา หากเกิน 7 วันนับจากวันเสนอราคา ให้ยืนยันราคา รถ และที่พักอีกครั้งก่อนจอง</li>
      <li><b>ยืนยันทาง LINE</b> ตรวจชื่อที่พัก จุดรับส่ง เวลารถ และยอดรวม แล้วเก็บข้อความยืนยันจากทีม</li>
    </ol>
  </section>;
}
