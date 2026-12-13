import {trips, duration, type Trip} from "./tours";
export const BOOKING_PROMPT = "วันเดินทาง ประเภทรถ จำนวนผู้โดยสาร และเบอร์โทร";
export const BOOKING_MESSAGE = "ขอราคาบริการ HUGLAO\nวันเดินทาง: \nประเภทรถ: \nจำนวนผู้โดยสาร: \nเบอร์โทร: ";
export const lineBase = "https://line.me/R/oaMessage/%40022ulrkh/?";
export const LINE_PLANNING_URL = lineBase + encodeURIComponent("อยากให้ HUGLAO ช่วยวางแผนเที่ยวลาว");
export const LINE_BOOKING_URL = lineBase + encodeURIComponent(BOOKING_MESSAGE);

export function railMessage(route = "") {
  return lineBase + encodeURIComponent([
    "สอบถามตั๋วรถไฟ " + route,
    ...(route.includes("→") ? [] : ["ต้นทางและปลายทาง ..."]),
    "วันเดินทาง ...", "จำนวนผู้โดยสาร ...", "ชั้นที่ต้องการ ...",
    ...(/\d{2}:\d{2}/.test(route) ? [] : ["ช่วงเวลาที่สะดวก ..."])
  ].join("\n"))
}
export function tourContact(t: Trip, guests?: number, ride?: string) {
  const message = [
    "ขอราคาแพ็กเกจ " + t.name + " " + duration(t),
    "วันเดินทาง: ", "ประเภทรถ: " + (ride ?? ""),
    "จำนวนผู้เดินทาง: " + (guests ? guests + " คน" : ""),
    "เบอร์โทร: ",
  ];
  return lineBase + encodeURIComponent(message.join("\n"));
}

export function contactForPage(path: string, fallback: string) {
  const trip = trips.find(t => path.replace(/\/$/, "") === "/tours/" + t.slug);
  if (trip) return tourContact(trip);
  return /^\/(services\/train-ticket(?:\/|$)|articles\/rail-(ticket-steps|seat-classes|train-types|booking-window|luggage)\/?$)/.test(path)
    ? railMessage() : fallback
}

const borderPath = "/vientiane/thanaleng-transfer/"
const serviceTopics: Record<string, string> = {
  "/vientiane/": "รถพร้อมคนขับเที่ยวเวียงจันทน์",
  "/vang-vieng/": "รถพร้อมคนขับเที่ยววังเวียง",
  "/luang-prabang/": "รถพร้อมคนขับเที่ยวหลวงพระบาง",
  [borderPath]: "รถรับส่งท่านาแล้ง",
  "/vang-vieng/train-station-transfer/": "รถรับส่งสถานีรถไฟวังเวียง",
  "/luang-prabang/train-station-transfer/": "รถรับส่งสถานีรถไฟหลวงพระบาง",
  "/luang-prabang/airport-transfer/": "รถรับส่งสนามบินหลวงพระบาง",
  "/services/temporary-border-pass/": "บริการบัตรผ่านแดนชั่วคราว",
  "/services/laos-domestic-flights/": "ตั๋วเครื่องบินภายในลาว",
  "/services/xl-parking/": "จอดรถที่ XL Parking",
  "/car-with-driver/minibus-bus/": "รถมินิบัสและรถบัสสำหรับคณะเดินทาง",
  "/car-with-driver/": "เหมารถพร้อมคนขับในลาว",
  "/van-laos/": "เช่ารถตู้ในลาวพร้อมคนขับ",
}

// Set only for an isolated release. Re-export without the flag after 14 days.
const pilotOnly = process.env.HUGLAO_THANALENG_ONLY === "1"
export function serviceLine(path: string, topic = serviceTopics[path], vehicle = "") {
  if (!topic || (pilotOnly && path !== borderPath)) return LINE_BOOKING_URL
  const fields = path.endsWith("-transfer/")
    ? ["เวลานัดรับ", "จุดรับ", "จุดส่ง", "จำนวนผู้โดยสาร", "จำนวนกระเป๋า", "ประเภทรถที่ต้องการ"]
    : path.startsWith("/services/")
      ? ["จำนวนผู้เดินทาง", "รายละเอียดที่ต้องการสอบถาม"]
      : ["จำนวนวัน", "จำนวนผู้โดยสาร", "จุดรับ", "จุดส่ง", "สถานที่ที่ต้องการเที่ยว"]
  return lineBase + encodeURIComponent([
    "สอบถาม" + topic + "จากเว็บ HUGLAO", "", "วันเดินทาง: ",
    ...fields.map(field => field + ": "), ...(vehicle ? ["ประเภทรถ: " + vehicle] : []),
  ].join("\n"))
}
