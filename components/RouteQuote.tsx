import TripCalculator from "@/components/TripCalculator";
import Image from "next/image";

export default function RouteQuote(){
 return <section className="mx-auto my-8 max-w-3xl min-w-0 space-y-5 text-[17px] leading-[1.9] text-[#243d34] [overflow-wrap:anywhere]">
<h2 className="font-serif-th text-2xl font-bold leading-snug sm:text-3xl">ไปวังเวียงเหมือนกัน ราคา 4,500 บาทเท่ากัน ทำไมได้รถคนละแบบ</h2>
<p>ถ้าคนหนึ่งในกลุ่มบอกว่า “รถตู้ไปวังเวียงสี่พันห้า” แล้วเพื่อนอีกคนตอบว่า “ราคานี้เขาพาเที่ยวได้ทั้งวันเลยนะ” ลองเปิดตารางราคาแล้วไล่นิ้วจากยอดเงินกลับไปทางซ้าย ทั้งคู่อาจอ่านตัวเลขถูก แต่กำลังดูคนละแถว</p>
<h3 className="pt-4 text-2xl font-bold leading-snug">ลองดูว่าเกิดอะไรขึ้นหลังเอากระเป๋าลงจากรถ</h3>
<p>สมมติว่ารับจากโรงแรมในเวียงจันทน์ตอนเช้า ถึงวังเวียงแล้วทุกคนเอากระเป๋าเข้าไปฝากที่พัก จากตรงนี้ ถ้าอยากเดินไปหาร้านกินข้าวแถวโรงแรมและใช้เวลาที่เหลือตามสบาย งานของรถก็จบตอนส่งถึงที่พัก ค่ารถตู้เที่ยวเดียวตามตารางคือ 4,500 บาท</p>
<p>แต่ถ้าตั้งใจให้รถรอระหว่างเช็กอิน แล้วพาออกไปเที่ยวต่อ คำถามจะเปลี่ยนเป็น “รถคันไหนจะอยู่กับเราถึงกี่โมง” ยอด 4,500 บาทในแถวเหมาหนึ่งวันเป็นราคาของเก๋งหรือ SUV ถ้าอยากได้รถตู้พร้อมใช้งานแบบหนึ่งวัน ให้ดูยอด 5,000 บาท แล้วส่งแผนไปยืนยันว่าครอบคลุมจุดที่อยากแวะครบไหม</p>
<figure><Image unoptimized src="/images/vang-vieng-scenery/rice-fields-limestone-mountains.webp" width={1280} height={960} alt="ทุ่งนาและภูเขาหินปูนวังเวียงในแสงเย็น" className="block h-auto max-h-[62vh] w-full rounded-2xl object-contain bg-[#f6f3eb]" /><figcaption className="mt-2 text-sm leading-6 text-[#495d53]">ถ้าอยากรอถ่ายรูปจนแสงเย็น ให้บอกเวลาที่อยากออกจากจุดถ่ายรูปและที่พักที่จะกลับไปด้วย</figcaption></figure>
<table className="w-full table-fixed text-left text-[15px] leading-6 sm:text-base"><thead><tr className="bg-[#0a3427] text-white"><th scope="col" className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">บริการ</th><th scope="col" className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">เก๋งหรือ SUV</th><th scope="col" className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">รถตู้</th></tr></thead><tbody>
<tr className="even:bg-[#f7f3e9]"><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">ส่งเที่ยวเดียว</td><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">4,300 บาท</td><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">4,500 บาท</td></tr>
<tr className="even:bg-[#f7f3e9]"><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">เหมาเส้นทาง 1 วัน</td><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">4,500 บาท</td><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">5,000 บาท</td></tr></tbody></table>
<p>ค่าทางด่วนรวมอยู่ในราคาตามตารางแล้ว ถ้าไปห้าคนและใช้รถตู้คันเดียวกันได้ ส่วนต่าง 500 บาทระหว่างรถตู้สองแบบเท่ากับคนละ 100 บาท ค่าบัตรเข้าชมและกิจกรรมของแต่ละคนยังต้องเผื่อไว้ต่างหาก</p>
<h3 className="pt-4 text-2xl font-bold leading-snug">ถ้าเพิ่มแค่ร้านข้าวเย็น จะคุ้มกับการให้รถรอไหม</h3>
<p>ลองขอราคาจากที่พักไปร้านอาหารแล้วกลับที่พักทั้งสองขาก่อน สมมติว่ามีรถไปกลับให้ในราคา 400 บาท เมื่อบวกกับรถตู้ส่งเที่ยวเดียว 4,500 บาท วันนั้นจะจ่ายค่ารถรวม 4,900 บาท ห่างจากราคาเหมาหนึ่งวันเพียง 100 บาท</p>
<p>แต่ถ้ามื้อเย็นเลิกช้า ให้ดูเวลาส่งกลับด้วย หน้าเส้นทางระบุช่วงบริการโดยทั่วไปประมาณ 08.00–18.00 น. และค่าเกินเวลา 200 บาทต่อชั่วโมง สมมติว่าทีมรถยืนยันเวลาจบงานหกโมงเย็นและตกลงต่ออีกหนึ่งชั่วโมง ยอดรถตู้เหมาวันจะเป็น 5,200 บาท คราวนี้สองทางเลือกต่างกัน 300 บาทแล้ว</p>
<p>ราคาไปกลับร้านอาหาร 400 บาทเป็นตัวเลขสมมติ ลองแทนด้วยยอดที่โรงแรมหรือคนขับเสนอจริง ตรวจด้วยว่ารวมรอระหว่างมื้อหรือมีรถมารับกลับตามเวลานัด และมีที่นั่งพอสำหรับทุกคนหรือเปล่า</p>
<figure><Image unoptimized src="/assets/huglao-hiace-side-door-open.webp" width={1600} height={1200} alt="รถตู้สีขาวเปิดประตูด้านข้าง" className="block h-auto max-h-[62vh] w-full rounded-2xl object-contain bg-[#f6f3eb]" /><figcaption className="mt-2 text-sm leading-6 text-[#495d53]">ก่อนตกลง ให้ขอชื่อประเภทรถพร้อมจำนวนผู้โดยสารและกระเป๋าที่รับได้ในคันเดียว</figcaption></figure>
<h3 className="pt-4 text-2xl font-bold leading-snug">ถ้าเพื่อนบอกว่า “วันเดียว” แต่หมายถึงไปเช้าเย็นกลับ</h3>
<p>คนจัดรถอาจเข้าใจว่ามาส่งที่โรงแรมวังเวียงตอนเย็น ในขณะที่เพื่อนกำลังนึกถึงการกลับไปนอนเวียงจันทน์ วิธีที่ช่วยให้เห็นภาพตรงกันคือเขียนว่าคืนนั้นนอนที่ไหน แล้วระบุชื่อโรงแรมที่จะลงจากรถเป็นจุดสุดท้าย</p>
<blockquote className="border-l-4 border-[#bc9538] bg-[#faf5e7] p-4">“ไปกัน 5 คน รับโรงแรม … ในเวียงจันทน์ 08.00 น. คืนนี้นอนวังเวียง ขอเทียบรถตู้ที่ส่งถึงโรงแรมแล้วจบงาน กับรถที่พาไปเที่ยวต่อและส่งกลับโรงแรมวังเวียง 19.00 น. รบกวนระบุจุดแวะที่รวมไว้ กับยอดสุทธิหลังบวกค่าเกินเวลาด้วยครับ”</blockquote>
<p>ถ้าต้องเดินทางกลับเวียงจันทน์จริง ให้เปลี่ยนจุดส่งในข้อความนั้นและขอเวลาออกจากวังเวียงที่เหมาะสมก่อน อย่าเพิ่งนำราคาตัวอย่างสำหรับมื้อเย็นในวังเวียงไปตั้งงบขากลับข้ามเมือง</p>
<TripCalculator kind="route" />
</section>
}
