import Image from "next/image";
import Link from "next/link";
import {cities,groups,rentalOverview} from "@/data/directory";
export function Tiles({items}:{items:typeof cities}){
 return <div className="hlTiles">{items.map(([name,detail,url,image])=><Link key={url} href={url}><Image src={image} alt="" width={540} height={360}/><strong>{name}</strong><span>{detail}</span></Link>)}</div>
}
export default function HomeServiceCards(){
 return <div className="hl-shell directory"><section id="start-city"><h2 id="journeys">เที่ยวตามเมือง</h2><Tiles items={cities}/><Link className="hlJump" href="/travel-with-us/">ดูเส้นทางระหว่างเมือง →</Link></section>
 <section id="pricing"><h2 id="travel-services">บริการเดินทาง</h2><Tiles items={[rentalOverview,["รถรับส่ง","สนามบิน สถานีรถไฟ และด่าน","/services/#transfers","/images/pickup-guides/vientiane-station-exterior.webp"],...groups.find(g=>g.id==="tickets")!.items]}/><Link className="hlJump" href="/services/">ดูบริการทั้งหมด →</Link></section></div>
}

