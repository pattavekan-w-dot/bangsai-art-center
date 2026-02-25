"use client";

import React from "react";
import Link from "next/link";

export default function HistoryPage() {

  return (
    <div className="min-h-screen bg-[#F8F9FA] font-sans">

      {/* --- TOP NAV BUTTONS --- */}
    
      {/* --- HERO SECTION --- */}
      <section className="relative h-[70vh] w-full flex items-center justify-center">
        <img
          src="/image/S1.jpg"
          alt="Bang Sai Arts and Crafts Centre"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 text-center text-white px-6 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
          </h1>
          <p className="text-lg md:text-xl text-gray-200">
          </p>
        </div>
      </section>

      {/* --- INTRO --- */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="bg-white rounded-3xl shadow-lg p-10 md:p-14">
          <h2 className="text-3xl font-bold text-[#21243D] mb-6">
            ความเป็นมา
          </h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            Bang Sai Arts and Crafts Centre หรือที่เรียกเป็นภาษาไทยว่า
            <span className="font-semibold text-[#21243D]">
              {" "}ศูนย์ศิลปาชีพบางไทร
            </span>{" "}
            เป็นศูนย์เรียนรู้และฝึกอบรมด้านศิลปหัตถกรรมไทย
            ตั้งอยู่ในตำบลช้างใหญ่ อำเภอบางไทร จังหวัดพระนครศรีอยุธยา
            บนฝั่งแม่น้ำเจ้าพระยา
          </p>

          <p className="text-gray-600 leading-relaxed text-lg mt-6">
            ศูนย์แห่งนี้เป็นหนึ่งในโครงการศิลปาชีพภายใต้พระราชดำริ
            ที่มีวัตถุประสงค์เพื่อฟื้นฟูและส่งเสริมงานหัตถกรรมไทย
            ควบคู่กับการสร้างอาชีพและรายได้ให้แก่เกษตรกรและประชาชนในชุมชน
            ทั่วประเทศอย่างยั่งยืน
          </p>
        </div>
      </section>

      {/* --- ORIGIN SECTION --- */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-[#21243D] mb-14">
          ✨ จุดเริ่มต้นและที่มา
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-white rounded-2xl p-8 shadow-md">
            <h3 className="text-xl font-bold mb-4 text-[#21243D]">
              พระราชดำริแห่งการอนุรักษ์
            </h3>
            <p className="text-gray-600 leading-relaxed">
              โครงการศูนย์ศิลปาชีพบางไทรเริ่มต้นจากพระราชดำริของ
              สมเด็จพระนางเจ้าสิริกิติ์ พระบรมราชินีนาถ
              ที่ทรงเล็งเห็นคุณค่าในภูมิปัญญาท้องถิ่นและฝีมือช่างไทย
              เพื่อยกระดับคุณภาพชีวิตของเกษตรกรและประชาชนในชนบท
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-md">
            <h3 className="text-xl font-bold mb-4 text-[#21243D]">
              การจัดตั้งอย่างเป็นทางการ
            </h3>
            <p className="text-gray-600 leading-relaxed">
              เมื่อวันที่ 21 กรกฎาคม พ.ศ. 2519
              โครงการศิลปาชีพได้รับการจัดตั้งภายใต้การสนับสนุนของ
              มูลนิธิส่งเสริมศิลปาชีพ (SUPPORT)
              โดยศูนย์ศิลปาชีพบางไทรถือเป็นหนึ่งในศูนย์หลักยุคแรกเริ่ม
            </p>
          </div>
        </div>
      </section>

      {/* --- MISSION --- */}
      <section className="bg-[#21243D] py-24 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-10">
            🔨 ภารกิจและบทบาทสำคัญ
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-white/10 rounded-2xl p-8">
              <h3 className="font-bold text-xl mb-4 text-yellow-400">
                ฝึกอบรม
              </h3>
              <p className="text-gray-200">
                ถ่ายทอดทักษะงานหัตถกรรม เช่น ทอผ้า ปั้นดินเผา
                แกะสลักไม้ งานจักสาน และเครื่องเงิน
              </p>
            </div>

            <div className="bg-white/10 rounded-2xl p-8">
              <h3 className="font-bold text-xl mb-4 text-yellow-400">
                สร้างรายได้
              </h3>
              <p className="text-gray-200">
                จัดแสดงและจำหน่ายผลิตภัณฑ์หัตถศิลป์
                เพื่อยกระดับมาตรฐานและเพิ่มมูลค่าทางเศรษฐกิจ
              </p>
            </div>

            <div className="bg-white/10 rounded-2xl p-8">
              <h3 className="font-bold text-xl mb-4 text-yellow-400">
                แหล่งเรียนรู้
              </h3>
              <p className="text-gray-200">
                เปิดให้ประชาชน นักเรียน นักศึกษา
                และนักท่องเที่ยวเข้าศึกษากระบวนการทำงานจริง
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- LANDMARKS --- */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-[#21243D] mb-16">
          🏛️ สิ่งที่น่าสนใจภายในศูนย์
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {[
            {
              title: "ศาลาพระมิ่งขวัญ",
              desc: "อาคารสถาปัตยกรรมไทยประยุกต์ 4 ชั้น ใช้จัดแสดงผลงานและกิจกรรมทางวัฒนธรรม",
            },
            {
              title: "หมู่บ้านศิลปาชีพ",
              desc: "จำลองบ้านไทยจากภูมิภาคต่าง ๆ แสดงวิถีชีวิตและภูมิปัญญาพื้นบ้าน",
            },
            {
              title: "ฟาร์มปลาและสวนนก",
              desc: "พื้นที่เรียนรู้ด้านธรรมชาติ ควบคู่กับการพักผ่อนและท่องเที่ยวเชิงวัฒนธรรม",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition"
            >
              <h3 className="text-xl font-bold mb-4 text-[#21243D]">
                {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* --- BACK BUTTON --- */}
      <div className="text-center pb-20">
      </div>

    </div>
  );
}