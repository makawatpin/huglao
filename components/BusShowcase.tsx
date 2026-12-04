"use client";
import Image from "next/image";
import { useState } from "react";

type Photo = { id: number; alt: string; caption: string };
const views = [
  { ids: [8], label: "รถสีแดง" },
  { ids: [9], label: "รถสีฟ้า" },
  { ids: [6, 4], label: "ห้องโดยสาร" },
  { ids: [2], label: "เบาะนั่ง" },
];

export default function BusShowcase({photos}:{photos:readonly Photo[]}) {
  const [index,setIndex] = useState(0);
  return <figure className="coach-showcase">
    <a href="#bus-gallery" className="coach-window" aria-label="ดูภาพเต็มทั้ง 7 ภาพในอัลบั้ม">
      {views[index].ids.map(id=><span key={id}>
        <Image src={`/assets/partner-bus/bus-${id}.webp`} alt={photos.find(p=>p.id===id)?.alt ?? ""}
          className={`coach-shot-${id}`} fill unoptimized priority={id===8}/>
      </span>)}
    </a>
    <figcaption>
      <div role="group" aria-label="เลือกมุมมองรถ" className="coach-tabs">
        {views.map((v,i)=><button key={v.label} type="button" aria-pressed={index===i} onClick={()=>setIndex(i)}>{v.label}</button>)}
      </div>
    </figcaption>
  </figure>;
}
