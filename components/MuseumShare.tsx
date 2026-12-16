import TripCalculator from "@/components/TripCalculator";
import Image from "next/image";

export default function MuseumShare(){
 return <section className="mx-auto my-8 max-w-3xl min-w-0 space-y-5 text-[17px] leading-[1.9] text-[#243d34] [overflow-wrap:anywhere]">
<h2 className="font-serif-th text-2xl font-bold leading-snug sm:text-3xl">ไปลาวอาร์ตมิวเซียมกัน 5 คน แต่เข้าชมแค่ 3 คน หารค่ารถยังไงดี</h2>
<p>ลองนึกว่าชวนเพื่อนเที่ยวเวียงจันทน์ห้าคน ตกลงกันแล้วว่าจะไปพระธาตุหลวงกับประตูชัย จู่ ๆ ในกลุ่มก็มีคนส่งรูปโถงสีทองของลาวอาร์ตมิวเซียมมาให้ดู สามคนอยากไปดูงานไม้ อีกสองคนอยากหาที่นั่งพักมากกว่า คำถามที่ตามมาคือ คนที่นั่งรอต้องจ่ายเพิ่มเท่าเพื่อนด้วยไหม</p>
<h3 className="pt-4 text-2xl font-bold leading-snug">แยกค่ารถออกจากบัตรเข้าชมก่อน</h3>
<p>รถตู้เที่ยวในเมืองหนึ่งวันราคา 2,500 บาท ถ้าเพิ่มลาวอาร์ตมิวเซียม เส้นทางนี้ราคา 3,000 บาทต่อคัน ส่วนต่าง 500 บาทเป็นเงินที่ทั้งกลุ่มต้องตกลงกันว่าจะออกคนละเท่าไร ส่วนค่าบัตรเข้าชมให้คิดตามคนที่เข้า</p>
<p>ในเมื่อทุกคนตกลงใช้รถเที่ยวเมืองด้วยกันตั้งแต่แรก ก็เริ่มจากเก็บคนละ 500 บาทได้เลย ห้าคนรวมกันพอดีกับค่ารถเดิม ทีนี้เหลือเฉพาะส่วนต่างให้คุยกัน ถ้าทั้งห้าคนอยากไปด้วยกันและมีที่ให้สองคนนั่งพักที่ถูกใจ หารเพิ่มอีกคนละ 100 บาทก็จำง่ายดี</p>
<p>ถ้าสามคนเป็นฝ่ายขอเปลี่ยนเส้นทางเอง จะรับผิดชอบส่วนเพิ่มกันสามคนก็ได้ หาร 500 ด้วย 3 แล้วมีเศษ ลองให้สองคนโอนเพิ่มคนละ 167 บาท อีกคนโอน 166 บาท เพื่อนที่เก็บเงินจะได้ไม่ต้องตามเก็บเศษทีหลัง</p>
<table className="w-full table-fixed text-left text-[15px] leading-6 sm:text-base"><thead><tr className="bg-[#0a3427] text-white"><th scope="col" className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">ข้อตกลง</th><th scope="col" className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">คนเข้าชมจ่ายค่ารถ</th><th scope="col" className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">คนนั่งรอจ่ายค่ารถ</th></tr></thead><tbody>
<tr className="even:bg-[#f7f3e9]"><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">แชร์ส่วนเพิ่มทั้งกลุ่ม</td><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">คนละ 600 บาท</td><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">คนละ 600 บาท</td></tr>
<tr className="even:bg-[#f7f3e9]"><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">สามคนออกส่วนเพิ่ม</td><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">667, 667 และ 666 บาท</td><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">คนละ 500 บาท</td></tr></tbody></table>
<figure><Image unoptimized src="/images/lao-art-museum/carved-landscape.webp" width={960} height={1280} alt="งานแกะสลักไม้ที่จัดแสดงในพิพิธภัณฑ์" className="block h-auto max-h-[62vh] w-full rounded-2xl object-contain bg-[#f6f3eb]" /><figcaption className="mt-2 text-sm leading-6 text-[#495d53]">ตกลงเวลานัดกลับมาเจอกันให้พอดีกับคนที่อยากดูรายละเอียดงานไม้และคนที่นั่งรอ</figcaption></figure>
<h3 className="pt-4 text-2xl font-bold leading-snug">เรื่องที่น่าคุยก่อนโอนเงินคืออีกสองคนจะรอที่ไหน</h3>
<p>ถ้าคนที่รอหวังว่าจะได้นั่งกินกาแฟ ให้ถามพิพิธภัณฑ์ก่อนว่าร้านที่อยากนั่งอยู่ก่อนหรือหลังจุดตรวจบัตร และเปิดในวันที่ไปไหม ถ้าร้านอยู่ด้านในและทุกคนต้องซื้อบัตรอยู่ดี เพื่อนอาจอยากกลับมาเลือกใหม่ว่าจะเข้าไปเดินด้วยกันหรือเปล่า</p>
<p>อีกทางหนึ่งคือแวะส่งเพื่อนที่ร้านข้างนอกก่อนแล้ววนกลับมารับ แบบนี้ให้ส่งหมุดร้านไปพร้อมกับชื่อพิพิธภัณฑ์ แล้วถามว่าค่ารถยังอยู่ที่ 3,000 บาทหรือไม่ ถ้าต้องจ่ายเพิ่ม ให้เอาราคาใหม่ลบ 2,500 บาท แล้วค่อยหารส่วนต่างตามที่ตกลงกันไว้</p>
<h3 className="pt-4 text-2xl font-bold leading-snug">ถ้าเปลี่ยนใจตอนมาถึง</h3>
<p>สมมติว่าพอมาถึงแล้วมีคนอยากเข้าเพิ่มอีกหนึ่งคน ถ้ากลุ่มตกลงให้เฉพาะคนเข้าชมออกส่วนเพิ่ม ตอนนี้มีสี่คนช่วยกันหาร 500 บาท เหลือคนละ 125 บาท คนที่เข้าจึงจ่ายค่ารถรวมคนละ 625 บาท ส่วนคนที่รอจ่าย 500 บาทเหมือนเดิม วิธีนี้ใช้ได้กับจุดแวะอื่นด้วย ตราบใดที่รู้ว่าราคาเดิมเท่าไร และการเพิ่มจุดแวะทำให้กลุ่มจ่ายเพิ่มจริงกี่บาท</p>
<TripCalculator kind="museum" />
<p><a className="inline-block rounded-xl bg-[#0a3427] px-5 py-3 font-bold text-white" href="/vientiane/">เช็กราคารถตู้เวียงจันทน์ทั้งสองเส้นทาง →</a></p>
</section>
}
