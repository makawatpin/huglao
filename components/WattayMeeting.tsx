import TripCalculator from "@/components/TripCalculator";
import Image from "next/image";

export default function WattayMeeting(){
 return <section className="mx-auto my-8 max-w-3xl min-w-0 space-y-5 text-[17px] leading-[1.9] text-[#243d34] [overflow-wrap:anywhere]">
<h2 className="font-serif-th text-2xl font-bold leading-snug sm:text-3xl">ลงเครื่องที่วัตไต เพื่อนอยู่ในเมือง จะไปขึ้นรถไฟด้วยกัน นัดเจอกันที่ไหนดี</h2>
<p>สมมติว่าคุณบินมาถึงเวียงจันทน์ตอนเช้า ส่วนเพื่อนมาถึงตั้งแต่เมื่อคืนและพักอยู่ในเมือง บ่ายนี้ทั้งคู่จะไปวังเวียงด้วยรถไฟขบวนเดียวกัน เพื่อนชวนให้แวะกินข้าวที่โรงแรมก่อน แต่คุณเปิดดูราคารถแล้วเห็นว่าจากสนามบินไปสถานีได้เลย จึงลังเลว่าควรย้อนเข้าเมืองดีไหม</p>
<p>คำตอบขึ้นอยู่กับว่าเพื่อนจะไปสถานีอย่างไรด้วย ถ้าทั้งคู่ต้องจ่ายค่ารถเอง การแวะเจอกันที่โรงแรมตามตัวอย่างข้างล่างประหยัดรวม 300 บาท แต่ถ้าเพื่อนมีรถโรงแรมไปส่งฟรี การแยกกันไปเจอที่สถานีกลับประหยัดกว่า 500 บาท</p>
<h3 className="pt-4 text-2xl font-bold leading-snug">ลองคิดเงินจากกระเป๋าของทั้งสองคน</h3>
<p>ถ้าไปเจอกันที่โรงแรม คุณจ่ายค่ารถจากสนามบินเข้าเมือง 600 บาท จากนั้นพอเพื่อนเช็กเอาต์เสร็จ ก็ขึ้นรถไปสถานีด้วยกันอีก 800 บาท รวม 1,400 บาท ถ้าตกลงหารเท่ากันจะตกคนละ 700 บาท</p>
<p>ถ้าแยกกันไป คุณนั่งรถจากสนามบินตรงไปสถานี 900 บาท ส่วนเพื่อนออกจากโรงแรมอีก 800 บาท รวมกันเป็น 1,700 บาท ทั้งสองแผนนี้ใช้ราคาเก๋งหรือ SUV ต่อคันต่อเที่ยว โรงแรมอยู่ในเขตตัวเมือง และปลายทางคือสถานีรถไฟลาว–จีน เวียงจันทน์</p>
<table className="w-full table-fixed text-left text-[15px] leading-6 sm:text-base"><thead><tr className="bg-[#0a3427] text-white"><th scope="col" className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">จุดนัดพบ</th><th scope="col" className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">เงินที่ต้องจ่ายรวม</th><th scope="col" className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">ถ้าหารสอง</th></tr></thead><tbody>
<tr className="even:bg-[#f7f3e9]"><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">โรงแรมในเมือง</td><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">600 + 800 = 1,400 บาท</td><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">700 บาท</td></tr>
<tr className="even:bg-[#f7f3e9]"><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">สถานี ต่างคนต่างเรียกรถ</td><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">900 + 800 = 1,700 บาท</td><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">850 บาท</td></tr>
<tr className="even:bg-[#f7f3e9]"><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">สถานี เพื่อนมีรถไปส่งฟรี</td><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">900 + 0 = 900 บาท</td><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">450 บาท</td></tr></tbody></table>
<p>ตัวเลขคอลัมน์สุดท้ายใช้เมื่อทั้งคู่ตกลงแชร์ค่าเดินทางทั้งหมด ถ้าต่างคนต่างจ่ายและโรงแรมไปส่งเพื่อนฟรี คุณยังต้องจ่ายค่ารถสนามบินไปสถานีเต็ม 900 บาท ข้อนี้คุยกันตั้งแต่ก่อนจองจะง่ายที่สุด</p>
<figure><Image unoptimized src="/images/pickup-guides/vientiane-station-exterior.webp" width={1280} height={960} alt="ด้านหน้าอาคารสถานีรถไฟลาว–จีน เวียงจันทน์" className="block h-auto max-h-[62vh] w-full rounded-2xl object-contain bg-[#f6f3eb]" /><figcaption className="mt-2 text-sm leading-6 text-[#495d53]">ส่งชื่อสถานีจากตั๋วและหมุดเดียวกันให้เพื่อนกับคนขับ แล้วนัดจุดที่มองเห็นกันง่าย</figcaption></figure>
<h3 className="pt-4 text-2xl font-bold leading-snug">ถ้าจะให้รถจากสนามบินแวะรับเพื่อนแล้วไปต่อเลย</h3>
<p>เพื่อนที่เก็บกระเป๋าเสร็จและพร้อมรออยู่ที่ล็อบบี้ อาจช่วยให้ใช้รถคันเดียวตลอดทางได้ ลองขอราคาสำหรับแวะรับคนพร้อมกระเป๋าแล้วไปต่อ แจ้งด้วยว่าจะให้รถรอกินข้าวหรือเพียงจอดรับ เพราะเวลาที่คนขับต้องอยู่ด้วยต่างกันมาก</p>
<p>สมมติว่าทีมรถเสนอราคารวม 1,300 บาท และยืนยันว่ารวมเวลารับเพื่อนแล้ว คุณจะจ่ายน้อยกว่าการจองแยกสองเที่ยวผ่านโรงแรม 100 บาท ตัวเลข 1,300 บาทนี้สมมติไว้ให้เห็นวิธีเทียบ ต้องขอราคาจริงตามหมุดและเวลารอของคุณ</p>
<h3 className="pt-4 text-2xl font-bold leading-snug">ตกลงเวลาที่เพื่อนควรออกจากโรงแรมเอง</h3>
<p>ถ้าเครื่องลงช้า ให้เพื่อนถามคนขับไว้ก่อนว่าต้องออกจากโรงแรมอย่างช้าที่สุดกี่โมงเพื่อให้ถึงสถานีตามที่วางแผนไว้ พอถึงเวลานั้น ถ้าคุณยังรอกระเป๋าที่สนามบิน เพื่อนก็รู้แล้วว่าควรโทรหาใครเพื่อแยกเดินทาง และใครจะเป็นคนแจ้งรถที่จองไว้เดิม</p>
<blockquote className="border-l-4 border-[#bc9538] bg-[#faf5e7] p-4">ข้อความที่ส่งให้คนขับได้ “ลงเครื่องเที่ยวบิน … เวลา … มีเพื่อนอีกคนอยู่ที่โรงแรม … เราต้องถึงสถานีรถไฟลาว–จีนภายใน … น. ถ้าเพื่อนรออยู่หน้าโรงแรมพร้อมกระเป๋าแล้ว แวะรับได้ไหม ค่ารถรวมเท่าไร และถ้าเครื่องช้าจะเปลี่ยนเป็นไปสถานีตรงได้ถึงกี่โมงครับ”</blockquote>
<p><a className="font-semibold text-[#12604a] underline underline-offset-4" href="/articles/vientiane-railway-station/">ดูบริเวณสถานีก่อนเลือกจุดนัดพบ →</a></p>
<TripCalculator kind="airport" />
<p><a className="inline-block rounded-xl bg-[#0a3427] px-5 py-3 font-bold text-white" href="/vientiane/">เช็กค่ารถจากสนามบินวัตไตและตัวเมืองไปสถานีลาว–จีน →</a></p>
</section>
}
