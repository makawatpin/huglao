export type CitySlug = "vientiane" | "vang-vieng" | "luang-prabang";
export type LocalCity = Exclude<CitySlug, "vientiane">;
export type CityPrice = { id: string; category: "transfer" | "charter"; name: string; min: number; max?: number; hours?: number; duration: string; note?: string };
export const LOCAL_VAN_TERMS = {
  vehicle: "รถตู้ 13 ที่นั่ง รองรับลูกค้า 8–10 คนพร้อมสัมภาระ",
  luggage: "ต้องตรวจจำนวนและขนาดกระเป๋าก่อนยืนยัน พื้นที่สัมภาระขึ้นอยู่กับรถคันจริงและจำนวนผู้โดยสาร",
  fullDay: "08.00–18.00 น.", halfDayHours: 5, overtime: 200,
  includes: "รถ คนขับ น้ำมัน และค่าอาหารคนขับ",
  excludes: "ค่าเข้าสถานที่ กิจกรรม อาหารและที่พักของลูกค้า",
  unit: "บาทต่อคัน", vehicleType: "standardVan",
} as const;
// Owner-confirmed local prices; Vientiane remains in data/pricing.ts.
export const CITY_PRICES: Record<LocalCity, CityPrice[]> = {
  "vang-vieng": [
    { id: "vv-station", category: "transfer", name: "สถานีรถไฟ ↔ โรงแรมในตัวเมือง", min: 800, duration: "เที่ยวเดียว" },
    { id: "vv-half", category: "charter", name: "เหมาครึ่งวัน", min: 1800, hours: LOCAL_VAN_TERMS.halfDayHours, duration: `ไม่เกิน ${LOCAL_VAN_TERMS.halfDayHours} ชั่วโมง`, note: "ตกลงเวลารับ–ส่งก่อนจอง" },
    { id: "vv-day", category: "charter", name: "เหมาเต็มวัน", min: 2500, hours: 10, duration: LOCAL_VAN_TERMS.fullDay, note: "รวมรับ–ส่งสถานีรถไฟภายในวันและเวลาบริการ ไม่คิดซ้ำ" },
  ],
  "luang-prabang": [
    { id: "lp-airport", category: "transfer", name: "สนามบิน ↔ โรงแรมในตัวเมือง", min: 800, duration: "เที่ยวเดียว" },
    { id: "lp-station", category: "transfer", name: "สถานีรถไฟ ↔ โรงแรมในตัวเมือง", min: 1000, max: 1200, duration: "เที่ยวเดียว", note: "ยืนยันยอดตามจุดรับ–ส่งก่อนจอง" },
    { id: "lp-city", category: "charter", name: "เหมาเที่ยวเฉพาะภายในเมือง เต็มวัน", min: 2000, hours: 10, duration: LOCAL_VAN_TERMS.fullDay },
    { id: "lp-kuang-si", category: "charter", name: "เหมารถเต็มวัน เส้นทางในเมืองและตาดกวางสี", min: 2500, hours: 10, duration: LOCAL_VAN_TERMS.fullDay },
  ],
};
export const priceLabel = (row: CityPrice) => `${row.min.toLocaleString("en-US")}${row.max ? `–${row.max.toLocaleString("en-US")}` : ""}`;
