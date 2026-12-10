"use client";
import {usePathname} from "next/navigation";
import {publishedVisit} from "@/data/visits";

export default function ArticlesLayout({children}:{children:React.ReactNode}){
  const visit=publishedVisit(usePathname().split("/")[2] || "");
  return <>{children}{visit && <aside aria-label="รีวิวจากทีมฮักลาว" className="mx-auto max-w-2xl p-6 leading-8">
    <h2 className="text-2xl font-bold">ฮักลาวไปมาแล้ว</h2>
    <p>{visit.reviewer} · ไปเมื่อ <time dateTime={visit.visited}>{new Date(visit.visited).toLocaleDateString("th-TH",{timeZone:"Asia/Bangkok",dateStyle:"long"})}</time></p>
    <p>{visit.experience}</p><p>ราคาตอนที่ไป {visit.pricePaid}</p>
    {visit.scores.map(s=><div key={s.label} className="border-b py-3">
      <strong>{s.label} · {s.stars}/5</strong>
      <span aria-hidden="true" style={{display:"block",width:"fit-content",background:"linear-gradient(90deg,#946509 "+s.stars*20+"%,#c8c5bc "+s.stars*20+"%)",backgroundClip:"text",color:"transparent",fontSize:24}}>★★★★★</span>
      <p>{s.reason}</p>
    </div>)}
    <p>{visit.disclosure}</p>
  </aside>}</>;
}
