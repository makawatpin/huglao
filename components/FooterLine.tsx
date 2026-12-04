"use client";
import { usePathname } from "next/navigation";
import { contactForPage } from "@/data/booking";

export default function FooterLine({fallback,className}:{fallback:string,className:string}) {
  const href = contactForPage(usePathname(), fallback);
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>LINE OA: HUGLAO</a>;
}
