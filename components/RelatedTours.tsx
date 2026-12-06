import Link from "next/link";
import { trips, duration, pathFor } from "@/data/tours";
import { startingFare } from "@/data/tour-summary";

export default function RelatedTours({ city }: { city: "river" | "vang" }) {
  const river = city === "river";
  const options = river ? [trips[1], trips[2]] : [trips[0], trips[3]];
  return (
    <aside aria-label="แพ็กเกจที่เกี่ยวข้อง" className="my-8 rounded-2xl border border-[#cad9ce] bg-[#f3f7f2] p-5 text-[#12392c]">
      <h2 className="font-serif-th text-2xl font-bold">
        {river ? "พักเมืองเฟืองแล้วไปวังเวียงต่อดีไหม?" : "เที่ยววังเวียงหนึ่งคืนหรือสองคืนดี?"}
      </h2>
      <p className="my-3 leading-7">
        {river
          ? "ถ้ามีสองวัน เลือกพักริมน้ำลิกแล้วกลับเวียงจันทน์ หากเพิ่มได้อีกคืน เดินทางต่อไปพักวังเวียงก่อนกลับ"
          : "ทริปสองวันเหมาะกับการเลือกจุดเที่ยวหลัก หากอยากมีวันเต็มสำหรับลากูนหรือพายคายัก เลือกพักวังเวียงสองคืน"}
      </p>
      {options.map(t => (
        <Link key={t.slug} href={pathFor(t)} className="my-3 block rounded-xl bg-white p-4 leading-7">
          <strong className="underline">{t.name} {duration(t)} →</strong>
          <span className="block text-sm">{startingFare(t)}</span>
        </Link>
      ))}
      <p className="text-sm">เริ่มจากเวียงจันทน์ รวมรถ ที่พัก และอาหารเช้า ค่าเข้า กิจกรรม และมื้ออื่นจ่ายเอง ช่วงเทศกาลและวันหยุดยาวสอบถามราคาอีกครั้ง</p>
      <Link className="mt-3 inline-block underline" href="/tours/">ดูแพ็กเกจเที่ยวลาวทั้ง 5 ทริป</Link>
    </aside>
  );
}
