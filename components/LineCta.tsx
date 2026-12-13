import { SITE } from "@/data/site";

type LineCtaProps = {
  lineUrl?: string;
  title?: string;
  description?: string;
};

export default function LineCta({
  lineUrl = SITE.lineUrl,
  title = "มีแผนเดินทางแล้วหรือยัง?",
  description = "แจ้งเพียงวันเดินทาง ประเภทรถ จำนวนผู้โดยสาร และเบอร์โทร ทีม HUGLAO จะช่วยตรวจรถและราคาให้",
}: LineCtaProps) {
  return (
    <section className="hl-grid-pattern bg-[#0a2d20] px-5 py-[clamp(52px,9vw,110px)] text-white">
      <div className="mx-auto grid max-w-[1120px] items-center gap-10 lg:grid-cols-[1fr_auto]">
        <div>
          <span className="hl-kicker !text-[#efd276]">เริ่มวางแผนกับ HUGLAO</span>
          <h2 className="mt-5 font-serif-th text-[clamp(2.1rem,5vw,4rem)] font-bold leading-tight">{title}</h2>
          <p className="mt-5 max-w-[700px] text-lg leading-8 text-[#c8d3cc]">{description}</p>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#aebcb3]">
            <span>เลือกเมืองเริ่มเดินทาง</span><span>•</span><span>ตรวจรถก่อนยืนยัน</span><span>•</span><span>เลือกแผนเอง</span>
          </div>
        </div>
        <a href={lineUrl} target="_blank" rel="noopener noreferrer" className="hl-button-primary min-h-14 px-8 lg:min-w-[220px]">ขอราคาผ่าน LINE OA</a>
      </div>
    </section>
  );
}
