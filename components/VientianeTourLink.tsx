import Link from "next/link"
import {trips,pathFor} from "@/data/tours"
import {startingFare} from "@/data/tour-summary"
export default function VientianeTourLink(){
 const t=trips[4]
 return <aside className="mx-auto my-6 max-w-3xl rounded-2xl bg-[#103e31] p-6 text-white">
 <Link className="block !text-white" href={pathFor(t)}><strong className="text-xl">เที่ยวเวียงจันทน์ 2 วัน 1 คืน</strong><br/>เลือกจาก 4 เส้นทางส่วนตัว รวมรถ ที่พัก และอาหารเช้า<br/>{startingFare(t)}<br/><small>ค่าเข้า กิจกรรม มื้อกลางวันและเย็นจ่ายเอง</small><br/><b className="text-[#ffda80]">ดูโปรแกรมและราคากลุ่มของคุณ →</b></Link></aside>
}
