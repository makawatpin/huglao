export const BOOKING_PROMPT = "วันเดินทาง ประเภทรถ จำนวนผู้โดยสาร และเบอร์โทร";
export const BOOKING_MESSAGE = "ขอราคาบริการ HUGLAO\nวันเดินทาง: \nประเภทรถ: \nจำนวนผู้โดยสาร: \nเบอร์โทร: ";
const lineBase = "https://line.me/R/oaMessage/%40022ulrkh/?";
export const LINE_PLANNING_URL = lineBase + encodeURIComponent("อยากให้ HUGLAO ช่วยวางแผนเที่ยวลาว");
export const LINE_BOOKING_URL = lineBase + encodeURIComponent(BOOKING_MESSAGE);
