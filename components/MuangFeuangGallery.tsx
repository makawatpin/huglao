import Image from "next/image";

const photos = [
  { file: "riverside-terrace", width: 960, height: 1280, caption: "หมอกคลุมยอดเขาเมื่อมองจากระเบียงริมน้ำเมืองเฟือง" },
  { file: "limestone-fields", width: 1043, height: 798, caption: "ทุ่งนาสีเขียวทอดไปถึงเชิงเขาหินปูนในเมืองเฟือง" },
  { file: "rice-fields", width: 960, height: 720, caption: "คันนาและกระท่อมกลางทุ่ง มีแนวภูเขาซ้อนอยู่ไกลออกไป" },
];

export default function MuangFeuangGallery() {
  return <section className="my-8">
    <h2 className="city-heading">เมืองเฟืองจากริมน้ำถึงทุ่งนา</h2>
    <div className="mt-5 grid items-start gap-5 sm:grid-cols-2">
      {photos.map(({file, width, height, caption}, index) => (
        <figure key={file} className={index === 0 ? "sm:row-span-2" : undefined}>
          <Image src={`/images/muang-feuang/${file}.webp`} alt={caption} width={width} height={height} sizes="(max-width: 640px) 92vw, 520px" className="h-auto w-full rounded-xl"/>
          <figcaption className="mt-2 text-sm leading-6 text-[#59645d]">{caption}</figcaption>
        </figure>
      ))}
    </div>
  </section>;
}
