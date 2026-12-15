export const accommodation = {
  open:false,
  href:"/hotels/",
  cities:["vang-vieng","muang-feuang","vientiane","luang-prabang"]
} as const;
type Card=[string,string,string,string];
type Group={id:string;title:string;items:Card[]};
export const cities:Card[]=[
 ["วังเวียง","ภูเขา ถ้ำ และคาเฟ่","/vang-vieng/","/images/vang-vieng-scenery/river-limestone-mountains.webp"],
 ["เมืองเฟือง","พักริมน้ำและชมวิถีชุมชน","/tours/muang-feuang-2-days-1-night/","/assets/muangfeuang-raft-riverview.webp"],
 ["เวียงจันทน์","เที่ยวเมืองและไหว้พระ","/vientiane/","/assets/commons-vientiane-patuxai.webp"],
 ["หลวงพระบาง","รถเที่ยวเมืองและรับส่ง","/luang-prabang/","/assets/dest-luangprabang.webp"]
];
export const rentalOverview:Card=["เหมารถพร้อมคนขับ","ดูประเภทรถและราคาตามเมือง","/car-with-driver/","/assets/huglao-hiace-front-quarter.webp"];
export const groups:Group[]=[
 {id:"trips",title:"ทัวร์ส่วนตัว",items:[
 ["เปรียบเทียบ 5 ทริป","ดูโปรแกรม 2–3 วันและราคาตามจำนวนคน","/tours/","/images/vang-vieng-scenery/rice-fields-limestone-mountains.webp"],
 ["จัดทริปตามใจ","เลือกเมืองและจุดแวะกับทีมฮักลาว","/services/private-trip-planning/","/assets/muangfeuang-raft-almsgiving.webp"]]},
 {id:"cars",title:"เหมารถพร้อมคนขับ",items:[
 ["รถเก๋งและ SUV","เดินทางเป็นคู่หรือกลุ่มเล็ก","/car-with-driver/sedan-suv/","/assets/huglao-suv-vinfast-front-branded.webp"],
 ["รถตู้","ดูที่นั่งและพื้นที่กระเป๋า","/van-laos/","/assets/huglao-hiace-side-door-open.webp"],
 ["มินิบัสและรถบัส","เลือกรถสำหรับหมู่คณะ","/car-with-driver/minibus-bus/","/assets/partner-bus/bus-1.webp"]]},
 {id:"transfers",title:"รถรับส่ง",items:[
 ["สนามบิน","รับส่งสนามบินหลวงพระบาง","/luang-prabang/airport-transfer/","/images/pickup-guides/lpairport-1.webp"],
 ["ด่านชายแดน","นัดรับที่ท่านาแล้ง","/vientiane/thanaleng-transfer/","/assets/commons-pickup-thanaleng.webp"],
 ["สถานีวังเวียง","รถรับส่งสถานีรถไฟ","/vang-vieng/train-station-transfer/","/images/pickup-guides/vang-vieng-station.webp"],
 ["สถานีหลวงพระบาง","รถรับส่งสถานีรถไฟ","/luang-prabang/train-station-transfer/","/images/pickup-guides/lpstation-1.webp"],
 ["เดินทางระหว่างเมือง","ดูเส้นทางและจุดแวะ","/travel-with-us/","/assets/dest-vangvieng.webp"]]},
 {id:"tickets",title:"ตั๋วเดินทาง",items:[
 ["รถไฟลาว–จีน","ดูขบวนและคำนวณราคา","/services/train-ticket/","/images/laos-china-train-guide/first-green-carriage.webp"],
 ["เที่ยวบินในลาว","สอบถามเที่ยวบินและสัมภาระ","/services/laos-domestic-flights/","/images/laos-domestic-flights/lao-airlines-luang-prabang.webp"]]},
 {id:"extras",title:"บริการเสริม",items:[
 ["บัตรผ่านแดน","ดูเอกสารและขั้นตอน","/services/temporary-border-pass/","/assets/xl-parking/border-pass.webp"],
 ["ฝากรถหนองคาย","ดูค่าจอดและจุดรับส่ง","/services/xl-parking/","/assets/xl-parking/covered.webp"],
 ["ไกด์ท้องถิ่น","สอบถามภาษาและวันว่าง","/services/local-guide/","/assets/svc-guide.webp"]]}
];
if(accommodation.open) groups.splice(3,0,{id:"stays",title:"โรงแรมและที่พัก",items:[["เลือกที่พัก","ดูห้องพักตามเมือง",accommodation.href,"/assets/muangfeuang-raft-riverview.webp"]]});
