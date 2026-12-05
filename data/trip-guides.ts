import {trips,imageFor} from "./tours"
export const guides=[
 {slug:"vang-vieng-or-muang-feuang",title:"วังเวียงหรือเมืองเฟือง เที่ยวไหนดีถ้ามี 2–3 วัน?",excerpt:"เลือกวังเวียงถ้าอยากเล่นน้ำและเดินเที่ยวถ้ำ เลือกเมืองเฟืองถ้าอยากใช้ช่วงเย็นกับเช้าริมน้ำลิก ถ้ามีสามวันและสะดวกย้ายที่พัก ก็แบ่งเที่ยวเมืองละคืนได้",cover:imageFor(trips[3].photo),coverAlt:trips[3].alt,category:"ที่เที่ยว" as const},
 {slug:"laos-private-trip-budget",title:"เที่ยวลาว 2–10 คน ใช้งบเท่าไหร่? เทียบเที่ยวเองกับแพ็กเกจ",excerpt:"ดูงบวังเวียงและเมืองเฟืองจากจำนวนคนจริง แยกราคารถและที่พักที่รวมในแพ็กเกจออกจากค่าอาหาร ค่าเข้า กิจกรรม และค่าข้ามด่านที่ต้องเตรียมเพิ่ม",cover:imageFor(trips[1].photo),coverAlt:trips[1].alt,category:"การเดินทาง" as const}
].map(g=>({...g,author:"ทีม HUGLAO",publishDate:"5 ธันวาคม 2569",tags:["วังเวียง","เมืองเฟือง","ทัวร์ส่วนตัว"]}))
export const guidePath=(i:number)=>"/articles/"+guides[i].slug+"/"
