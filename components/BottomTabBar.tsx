"use client";

import Link from "next/link";
import {contactForPage} from "@/data/booking";
import { usePathname } from "next/navigation";
import { SITE } from "@/data/site";

const TABS = [
  {
    label: "หน้าแรก",
    href: "/",
    match: (path: string) => path === "/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9.5V21h14V9.5" />
      </svg>
    ),
  },
  {
    label: "จองรถ",
    href: "/car-with-driver",
    match: (path: string) => path.startsWith("/car-with-driver"),
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="9" width="18" height="9" rx="2" />
        <path d="M5 9V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2" />
        <circle cx="7.5" cy="18" r="1.5" />
        <circle cx="16.5" cy="18" r="1.5" />
      </svg>
    ),
  },
  {
    label: "แพ็กเกจ",
    href: "/tours",
    match: (path: string) => path.startsWith("/tours"),
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M6 3h9l3 3v15H6z" />
        <path d="M14 3v4h4M9 11h6M9 15h6" />
      </svg>
    ),
  },
] as const;

const LINE_ICON = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

export default function BottomTabBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="เมนูลัด"
      className="fixed inset-x-0 bottom-0 z-50 flex bg-[#08271b]/95 shadow-[0_-12px_35px_rgba(3,16,9,.18)] backdrop-blur-xl md:hidden"
      style={{
        borderTop: "0.5px solid rgba(227,189,99,.15)",
        paddingBottom: "calc(10px + env(safe-area-inset-bottom))",
      }}
    >
      {[TABS[0],TABS[2],{...TABS[1],label:"บริการ",href:"/services/",match:(p:string)=>/^\/(services|car-with-driver|van-laos)(\/|$)/.test(p)},{label:"คู่มือเที่ยว",href:"/articles/",match:(p:string)=>p.startsWith("/articles"),icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/></svg>}].map((tab) => {
        const active = tab.match(pathname);
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className="flex-1 flex flex-col items-center gap-[3px] pt-2 min-h-[44px] text-xs no-underline"
            style={{ color: active ? "#e3bd63" : "#eef4ed" }}
            aria-current={active ? "page" : undefined}
          >
            <span className="w-5 h-5">{tab.icon}</span>
            {tab.label}
          </Link>
        );
      })}
      <a
        data-analytics-location="bottom_nav" href={contactForPage(pathname,SITE.lineUrl)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex flex-col items-center gap-[3px] pt-2 min-h-[44px] text-xs no-underline"
        style={{ color: "#eef4ed" }}
      >
        <span className="w-5 h-5">{LINE_ICON}</span>
        LINE
      </a>
    </nav>
  );
}
