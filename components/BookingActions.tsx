import { BOOKING_PROMPT } from "@/data/booking";
import { SITE } from "@/data/site";

export default function BookingActions({ priceHref = "#pricing", dark = false }: { priceHref?: string; dark?: boolean }) {
  return <div className="my-5" aria-label="ขอราคาและติดต่อ HUGLAO">
    <p className={`mb-3 text-sm leading-7 ${dark ? "text-[#d5ddd7]" : "text-[#59645d]"}`}>เริ่มต้นแจ้งเพียง {BOOKING_PROMPT}</p>
    <div className="flex flex-wrap items-center gap-3">
      <a href={SITE.lineUrl} target="_blank" rel="noopener noreferrer" className="hl-button-primary">ขอราคาผ่าน LINE OA</a>{" "}
      <a href={priceHref} className={`inline-flex min-h-12 items-center justify-center rounded-full border px-5 font-semibold ${dark ? "border-white/30 text-white" : "border-[#ddd4c1] text-[#0a2d20]"}`}>ดูราคา</a>{" "}
      <a href={SITE.phoneHref} className={`inline-flex min-h-12 items-center px-3 text-sm underline ${dark ? "text-[#d5ddd7]" : "text-[#59645d]"}`}>โทร {SITE.phoneDisplay}</a>
    </div>
  </div>;
}
