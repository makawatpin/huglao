"use client";

import { useState } from "react";

const tools = {
  "rail": {
    "title": "เทียบรถโรงแรมกับรถเหมา",
    "fields": [
      {
        "label": "จำนวนผู้โดยสาร",
        "value": "6",
        "time": false,
        "min": 1
      },
      {
        "label": "รถโรงแรมต่อคน (บาท)",
        "value": "150",
        "time": false,
        "min": 0
      },
      {
        "label": "รถเหมาทั้งคัน (บาท)",
        "value": "1000",
        "time": false,
        "min": 0
      }
    ]
  },
  "cars": {
    "title": "ลองเปลี่ยนรถวันย้ายเมือง",
    "fields": [
      {
        "label": "จำนวนคน",
        "value": "4",
        "time": false,
        "min": 1
      },
      {
        "label": "รถเล็กวันเที่ยว (บาท)",
        "value": "2000",
        "time": false,
        "min": 0
      },
      {
        "label": "รถเล็กวันย้ายเมือง (บาท)",
        "value": "4300",
        "time": false,
        "min": 0
      },
      {
        "label": "รถตู้วันย้ายเมือง (บาท)",
        "value": "4500",
        "time": false,
        "min": 0
      }
    ]
  },
  "time": {
    "title": "ต้องลุกจากโต๊ะกี่โมง",
    "fields": [
      {
        "label": "เวลาที่ต้องถึงสถานี",
        "value": "14:00",
        "time": true,
        "min": 0
      },
      {
        "label": "เดินจากโต๊ะไปขึ้นรถ (นาที)",
        "value": "10",
        "time": false,
        "min": 0
      },
      {
        "label": "ขับกลับโรงแรม (นาที)",
        "value": "20",
        "time": false,
        "min": 0
      },
      {
        "label": "รับกระเป๋า (นาที)",
        "value": "15",
        "time": false,
        "min": 0
      },
      {
        "label": "โรงแรมไปสถานี (นาที)",
        "value": "25",
        "time": false,
        "min": 0
      },
      {
        "label": "เวลาสำรอง (นาที)",
        "value": "30",
        "time": false,
        "min": 0
      }
    ]
  },
  "museum": {
    "title": "ลองแบ่งค่าแวะพิพิธภัณฑ์",
    "fields": [
      {
        "label": "คนทั้งหมด",
        "value": "5",
        "time": false,
        "min": 1
      },
      {
        "label": "คนที่ช่วยกันออกส่วนเพิ่ม",
        "value": "3",
        "time": false,
        "min": 1
      },
      {
        "label": "ค่ารถเดิม (บาท)",
        "value": "2500",
        "time": false,
        "min": 0
      },
      {
        "label": "ค่ารถเมื่อเพิ่มจุดแวะ (บาท)",
        "value": "3000",
        "time": false,
        "min": 0
      }
    ]
  },
  "airport": {
    "title": "ลองเทียบจุดนัดพบ",
    "fields": [
      {
        "label": "สนามบินเข้าเมือง (บาท)",
        "value": "600",
        "time": false,
        "min": 0
      },
      {
        "label": "รถที่นั่งด้วยกันไปสถานี (บาท)",
        "value": "800",
        "time": false,
        "min": 0
      },
      {
        "label": "สนามบินไปสถานีตรง (บาท)",
        "value": "900",
        "time": false,
        "min": 0
      },
      {
        "label": "เพื่อนเดินทางเอง (บาท ใส่ 0 ถ้าฟรี)",
        "value": "800",
        "time": false,
        "min": 0
      }
    ]
  },
  "route": {
    "title": "รถเที่ยวเดียวหรือเหมาเต็มวัน",
    "fields": [
      {
        "label": "รถส่งเที่ยวเดียว (บาท)",
        "value": "4500",
        "time": false,
        "min": 0
      },
      {
        "label": "รถไปร้านอาหารและกลับ (บาท)",
        "value": "400",
        "time": false,
        "min": 0
      },
      {
        "label": "รถเหมาวัน (บาท)",
        "value": "5000",
        "time": false,
        "min": 0
      },
      {
        "label": "จำนวนชั่วโมงที่คิดเพิ่ม",
        "value": "1",
        "time": false,
        "min": 0
      },
      {
        "label": "ค่าเกินเวลาต่อชั่วโมง (บาท)",
        "value": "200",
        "time": false,
        "min": 0
      }
    ]
  }
};
type Tool = keyof typeof tools;
const money = (value:number) => value.toLocaleString("th-TH", {maximumFractionDigits:2});
const clock = (n:number) => {
  const minutes = (n + 1440) % 1440;
  return String(Math.floor(minutes/60)).padStart(2,"0")+"."+String(minutes%60).padStart(2,"0")+" น."+(n<0?" ของวันก่อนหน้า":"");
};
function compare(a:number,b:number,x:string,y:string){
  const summary = a===b ? "ราคาเท่ากัน" : (a<b?x:y)+" ประหยัดกว่า "+money(Math.abs(a-b))+" บาท";
  return x+" "+money(a)+" บาท\n"+y+" "+money(b)+" บาท\n"+summary;
}

function calculate(kind:Tool, values:number[]){
  const [a,b,c,d,e,f]=values;
  switch(kind){
    case "rail": return compare(a*b,c,"รวมค่ารถรายคน","รถเหมา");
    case "cars": return "สลับรถเฉลี่ยคนละ "+money((b+d)/a)+" บาท\n"+compare(b+c,b+d,"รถเล็กทั้งสองวัน","สลับรถ");
    case "time": {
      if(b+c+d+e+f>=1440) return "ตรวจเวลาที่กรอกอีกครั้ง รวมแล้วถึง 24 ชั่วโมงหรือมากกว่า";
      const depart=a-c-d-e-f;
      return "ลุกจากโต๊ะ "+clock(depart-b)+"\nรถออกจากร้าน "+clock(depart)+"\nถึงสถานีตามแผน "+clock(a-f);
    }
    case "museum": {
      if(b>a) return "จำนวนคนที่ออกส่วนเพิ่มต้องไม่เกินจำนวนคนทั้งหมด";
      if(d<c) return "ค่ารถเมื่อเพิ่มจุดแวะต้องไม่น้อยกว่าค่ารถเดิม";
      return "ค่ารถเดิมคนละ "+money(c/a)+" บาท\nส่วนเพิ่มทั้งกลุ่ม "+money(d-c)+" บาท\nคนที่ออกส่วนเพิ่มจ่ายรวมคนละประมาณ "+money(c/a+(d-c)/b)+" บาท";
    }
    case "airport": return compare(a+b,c+d,"เจอที่โรงแรม","เจอที่สถานี");
    case "route": return compare(a+b,c+d*e,"แยกจอง","เหมาวันรวมค่าเกินเวลา");
  }
}

export default function TripCalculator({kind}:{kind:Tool}){
  const {title,fields}=tools[kind];
  const defaults=fields.map(field=>field.value);
  const [values,setValues]=useState(defaults);
  const numbers=values.map((v,i)=>{
    const field=fields[i];
    if(field.time){
      if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(v)) return NaN;
      const [hour,min]=v.split(":").map(Number);
      return hour*60+min;
    }
    return /^\d+$/.test(v) && +v>=field.min && +v<=999999 ? +v : NaN;
  });
  const invalid=numbers.findIndex(Number.isNaN);
  const message=invalid<0?calculate(kind,numbers):"ตรวจช่อง "+fields[invalid].label+(fields[invalid].time?" กรุณาระบุเวลา":" กรอกจำนวนเต็มตั้งแต่ "+fields[invalid].min+" ถึง 999,999");
  return <section aria-label={title} data-calculator={kind} className="my-8 rounded-2xl border border-[#c7d9cd] bg-[#edf4ee] p-4 text-left text-[#123a2d] sm:p-6">
    <h3 className="text-xl font-bold leading-snug">{title}</h3>
    <p className="my-3 text-base">ลองปรับตัวเลขตามทริปของคุณ ค่าตั้งต้นมาจากตัวอย่างในเรื่อง</p>
    {fields.map(({label,time,min},i)=><label key={label} className="mb-3 flex flex-wrap items-center justify-between gap-2 text-base">
      <span className="min-w-0 flex-[1_1_120px]">{label}</span>
      <input required aria-invalid={Number.isNaN(numbers[i])} type={time?"time":"number"} inputMode={time?undefined:"numeric"}
        min={time?undefined:min} max={time?undefined:999999} step={time?60:1}
        value={values[i]} onChange={event=>{const next=[...values];next[i]=event.target.value;setValues(next)}}
        className="min-h-12 w-[125px] max-w-full rounded-lg border border-[#82998a] bg-white px-2 text-base text-[#103b2c] focus:outline-2 focus:outline-[#11644d]"/>
    </label>)}
    <output aria-live="polite" className="block whitespace-pre-line border-t border-[#a3bcad] py-4 text-base font-bold">{message}</output>
    <button type="button" className="min-h-12 rounded-xl bg-[#103b2c] px-5 text-base font-semibold text-white" onClick={()=>setValues(defaults)}>คืนค่าตัวอย่าง</button>
    <p className="mt-3 text-sm leading-6">ใช้วางแผนเบื้องต้น กรุณายืนยันจำนวนที่นั่ง เวลา และราคากับผู้ให้บริการก่อนจอง</p>
  </section>
}
