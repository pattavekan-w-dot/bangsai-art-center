'use client';

import Link from 'next/link';

interface Story {
  id: number;
  image: string;
  category: string;
  date: string;
  title: string;
  description: string;
}

const stories: Story[] = [
  {
    id: 1,
    image: '/image/S1.jpg',
    category: 'ศูนย์ศิลปาชีพ',
    date: '27 ม.ค. 2569',
    title: 'ยลโฉมศูนย์ศิลปาชีพบางไทร ประตูสู่ภูมิปัญญาไทย',
    description: 'ป้ายทางเข้าอย่างเป็นทางการของศูนย์ศิลปาชีพบางไทร รายล้อมด้วยสวนสีเขียว สะท้อนความร่มรื่นและความเป็นระเบียบตั้งแต่ก้าวแรก',
  },
  {
    id: 2,
    image: '/image/S3.jpg',
    category: 'สถาปัตยกรรมไทย',
    date: '27 ม.ค. 2569',
    title: 'สถาปัตยกรรมไทยงดงาม ท่ามกลางธรรมชาติ',
    description: 'อาคารทรงไทยโบราณริมสระน้ำ บรรยากาศสงบ ร่มรื่น เหมาะแก่การพักผ่อนและซึมซับศิลปวัฒนธรรมไทย',
  },
  {
    id: 3,
    image: '/image/S4.jpg',
    category: 'อาคารจัดแสดง',
    date: '27 ม.ค. 2569',
    title: 'อาคารจัดแสดงศิลปาชีพอันทรงคุณค่า',
    description: 'อาคารหลักของศูนย์ฯ โดดเด่นด้วยสถาปัตยกรรมไทยประยุกต์ เป็นศูนย์รวมการจัดแสดงผลงานศิลปาชีพจากช่างฝีมือไทย',
  },
  {
    id: 4,
    image: '/image/S5.jpg',
    category: 'หอศิลป์',
    date: '27 ม.ค. 2569',
    title: 'หอศิลป์ ถ่ายทอดเรื่องราวผ่านงานศิลปะ',
    description: 'ทางเดินจัดแสดงภาพวาดและงานศิลป์ สะท้อนวิถีชีวิต วัฒนธรรม และความงดงามของสังคมไทยในแต่ละยุคสมัย',
  },
  {
    id: 5,
    image: '/image/S6.jpg',
    category: 'ผลิตภัณฑ์ศิลปาชีพ',
    date: '27 ม.ค. 2569',
    title: 'ผลิตภัณฑ์ศิลปาชีพ ฝีมือคนไทย',
    description: 'พื้นที่จัดแสดงและจำหน่ายงานหัตถศิลป์ เครื่องจักสาน และของที่ระลึก ที่สะท้อนความประณีตของภูมิปัญญาท้องถิ่น',
  },
  {
    id: 6,
    image: '/image/S7.jpg',
    category: 'ประติมากรรมไทย',
    date: '27 ม.ค. 2569',
    title: 'ประติมากรรมไทย อ่อนช้อยและทรงพลัง',
    description: 'งานประติมากรรมฝีมือช่างไทย แสดงรายละเอียดอันประณีต ถ่ายทอดความเชื่อและศิลปะไทยได้อย่างงดงาม',
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative h-[92vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <img
          src="/image/S2.jpg"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B2B4A]/60 via-[#0B2B4A]/40 to-[#0B2B4A]/80" />

        <div className="relative z-10 text-center px-6 flex flex-col items-center">
          <div className="flex items-center gap-4 text-[10px] tracking-[0.4em] uppercase text-[#C9A84C] mb-8">
            <span className="w-8 h-px bg-[#C9A84C] opacity-70" />
            Thailand Cultural Heritage
            <span className="w-8 h-px bg-[#C9A84C] opacity-70" />
          </div>

          <h1
            className="text-[clamp(48px,8vw,96px)] font-bold leading-[0.95] text-white mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Arts &amp; <br />
            <em
              className="not-italic"
              style={{
                background: 'linear-gradient(135deg, #C9A84C 0%, #F0D080 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Crafts
            </em>
            <br />
            Center
          </h1>

          <p className="text-[13px] tracking-[0.12em] text-white/50 mb-5">
            ศูนย์ศิลปาชีพบางไทร
          </p>

          <p className="text-[15px] text-white/65 max-w-[480px] leading-[1.8] mb-10">
            แหล่งเรียนรู้และอนุรักษ์งานศิลปหัตถกรรมไทย ส่งเสริมอาชีพช่างฝีมือ และสืบสานภูมิปัญญาท้องถิ่น
          </p>

          <div className="flex gap-8 justify-center mb-10">
            {[
              { icon: '📅', text: '27 ม.ค. 2569' },
              { icon: '📍', text: 'พระนครศรีอยุธยา' },
            ].map(({ icon, text }, i) => (
              <div key={i} className="flex items-center gap-2 text-[13px] text-white/55">
                <span>{icon}</span>
                <span className="tracking-[0.05em]">{text}</span>
              </div>
            ))}
          </div>

          <a
            href="#stories"
            className="inline-block bg-[#C9A84C] text-[#0B2B4A] text-[11px]
                       tracking-[0.25em] uppercase font-bold px-12 py-4
                       no-underline transition-all duration-250
                       hover:bg-[#F0D080] hover:-translate-y-0.5
                       shadow-[0_8px_28px_rgba(201,168,76,0.35)]"
          >
            ดูเรื่องราว
          </a>
        </div>
      </section>

      {/* ── STATS BAND ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-[#C9A84C]/15 bg-white">
        {[
          { num: '200+', label: 'ช่างฝีมือในโครงการ' },
          { num: '40+',  label: 'ปีแห่งการสืบสาน' },
          { num: '50+',  label: 'งานหัตถศิลป์ที่จัดแสดง' },
        ].map(({ num, label }, i) => (
          <div key={i} className={`text-center py-12 px-6 ${i < 2 ? 'md:border-r border-[#C9A84C]/15' : ''}`}>
            <div
              className="text-[52px] font-bold leading-none mb-2"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                background: 'linear-gradient(135deg, #C9A84C, #F0D080)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {num}
            </div>
            <div className="text-[11px] tracking-[0.22em] uppercase text-[#1A1A2E]/40">{label}</div>
          </div>
        ))}
      </div>

      {/* ── SECTION HEADER ── */}
      <div className="text-center pt-20 pb-12 px-6" id="stories">
        <div className="inline-flex items-center gap-4 text-[10px] tracking-[0.4em] uppercase text-[#C9A84C] mb-4">
          <span className="w-7 h-px bg-[#C9A84C] opacity-50" />
          Our Stories
          <span className="w-7 h-px bg-[#C9A84C] opacity-50" />
        </div>
        <h2
          className="text-[clamp(30px,4vw,52px)] font-bold text-[#0B2B4A] leading-[1.1] mb-3"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          บันทึกจากศูนย์ศิลปาชีพ
        </h2>
        <p className="text-[14px] text-[#1A1A2E]/45 max-w-md mx-auto leading-[1.8]">
          ทุกมุมมองคือเรื่องราวของภูมิปัญญาไทยที่มีชีวิต
        </p>
        <div className="w-10 h-px bg-[#C9A84C] mx-auto mt-5 opacity-60" />
      </div>

      {/* ── STORIES GRID ── */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {stories.map((story) => (
            <div
              key={story.id}
              className="group bg-white overflow-hidden
                         shadow-[0_2px_16px_rgba(0,0,0,0.06)]
                         hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)]
                         hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-56 overflow-hidden bg-[#E8E4DC]">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-[#0B2B4A] text-[#C9A84C]
                                 text-[9px] tracking-[0.2em] uppercase px-3 py-1.5">
                  {story.category}
                </span>
              </div>
              <div className="p-7">
                <div className="flex items-center gap-2 text-[11px] text-[#1A1A2E]/35 mb-3">
                  <span className="w-4 h-px bg-[#C9A84C]" />
                  {story.date}
                </div>
                <h3
                  className="text-[18px] font-bold text-[#0B2B4A] leading-[1.35] mb-3"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {story.title}
                </h3>
                <p className="text-[13px] text-[#1A1A2E]/50 leading-[1.7]">{story.description}</p>
                <span className="inline-flex items-center gap-2 mt-4
                                 text-[10px] tracking-[0.2em] uppercase text-[#C9A84C]
                                 group-hover:gap-3 transition-all duration-250">
                  อ่านต่อ →
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FLOAT BUTTON ── */}
      <Link href="/Contact">
        <button className="fixed bottom-7 right-7 z-[100]
                           w-12 h-12 border border-[#C9A84C]
                           bg-white text-[#C9A84C] text-lg
                           flex items-center justify-center
                           shadow-[0_4px_20px_rgba(0,0,0,0.1)]
                           hover:bg-[#C9A84C] hover:text-white hover:scale-110
                           transition-all duration-200 cursor-pointer">
          💬
        </button>
      </Link>
    </>
  );
}