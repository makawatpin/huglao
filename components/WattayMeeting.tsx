import Image from "next/image";

export default function WattayMeeting(){
 return <section className="mx-auto my-8 max-w-3xl min-w-0 space-y-5 text-[17px] leading-[1.9] text-[#243d34] [overflow-wrap:anywhere]">
<h2 className="font-serif-th text-2xl font-bold leading-snug sm:text-3xl">ลงเครื่องที่วัตไต เพื่อนรอในเมือง นัดเจอที่โรงแรมหรือสถานีรถไฟดี</h2>
<p>ถ้าคนหนึ่งลงเครื่องที่วัตไต อีกคนอยู่โรงแรมในเวียงจันทน์ และทั้งคู่จะขึ้นรถไฟลาว–จีนขบวนเดียวกัน การเจอกันที่สถานีช่วยให้ต่างคนต่างออกเดินทางได้ ส่วนการไปด้วยกันจากโรงแรมอาจประหยัดกว่า ลองเทียบค่าเดินทางของทั้งคู่ก่อนเลือก</p>
<h3 className="pt-4 text-2xl font-bold leading-snug">เทียบค่าเดินทางรวมของสองคน</h3>
<p>สมมติว่าใช้รถเก๋งหรือ SUV ได้ทุกช่วง และโรงแรมอยู่ในเขตตัวเมือง ตัวเลขด้านล่างเป็นราคาต่อคันสำหรับการจองแต่ละเที่ยวแยกกัน</p>
<table className="w-full table-fixed text-left text-[15px] leading-6 sm:text-base"><thead><tr className="bg-[#0a3427] text-white"><th scope="col" className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">นัดที่ไหน</th><th scope="col" className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">รถที่ต้องจอง</th><th scope="col" className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">รวมทั้งคู่</th></tr></thead><tbody>
<tr className="even:bg-[#f7f3e9]"><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">โรงแรม</td><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">สนามบินไปโรงแรม 600 แล้วขึ้นรถด้วยกันไปสถานี 800</td><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">1,400 บาท</td></tr>
<tr className="even:bg-[#f7f3e9]"><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">สถานี</td><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">สนามบินไปสถานี 900 และเพื่อนออกจากโรงแรมไปสถานี 800</td><td className="border-b border-[#d6d9cc] px-1.5 py-3 align-top sm:px-3">1,700 บาท</td></tr></tbody></table>
<p>ส่วนต่างคือ 300 บาทต่อกลุ่ม ถ้าเพื่อนมีรถโรงแรมไปส่งที่สถานีโดยไม่ต้องจ่ายเพิ่ม ให้แทนค่า 800 ในแถวที่สองด้วยศูนย์ ยอดนัดที่สถานีจะเหลือ 900 บาท กลายเป็นประหยัดกว่าไปเจอที่โรงแรม 500 บาท</p>
<figure><Image unoptimized src="/images/pickup-guides/vientiane-station-exterior.webp" width={1280} height={960} alt="อาคารสถานีรถไฟลาว–จีน เวียงจันทน์ หลังคาสีส้ม" className="block h-auto max-h-[62vh] w-full rounded-2xl object-contain bg-[#f6f3eb]" /><figcaption className="mt-2 text-sm leading-6 text-[#495d53]">ส่งชื่อสถานีและหมุดเดียวกันให้เพื่อนกับคนขับทั้งสองฝ่าย</figcaption></figure>
<h3 className="pt-4 text-2xl font-bold leading-snug">ถ้าอยากใช้รถคันเดียวแวะรับเพื่อน</h3>
<p>ขอราคารับจากสนามบิน แวะโรงแรม แล้วไปสถานีต่อ พร้อมแจ้งจำนวนกระเป๋าหลังรับเพื่อนและเวลารอที่โรงแรม ถ้าราคารวมต่ำกว่า 1,400 บาทและมีเวลาพอ ก็ประหยัดกว่าทั้งสองแผนในตาราง</p>
<h3 className="pt-4 text-2xl font-bold leading-snug">ถ้าเครื่องลงช้า</h3>
<p>เพื่อนที่อยู่ในเมืองควรมีเวลาตัดสินใจว่าจะออกจากโรงแรมเองเมื่อไร ตกลงกันก่อนว่าเมื่อถึงเวลานั้นแล้วจะโทรยืนยันใครขึ้นรถคันไหน และใครเป็นคนแจ้งเปลี่ยนจุดรับ ถ้ามีการจองรถไว้ ให้เช็กเงื่อนไขเปลี่ยนงานก่อนด้วย</p>
<p><a className="font-semibold text-[#12604a] underline underline-offset-4" href="/articles/wattay-airport/">ดูจุดนัดรับที่สนามบินวัตไต →</a></p>
<p><a className="font-semibold text-[#12604a] underline underline-offset-4" href="/articles/vientiane-railway-station/">ตรวจหมุดสถานีรถไฟลาว–จีนก่อนส่งให้คนขับ →</a></p>
<p><a className="inline-block rounded-xl bg-[#0a3427] px-5 py-3 font-bold text-white" href="/vientiane/">เช็กค่ารถจากสนามบินวัตไตและตัวเมืองไปสถานีลาว–จีน →</a></p>
</section>
}
