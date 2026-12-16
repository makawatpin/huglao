import type { Metadata } from "next";
import { SITE } from "@/data/site";
import type { CitySlug } from "./local-prices";
export * from "./local-prices";
type Photo = { src: string; alt: string };
export type CityService = { slug: CitySlug; name: string; heading: string; title: string; description: string; intro: string; pickups: string[]; routes: string[]; scope: string; photos: Photo[] };
const photo = (city: string, file: string, alt: string) => ({ src: `/images/${city}/${file}.webp`, alt });
export const CITY_SERVICES: Record<CitySlug, CityService> = {
  vientiane: {
    slug: "vientiane", name: "เวียงจันทน์", heading: "เหมารถตู้เวียงจันทน์ พร้อมคนขับ",
    title: "เช่ารถตู้เวียงจันทน์ พร้อมคนขับ ราคาเหมารายวัน รับด่าน–สนามบิน | HUGLAO",
    description: "เช่ารถตู้เวียงจันทน์พร้อมคนขับ รถเก๋งและ SUV ส่วนตัว รับด่านท่านาแล้ง สนามบินวัตไต และสถานีรถไฟลาว–จีน เปรียบเทียบราคาและสอบถามผ่าน LINE",
    intro: "เหมารถเที่ยวเวียงจันทน์พร้อมคนขับ เลือกรถตู้ เก๋ง/SUV หรือมินิบัส/รถบัสให้เหมาะกับกลุ่มของคุณ เช่ารถตู้เวียงจันทน์สำหรับครอบครัวและกลุ่มเพื่อน เลือกแผนเที่ยวและจุดแวะเองได้ ทั้งรับ–ส่งเที่ยวเดียวและเหมารถตู้เที่ยวเวียงจันทน์รายวัน ตรวจรถ ราคา และจุดรับก่อนยืนยัน",
    photos: [{ src: "/assets/huglao-hiace-front-quarter.webp", alt: "รถตู้ Toyota Hiace สีขาวของทีม HUGLAO มุมด้านหน้า" }, { src: "/assets/huglao-hiace-seat-rows.webp", alt: "แถวเบาะผู้โดยสารภายในรถตู้ HUGLAO" }, { src: "/assets/huglao-hiace-luggage-space.webp", alt: "พื้นที่สัมภาระท้ายรถตู้ HUGLAO เมื่อพับเบาะแถวหลังขึ้น" }],
    pickups: ["ด่านท่านาแล้งฝั่งลาว หลังผ่านขั้นตอนตรวจคนเข้าเมือง", "สนามบินวัตไต — แจ้งเที่ยวบินและเวลาถึง", "สถานีรถไฟคำสะหวาด หรือสถานีรถไฟเวียงจันทน์ (ลาว–จีน) — ระบุสถานีและขบวนให้ชัดเจน", "โรงแรมหรือจุดนัดหมายในนครหลวงเวียงจันทน์ที่ตกลงกัน"],
    routes: ["ประตูชัย + พระธาตุหลวง + วัดสีเมือง", "แวะคาเฟ่และริมโขงตามเวลาที่ตกลง", "รับด่านหรือสนามบิน → เที่ยวในเมือง → ส่งโรงแรม"],
    scope: "เส้นทางออกนอกเมือง เช่น วังเวียง น้ำงึม และเมืองเฟือง ให้เลือกรายการในตารางและยืนยันแผนก่อนจอง ราคาจากเวียงจันทน์แยกจากบริการที่เริ่มรับในวังเวียง",
  },
  "vang-vieng": {
    slug: "vang-vieng", name: "วังเวียง", heading: "เหมารถตู้เที่ยววังเวียง พร้อมคนขับ",
    title: "เช่ารถตู้วังเวียง พร้อมคนขับ เหมารายวัน รับสถานีรถไฟ | HUGLAO",
    description: "เช่ารถตู้วังเวียงพร้อมคนขับ รับสถานีรถไฟและโรงแรม เหมารถเที่ยวถ้ำจัง บลูลากูน และคาเฟ่ตามแผน ดูราคาและเช็กรถว่างผ่าน LINE",
    intro: "ลงรถไฟแล้วไปเที่ยวต่อ หรือให้รถรับจากโรงแรมในวังเวียง แวะชมภูเขา เที่ยวถ้ำ และพักคาเฟ่ด้วยรถตู้ส่วนตัวพร้อมคนขับ เลือกจุดแวะให้เหมาะกับครอบครัวหรือกลุ่มเพื่อน พร้อมตรวจเส้นทาง เวลา และราคาก่อนจอง",
    photos: [photo("vang-vieng", "van-exterior", "รถตู้ Toyota Hiace สีขาว มุมด้านหน้าและด้านข้าง"), photo("vang-vieng", "van-passenger-seats", "เบาะผู้โดยสารสีเทาและทางเดินภายในรถตู้"), photo("vang-vieng", "van-front-cabin", "ห้องคนขับและเบาะคู่หน้าของรถตู้สีขาว"), photo("vang-vieng", "van-rear-luggage-space", "ท้ายรถตู้เมื่อเปิดประตู แสดงพื้นที่หลังเบาะแถวสุดท้าย"), photo("vang-vieng", "van-with-driver", "คนขับยืนข้างรถตู้ Toyota Hiace สีขาว")],
    pickups: ["สถานีรถไฟวังเวียง — แจ้งขบวนและเวลาถึงเพื่อนัดจุดพบรถ", "โรงแรมในตัวเมืองวังเวียง — แจ้งชื่อโรงแรมและตำแหน่งก่อนจอง"],
    routes: ["ผาหนามไซ + บลูลากูน 1 หรือ 2", "ถ้ำนางฟ้า + สะพานสีฟ้า + คาเฟ่", "ถ้ำจังและสถานที่ใกล้เมืองตามเวลา", "รับสถานี → เที่ยว → ส่งโรงแรม", "รับโรงแรม → เที่ยว → ส่งสถานี"],
    scope: "บลูลากูน 3–4 ถ้ำน้ำ และเส้นทางนอกขอบเขต ต้องตรวจเส้นทางและราคาก่อนยืนยัน บริการหลายวันให้ขอราคาตามแผน",
  },
  "luang-prabang": {
    slug: "luang-prabang", name: "หลวงพระบาง", heading: "เหมารถตู้เที่ยวหลวงพระบาง พร้อมคนขับ",
    title: "เช่ารถตู้หลวงพระบาง พร้อมคนขับ เหมารายวัน รับสนามบิน–สถานีรถไฟ | HUGLAO",
    description: "เช่ารถตู้หลวงพระบางพร้อมคนขับ รับสนามบิน สถานีรถไฟ และโรงแรม เหมารถเที่ยวเมืองเก่า น้ำตกตาดกวางสี หรือเที่ยวตามแผน สอบถามราคาผ่าน LINE",
    intro: "เริ่มรับจากสนามบิน สถานีรถไฟ หรือโรงแรมในหลวงพระบาง ใช้รถตู้ส่วนตัวพร้อมคนขับ เลือกเที่ยวในเมืองหรือน้ำตกตาดกวางสีตามแผนของคุณ",
    photos: [photo("luang-prabang", "van-exterior", "รถตู้ Toyota Hiace สีเงินจอดริมถนน"), photo("luang-prabang", "van-passenger-seats", "เบาะผู้โดยสารสีส้ม–ครีมและเพดานบุนวมสีครีม"), photo("luang-prabang", "van-front-cabin", "ห้องโดยสารด้านหน้าและเพดานบุนวมของรถตู้สีเงิน")],
    pickups: ["สนามบินหลวงพระบาง — แจ้งเที่ยวบินและเวลาถึง", "สถานีรถไฟหลวงพระบาง — แจ้งขบวนรถไฟและจุดส่งเพื่อยืนยันราคา", "โรงแรมในตัวเมือง — แจ้งชื่อโรงแรมและจุดพบรถก่อนจอง"],
    routes: ["เที่ยวเฉพาะในเมืองตามจุดแวะที่ตกลง", "น้ำตกตาดกวางสี + ฟาร์มควาย/คาเฟ่ตามทาง + เที่ยวในเมืองตามเวลา", "รับสนามบินหรือสถานี → เที่ยว → ส่งโรงแรม", "รับโรงแรม → เที่ยว → ส่งสนามบินหรือสถานี"],
    scope: "น้ำตกตาดกวางสีห่างตัวเมืองประมาณ 30–32 กิโลเมตร ใช้เวลาเดินทางประมาณ 45–60 นาทีต่อเที่ยว ขึ้นกับสภาพการเดินทาง ถ้ำปากอูและเส้นทางอื่นนอกขอบเขต รวมถึงบริการหลายวัน ต้องขอราคาตามแผน ไม่รวมไว้ในราคาเที่ยวน้ำตก",
  },
};
export function cityMetadata(slug: CitySlug): Metadata {
  const c = CITY_SERVICES[slug];
  const sharePhoto = slug === "vang-vieng" ? { src: "/images/vang-vieng-scenery/rice-fields-limestone-mountains.webp", alt: "ทุ่งนาและภูเขาหินปูนวังเวียง — รถส่วนตัวพร้อมคนขับ HUGLAO" } : c.photos[0];
  return { title: { absolute: c.title }, description: c.description, alternates: { canonical: `${SITE.website}/${slug}/` }, openGraph: { title: c.title, description: c.description, url: `${SITE.website}/${slug}/`, type: "website", images: [{ url: sharePhoto.src, alt: sharePhoto.alt }] }, twitter: { card: "summary_large_image", title: c.title, description: c.description, images: [sharePhoto.src] } };
}
