import Channels from "@/components/Channels";
import { contacts } from "@/components/Contacts";
import type { Metadata } from "next";
import Image from "next/image";

import "./portrait.css";
import { SITE } from "@/data/site";


export const metadata: Metadata = {
  title: "เกี่ยวกับ HUGLAO และช่องทางติดต่อ",
  description:
    "รู้จัก HUGLAO ทีมจัดทริปส่วนตัวในวังเวียง เมืองเฟือง และเวียงจันทน์ ติดต่อจิตรกร กมลเลิศวราและทีมฮักลาวทาง LINE โทรศัพท์ หรืออีเมล",
  alternates: { canonical: "/about/" },
  openGraph: {
    title: "รู้จักทีมฮักลาวและติดต่อวางแผนทริป",
    description: "รู้จักทีม วิธีทำงาน ข้อมูลบริษัท และช่องทางติดต่อ HUGLAO สำหรับวางแผนรถเที่ยวลาวแบบส่วนตัว",
    url: "/about",
    type: "website",
    images: [{ url: "/images/vang-vieng-scenery/rice-fields-limestone-mountains.webp", alt: "วังเวียง" }],
  },
};

const ABOUT_FAQS = [
  {
    question: "HUGLAO ให้บริการอะไร?",
    answer: "ฮักลาวจัดทริปส่วนตัวในวังเวียง เมืองเฟือง และเวียงจันทน์ มีแพ็กเกจพร้อมที่พัก และบริการรถพร้อมคนขับสำหรับคนที่จัดที่พักเอง",
  },
  {
    question: "ต้องส่งข้อมูลอะไรเพื่อขอราคา?",
    answer: "ส่งวันเดินทาง จำนวนคน สัมภาระ จุดรับ ปลายทาง ระยะเวลาที่ใช้รถ และประเภทรถที่สนใจ เพื่อให้ทีมตรวจรถและจัดทำข้อเสนอได้ตรงขึ้น",
  },
  {
    question: "ติดต่อ HUGLAO ทางไหนได้บ้าง?",
    answer: `ช่องทางหลักคือ LINE OA นอกจากนี้ติดต่อได้ทางโทรศัพท์ ${contacts.map(p=>p.name+" "+p.number).join(", ")} และอีเมล ${SITE.email}`,
  },
] as const;

export default function AboutPage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "TravelAgency",
      "@id": `${SITE.website}/#organization`,
      name: SITE.name,
      legalName: SITE.legalName,
      url: SITE.website, employee: {"@type":"Person",name:"จิตรกร กมลเลิศวรา",alternateName:"เทป",jobTitle:"กรรมการผู้จัดการ",image:SITE.website+"/images/director.png"},
      logo: `${SITE.website}/assets/huglao-emblem.png`,
      description: "จัดทริปส่วนตัวในลาวและประสานรถพร้อมคนขับ",
      telephone: SITE.phoneDisplay,
      email: SITE.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE.registeredAddress,
        addressCountry: "TH",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: SITE.phoneDisplay,
        contactType: "customer service",
        availableLanguage: ["Thai", "Lao"],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: ABOUT_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ];

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

            <div className="portraitPage">
        <header className="valley"><div><h1>รู้จักฮักลาว</h1></div></header><article><div className="director"><span><Image src="/images/director.png" alt="เทป" width={1536} height={1024} priority/></span><div><h2>จิตรกร กมลเลิศวรา</h2>เทป · กรรมการผู้จัดการ<br/>{SITE.legalName}</div></div><p>สวัสดีครับ ผมเทป ทีมฮักลาวช่วยจัดทริปส่วนตัวในลาว ตั้งแต่เลือกเส้นทาง รถพร้อมคนขับ ไปจนถึงที่พัก บอกเราได้เลยครับว่าอยากไปไหนและมีเวลากี่วัน</p><Channels/></article><section id="contact"><article><h2>คุยกับทีมฮักลาว</h2>
        <a className="talk" data-analytics-location="about_contacts" href={SITE.lineUrl}>ปรึกษาทริปผ่าน LINE OA ↗</a>
        {contacts.map(c=><a className="person" key={c.id} data-contact={c.id} href={c.href}><b>{c.name}</b><span>{c.number} ↗</span></a>)}
        <a className="person" href={"mailto:"+SITE.email}>อีเมล <span>{SITE.email} ↗</span></a>
        </article></section>
        <article><b>{SITE.legalName}</b><p>{SITE.registeredAddress}<br/>เลขทะเบียนนิติบุคคล {SITE.registrationNumber}</p></article>
      </div>
<section className="bg-white py-[clamp(44px,7vw,92px)]" aria-labelledby="about-faq-title">
        <div className="hl-shell max-w-[900px]">
          
          <h2 id="about-faq-title" className="mt-4 font-serif-th text-[clamp(2rem,4vw,3.2rem)] font-bold text-[#071d13]">คำถามก่อนเดินทาง</h2>
          <div className="mt-7 divide-y divide-[#ddd4c1] border-y border-[#ddd4c1]">
            {ABOUT_FAQS.map((faq) => (
              <details key={faq.question} className="group py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-[#0a2d20]">
                  {faq.question}<span className="text-2xl font-light text-[#86611a] transition group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-[780px] pb-6 pr-8 leading-8 text-[#59645d]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

