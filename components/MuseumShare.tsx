import Image from "next/image";

export default function MuseumShare(){
 return <section className="mx-auto my-8 max-w-3xl min-w-0 space-y-5 text-[17px] leading-[1.9] text-[#243d34] [overflow-wrap:anywhere]">
<h2 className="font-serif-th text-2xl font-bold leading-snug sm:text-3xl">ไปกัน 5 คน แต่อยากเข้าลาวอาร์ตมิวเซียมแค่ 3 คน หารค่ารถยังไงดี</h2>
<p>ถ้าตกลงกันว่าจะนั่งรถคันเดียวกันตลอดวัน แต่มีแค่สามคนที่อยากเพิ่มพิพิธภัณฑ์ ลองแยกเงินเป็นสองกอง กองแรกคือค่าเที่ยวในเมืองที่ทุกคนใช้ร่วมกัน กองที่สองคือค่าเปลี่ยนเส้นทาง 500 บาท ส่วนค่าเข้าชมให้คนที่เข้าจ่ายเอง</p>
<h3 className="pt-4 text-2xl font-bold leading-snug">ทำไมส่วนต่างถึงเป็น 500 บาท</h3>
<p>รถตู้เที่ยวในเวียงจันทน์หนึ่งวันราคา 2,500 บาทต่อคัน เส้นทางที่รวมลาวอาร์ตมิวเซียมราคา 3,000 บาทต่อคัน ส่วนต่างนี้เป็นค่ารถสำหรับแผนที่เปลี่ยนไป ไม่ว่าจะมีคนเดินเข้าชมกี่คนก็ตามในตัวอย่างนี้</p>
<h3 className="pt-4 text-2xl font-bold leading-snug">สองวิธีที่รวมเงินได้ครบพอดี</h3>
<table className="w-full table-fixed text-left text-[15px] leading-6 sm:text-base"><thead><tr className="bg-[#0a3427] text-white"><th scope="col" className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">วิธีหาร</th><th scope="col" className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">กลุ่มที่เข้าชม 3 คน</th><th scope="col" className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">กลุ่มที่รอ 2 คน</th></tr></thead><tbody>
<tr className="even:bg-[#f7f3e9]"><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">หารเท่ากันทั้งกลุ่ม</td><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">คนละ 600 บาท</td><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">คนละ 600 บาท</td></tr>
<tr className="even:bg-[#f7f3e9]"><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">เฉพาะคนเข้าชมออกส่วนเพิ่ม</td><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">สองคนจ่ายคนละ 667 อีกคนจ่าย 666 บาท</td><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">คนละ 500 บาท</td></tr></tbody></table>
<p>วิธีแรกเหมาะเมื่อทุกคนอยากแวะพักที่นี่ด้วยกัน วิธีที่สองให้ทุกคนลงเงินคนละ 500 บาทก่อน แล้วสามคนที่อยากเข้าชมแบ่งส่วนเพิ่มเป็น 167, 167 และ 166 บาท รวมแล้วได้ 3,000 บาททั้งสองวิธี</p>
<figure><Image unoptimized src="/images/lao-art-museum/carved-landscape.webp" width={960} height={1280} alt="งานไม้แกะสลักในห้องจัดแสดง" className="block h-auto max-h-[62vh] w-full rounded-2xl object-contain bg-[#f6f3eb]" /><figcaption className="mt-2 text-sm leading-6 text-[#495d53]">ถ้ามีคนอยากใช้เวลาดูงานไม้ละเอียด ๆ ให้ตกลงเวลานัดกลับมาพบกันก่อนแยกกลุ่ม</figcaption></figure>
<h3 className="pt-4 text-2xl font-bold leading-snug">อีกสองคนจะรอที่ไหน</h3>
<p>ก่อนจอง ให้เช็กว่ามีจุดพักนอกเขตเก็บค่าเข้าที่ใช้ได้ในวันนั้นหรือไม่ ถ้าคนที่ไม่เข้าชมอยากให้รถพาไปคาเฟ่แล้วกลับมารับ ให้ขอราคาแผนแยกส่งก่อน เพราะการวิ่งเพิ่มอาจทำให้ยอดที่หารกันเปลี่ยนไป</p>
<p><a className="font-semibold text-[#12604a] underline underline-offset-4" href="/articles/lao-art-museum-vientiane/">ดูเวลาเปิด ค่าเข้าชม และพื้นที่พักในพิพิธภัณฑ์ →</a></p>
<h3 className="pt-4 text-2xl font-bold leading-snug">ข้อความที่ส่งให้เพื่อนตัดสินใจได้เลย</h3>
<blockquote className="border-l-4 border-[#bc9538] bg-[#faf5e7] p-4">“ค่ารถเที่ยวเมืองคนละ 500 บาท ถ้าเพิ่มพิพิธภัณฑ์แล้วหารห้าจะเป็นคนละ 600 บาท ถ้าสามคนที่อยากเข้าชมออกส่วนเพิ่มเอง จะตกคนละ 666–667 บาทก่อนซื้อตั๋ว สะดวกแบบไหนกันบ้าง”</blockquote>
<p><a className="inline-block rounded-xl bg-[#0a3427] px-5 py-3 font-bold text-white" href="/vientiane/">เช็กราคารถตู้เวียงจันทน์ทั้งสองเส้นทาง →</a></p>
</section>
}
