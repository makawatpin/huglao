export const guides = [
  ["เวียงจันทน์", "เลือกจุดรับให้ตรงกับวิธีเดินทาง แล้วจัดมื้ออาหารใกล้จุดเที่ยว", [
    ["thanaleng-border","ข้ามด่านท่านาแล้ง"],["/vientiane/thanaleng-transfer","รถรับส่งด่านท่านาแล้ง"],
    ["khamsavath-rail-station","สถานีคำสะหวาดสำหรับรถไฟจากไทย"],["vientiane-railway-station","สถานีเวียงจันทน์สำหรับรถไฟลาว–จีน"],["wattay-airport","สนามบินวัดไต"],
    ["patuxai-vientiane","ประตูชัย"],["pha-that-luang-vientiane","พระธาตุหลวง"],["lao-art-museum-vientiane","พิพิธภัณฑ์ศิลปะลาว"],["pho-zap-vientiane","เฝอแซ่บใกล้ประตูชัย"],["farsai-mookata-vientiane","มื้อเย็นที่ฟ้าใสหมูกระทะ"]
  ]],
  ["วังเวียง เมืองเฟือง และน้ำงึม","ถ้ามีเวลาเพียงสองวัน ลองเลือกว่าจะพักริมน้ำหรือใช้เวลาเที่ยวถ้ำและลากูน",[
    ["muang-feuang-day-or-overnight","เมืองเฟืองควรค้างคืนไหม"],["ban-tha-heua-nam-ngum","น้ำงึมฝั่งบ้านท่าเฮือ"],["blue-lagoon-3-vang-vieng","บลูลากูน 3"],["tham-chang-cave-vang-vieng","ถ้ำจัง"],["bannam-cafe-vang-vieng","บ้านน้ำคาเฟ่"],["the-mini-cafe-vang-vieng","The Mini Cafe"],["vang-vieng-railway-station","สถานีรถไฟวังเวียง"],["/vang-vieng/train-station-transfer","รถรับส่งสถานีวังเวียง"]
  ]],
  ["เดินทางต่อไปหลวงพระบาง","หากต่อรถหลังจบทริป ให้เผื่อเวลาไปสถานีหรือสนามบินก่อนเลือกรอบเดินทาง",[
    ["luang-prabang-railway-station","สถานีรถไฟหลวงพระบาง"],["/luang-prabang/train-station-transfer","รถรับส่งสถานีหลวงพระบาง"],["luang-prabang-airport","สนามบินหลวงพระบาง"],["/luang-prabang/airport-transfer","รถรับส่งสนามบินหลวงพระบาง"],["/services/laos-domestic-flights","เที่ยวบินภายในลาว"]
  ]]
] as const;

export default function TripReading() {
  return <nav aria-label="คู่มือประกอบทริป" className="bg-[#f7f3e9] py-10 text-[#123a2c]">
    <div className="hl-shell">
      <h2 className="font-serif-th text-2xl font-bold">วางแผนก่อนและหลังทริป</h2>
      <p className="my-3">เลือกอ่านตามเมืองได้เลย หากอยากเพิ่มจุดแวะหรือรถรับส่ง แจ้งทีมงานเพื่อเช็กเวลาและค่าใช้จ่ายก่อนจอง</p>
      {guides.map(([city, tip, links]) => <details key={city} className="mt-3 rounded-xl bg-white px-4">
        <summary className="cursor-pointer py-4 font-semibold">{city}</summary>
        <p className="leading-7">{tip}</p>
        <ul className="grid pb-4 sm:grid-cols-2">{links.map(([path,label]) =>
          <li key={path}><a className="block py-3 underline underline-offset-4" href={(path.startsWith("/") ? path : "/articles/"+path)+"/"}>{label}</a></li>)}</ul>
      </details>)}
    </div>
  </nav>;
}
