import { CITY_PRICES, priceLabel } from "@/data/city-services";
import { TRANSFER_PRICE_ROWS } from "@/data/pricing";

export const TRANSFERS = [
  { key: "vv-station", path: "/vang-vieng/train-station-transfer/", city: "vang-vieng", guide: "vang-vieng-railway-station", title: "รถรับส่งสถานีรถไฟวังเวียง", intro: "ลงรถไฟแล้วเดินทางต่อเข้าโรงแรมในตัวเมืองวังเวียงด้วยรถตู้ส่วนตัวพร้อมคนขับ นัดรับตามเวลาที่ตกลง และตรวจรถก่อนยืนยันการจอง", note: "บริการเที่ยวเดียวระหว่างสถานีรถไฟกับโรงแรมในตัวเมืองวังเวียง หากเพิ่มจุดแวะหรือส่งนอกตัวเมือง ต้องตรวจราคาใหม่" },
  { key: "lp-airport", path: "/luang-prabang/airport-transfer/", city: "luang-prabang", guide: "luang-prabang-airport", title: "รถรับส่งสนามบินหลวงพระบาง", intro: "เดินทางระหว่างสนามบินหลวงพระบางและโรงแรมในตัวเมืองด้วยรถตู้ส่วนตัวพร้อมคนขับ เหมาะกับครอบครัวและกลุ่มเพื่อนที่ต้องการเดินทางด้วยกัน", note: "บริการเที่ยวเดียวระหว่างสนามบินกับโรงแรมในตัวเมืองหลวงพระบาง ทีมจะประสานเที่ยวบิน เวลา และจุดนัดพบหลังเริ่มรับจอง" },
  { key: "lp-station", path: "/luang-prabang/train-station-transfer/", city: "luang-prabang", guide: "luang-prabang-railway-station", title: "รถรับส่งสถานีรถไฟหลวงพระบาง", intro: "นัดรถตู้ส่วนตัวพร้อมคนขับ รับจากสถานีรถไฟหลวงพระบางเข้าโรงแรม หรือส่งจากโรงแรมไปสถานีตามเวลาที่ตกลง ตรวจรถและยอดบริการก่อนยืนยัน", note: "บริการเที่ยวเดียวระหว่างสถานีรถไฟกับโรงแรมในตัวเมืองหลวงพระบาง ยืนยันยอดตามจุดรับ–ส่งก่อนจอง" },
  { key: "thanaleng", path: "/vientiane/thanaleng-transfer/", city: "vientiane", guide: "thanaleng-border", title: "รถรับส่งด่านท่านาแล้ง", intro: "นัดรถส่วนตัวพร้อมคนขับหลังผ่านตรวจคนเข้าเมืองฝั่งลาว เดินทางเข้าตัวเมืองเวียงจันทน์หรือไปสถานีรถไฟลาว–จีน เลือกรถเก๋ง/SUV หรือรถตู้ให้เหมาะกับกลุ่มของคุณ", note: "จุดรับคือด่านท่านาแล้งฝั่งลาวหลังผ่านพิธีการ ไม่ใช่ด่านหนองคายฝั่งไทยหรือสถานีรถไฟท่านาแล้ง" },
] as const;
export type Transfer = typeof TRANSFERS[number];
export function transferRows(transfer: Transfer) {
  if (transfer.city === "vientiane") return TRANSFER_PRICE_ROWS.filter(r => ["thanaleng-city", "thanaleng-laos-china-railway"].includes(r.id)).map(r => ({ name: r.routeName, duration: r.duration, van: r.prices.standardVan.toLocaleString("en-US"), suv: r.prices.sedanSuv.toLocaleString("en-US") }));
  return CITY_PRICES[transfer.city].filter(r => r.id === transfer.key).map(r => ({ name: r.name, duration: r.duration, van: priceLabel(r), suv: null }));
}
