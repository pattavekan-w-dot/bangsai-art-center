"use client";

import { useState } from "react";

const images = [
  {
    src: "/image/A14.jpg",
    title: "แผนกงานช่างเป่าแก้ว",
    desc: "ศิลปะการขึ้นรูปแก้วด้วยความร้อนอย่างประณีต",
  },
  {
    src: "/image/A2.jpg",
    title: "แผนกงานเครื่องปั้นดินเผา",
    desc: "หัตถกรรมจากวัสดุธรรมชาติ สะท้อนภูมิปัญญาไทย",
  },
  {
    src: "/image/A15.jpg",
    title: "แผนกช่างเขียนภาพไทย",
    desc: "ถ่ายทอดเรื่องราวและลวดลายศิลปะไทยดั้งเดิม",
  },
  {
    src: "/image/A4.jpg",
    title: "ประติมากรรมร่วมสมัย",
    desc: "การผสมผสานศิลปะไทยกับแนวคิดสมัยใหม่",
  },
  {
    src: "/image/A17.jpg",
    title: "เครื่องเบญจรงค์",
    desc: "อัตลักษณ์งานศิลป์ชั้นสูงของไทย",
  },
  {
    src: "/image/A18.jpg",
    title: "เครื่องแต่งกายโขน",
    desc: "งานฝีมือชุมชนที่สะท้อนเอกลักษณ์ท้องถิ่น",
  },
  {
    src: "/image/A16.jpg",
    title: "แผนกเครื่องเรือนไม้",
    desc: "หัตถศิลป์จากธรรมชาติ ใช้งานได้จริงและสวยงาม",
  },
  {
    src: "/image/A11.jpg",
    title: "เครื่องประดับพื้นถิ่น",
    desc: "ศิลปะจากวิถีชีวิต ถ่ายทอดความคิดสร้างสรรค์ของชุมชน",
  },
];

export default function GalleryPage() {
  const [active, setActive] = useState<null | {
    src: string;
    title: string;
    desc: string;
  }>(null);

  return (
    <div className="min-h-screen bg-[#F8F9FA] px-6 py-20">
      {/* TITLE */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#21243D] mb-4">
          นิทรรศการ / แกลเลอรี
        </h1>
        <p className="text-gray-600 text-lg">
          รวมผลงานหัตถศิลป์ไทยจากศูนย์ศิลปาชีพบางไทร
        </p>
      </div>

      {/* GRID */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {images.map((img, i) => (
          <div
            key={i}
            onClick={() => setActive(img)}
            className="cursor-pointer bg-white rounded-3xl shadow-md hover:shadow-xl transition overflow-hidden"
          >
            <img
              src={img.src}
              alt={img.title}
              className="w-full h-64 object-cover"
            />
            <div className="p-5">
              <h3 className="font-semibold text-[#21243D]">
                {img.title}
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                {img.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* LIGHTBOX */}
      {active && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-6"
          onClick={() => setActive(null)}
        >
          <div className="max-w-4xl w-full">
            <img
              src={active.src}
              alt={active.title}
              className="w-full max-h-[85vh] object-contain rounded-2xl"
            />
            <div className="text-center mt-4 text-white">
              <h3 className="text-xl font-semibold">
                {active.title}
              </h3>
              <p className="text-gray-300 text-sm">
                {active.desc}
              </p>
              <p className="text-xs text-gray-400 mt-2">
                (คลิกที่พื้นหลังเพื่อปิด)
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}