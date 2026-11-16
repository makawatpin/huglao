export const BOOKING_PROMPT = "วันเดินทาง ประเภทรถ จำนวนผู้โดยสาร และเบอร์โทร";
export const BOOKING_MESSAGE = "ขอราคาบริการ HUGLAO\nวันเดินทาง: \nประเภทรถ: \nจำนวนผู้โดยสาร: \nเบอร์โทร: ";
export const LINE_BOOKING_URL = `https://line.me/R/oaMessage/%40022ulrkh/?${encodeURIComponent(BOOKING_MESSAGE)}`;
