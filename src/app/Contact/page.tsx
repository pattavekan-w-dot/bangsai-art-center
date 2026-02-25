export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">

      {/* TITLE */}
      <h1 className="text-4xl font-extrabold text-center text-[#21243D] mb-16">
        ติดต่อเรา
      </h1>

      {/* GRID */}
      <div className="grid lg:grid-cols-2 gap-12 items-start">

        {/* ===== MAP ===== */}
        <div className="rounded-3xl overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps?q=ศูนย์ศิลปาชีพบางไทร&output=embed"
            width="100%"
            height="420"
            loading="lazy"
            className="border-0"
          ></iframe>
        </div>

        {/* ===== CONTACT INFO ===== */}
        <div className="bg-white rounded-3xl shadow-lg p-10">
          <h2 className="text-2xl font-bold mb-6 text-[#21243D]">
            ช่องทางการติดต่อ
          </h2>

          <ul className="space-y-5 text-gray-700 text-lg">
            <li className="flex gap-4">
              <span>📍</span>
              <span>
                ศูนย์ศิลปาชีพบางไทร<br />
                ต.ช้างใหญ่ อ.บางไทร<br />
                จ.พระนครศรีอยุธยา
              </span>
            </li>

            <li className="flex gap-4">
              <span>📞</span>
              <span>โทร: 088-910-9045</span>
            </li>

            <li className="flex gap-4">
              <span>✉️</span>
              <span>อีเมล: bangsaicrafts@gmail.com</span>
            </li>

            <li className="flex gap-4">
              <span>⏰</span>
              <span>
                เปิดทุกวัน 08.00 – 17.00 น.<br />
                วันนักขัตฤกษ์ เปิดตามประกาศ
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* ===== IMAGE PREVIEW (OPTIONAL แต่ดูโปร) ===== */}
      <div className="grid md:grid-cols-2 gap-6 mt-16">
        <img
          src="/image/A13.jpg"
          alt="กิจกรรมภายในศูนย์"
          className="rounded-2xl shadow-md object-cover"
        />
        <img
          src="/image/A9.jpg"
          alt="บรรยากาศกิจกรรม"
          className="rounded-2xl shadow-md object-cover"
        />
      </div>

    </div>
  );
}