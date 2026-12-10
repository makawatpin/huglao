"use client";
import {usePathname} from "next/navigation";
const covers:Record<string,string>={
 "/articles":"/images/vang-vieng-scenery/river-limestone-mountains.webp",
 "/about":"/images/vang-vieng-scenery/rice-fields-limestone-mountains.webp",
 "/services":"/assets/hero-vientiane-road.webp",
 "/car-with-driver":"/assets/huglao-hiace-side-door-open.webp",
 "/van-laos":"/assets/huglao-hiace-front-quarter.webp",
 "/services/train-ticket":"/images/laos-china-train-guide/first-green-carriage.webp",
 "/services/temporary-border-pass":"/assets/xl-parking/border-pass.webp",
 "/services/laos-domestic-flights":"/images/laos-domestic-flights/lao-airlines-luang-prabang.webp",
 "/services/local-guide":"/assets/svc-guide.webp",
 "/services/private-trip-planning":"/assets/muangfeuang-raft-riverview.webp",
 "/tours":"/images/vang-vieng-scenery/rice-fields-limestone-mountains.webp"
};
export default function RouteCover(){
 const src=covers[usePathname().replace(/\/$/,"")];
 return src?<div aria-hidden="true" className="hlScene" style={{backgroundImage:"url("+src+")"}}/>:null;
}
