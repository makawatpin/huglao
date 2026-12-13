import { PhoneMenu } from "@/components/Contacts";
import { BOOKING_PROMPT } from "@/data/booking";
import { SITE } from "@/data/site";

export default function BookingActions({ priceHref = "#pricing", dark = false, lineUrl = SITE.lineUrl }: { priceHref?: string; dark?: boolean; lineUrl?: string }) {
  return <div className="my-5" aria-label="ขอราคาและติดต่อ HUGLAO">
    <p className={`mb-3 text-sm leading-7 ${dark ? "text-[#d5ddd7]" : "text-[#59645d]"}`}>เริ่มต้นแจ้งเพียง {BOOKING_PROMPT}</p>
    <div className="flex flex-wrap items-center gap-3">
      <a data-analytics-location={dark?"hero":undefined} href={lineUrl} target="_blank" rel="noopener noreferrer" className="hl-button-primary">ขอราคาผ่าน LINE OA</a>{" "}
      <a href={priceHref} className={`inline-flex min-h-12 items-center justify-center rounded-full border bg-[#dfb54e] !text-[#082719] px-5 font-semibold ${dark ? "border-white/30 text-white" : "border-[#ddd4c1] text-[#0a2d20]"}`}>ดูราคา</a>{" "}
      <PhoneMenu />
    </div>
  </div>;
}
