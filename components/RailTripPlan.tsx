import { fares, times } from "@/data/rail"

const plans = [
  {
    heading: "ไปวังเวียงเช้า กลับเย็น มีเวลาเที่ยวเท่าไร?",
    advice: "หักเวลาออกจากสถานี เดินทางเข้าเมือง และกลับมาเช็กอินก่อนเลือกรอบกลับ ถ้าอยากแวะถ้ำจังและบลูลากูน ให้แจ้งรอบกลับกับคนขับก่อนจัดลำดับเที่ยว",
    href: "/vang-vieng/train-station-transfer/",
    label: "ดูจุดรับและค่ารถจากสถานีวังเวียง",
  },
  {
    heading: "ไปหลวงพระบางทันมื้อเที่ยงไหม?",
    advice: "เวลาถึงในตารางคือเวลาถึงสถานี หากนัดกินข้าวในเมืองเก่า ให้เผื่อเวลารับกระเป๋าและนั่งรถเข้าเมืองด้วย ตัวอย่างขากลับด้านล่างเหมาะสำหรับวันถัดไป",
    href: "/luang-prabang/train-station-transfer/",
    label: "วางแผนรถจากสถานีหลวงพระบางเข้าเมือง",
  },
  {
    heading: "จากหลวงพระบาง แวะวังเวียงก่อนกลับเวียงจันทน์",
    advice: "หากจะเดินทางต่อในวันเดียวกัน ให้เทียบเวลาถึงกับรอบวังเวียงไปเวียงจันทน์แยกอีกเที่ยว ส่วนผู้ที่เริ่มจากวังเวียงให้ดูตารางไปหลวงพระบางและสอบถามราคาตามทิศทางจริง",
    href: "/services/train-ticket/vientiane-vang-vieng/#way1",
    label: "ดูรอบวังเวียงไปเวียงจันทน์",
  },
]

function clock(value: string) {
  return value.slice(0, 2) + "." + value.slice(2)
}

export default function RailTripPlan({ index }: { index: number }) {
  const plan = plans[index]
  const [from, to] = fares[index][0].split(" → ")
  const [out, back] = times[index]
  const [train, start, end] = out.split(" ")[0].split("/")
  const [reverse, leave, arrive] = back.split(" ").at(-1)!.split("/")
  const minutes = (v: string) => Number(v.slice(0, 2)) * 60 + Number(v.slice(2))
  const gap = minutes(leave) - minutes(end)
  return (
    <section className="my-5 rounded-2xl border border-[#ddd4c1] bg-white p-5">
      <h2 className="font-serif-th text-2xl font-bold">{plan.heading}</h2>
      <p className="mt-2">ตัวอย่างรอบเดินทาง โปรดเช็กอีกครั้งตามวันที่เดินทางจริง</p>
      <ul className="my-3 divide-y divide-[#ddd4c1]">
        <li className="py-2"><a href="#way0" className="underline">{from} → {to}</a><br/>{train} · {clock(start)}–{clock(end)} น.</li>
        <li className="py-2"><a href="#way1" className="underline">{to} → {from}</a><br/>{reverse} · {clock(leave)}–{clock(arrive)} น.</li>
      </ul>
      {index === 0 && <p>หากทั้งสองขบวนให้บริการวันเดียวกัน จะมีเวลาระหว่างรอบ {Math.floor(gap / 60)} ชั่วโมง {gap % 60} นาที รวมเวลาเดินทางไปกลับสถานี</p>}
      <p>{plan.advice}</p>
      <a className="mt-3 inline-block underline" href={plan.href}>{plan.label}</a>
      {index !== 2 && <p className="text-sm">ค่ารถรับส่งแยกจากราคาตั๋ว</p>}
    </section>
  )
}
