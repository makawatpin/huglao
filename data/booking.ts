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
export function contactForPage(path: string, fallback: string) {
  return /^\/(services\/train-ticket(?:\/|$)|articles\/rail-(ticket-steps|seat-classes|train-types|booking-window|luggage)\/?$)/.test(path)
    ? railMessage() : fallback
}
