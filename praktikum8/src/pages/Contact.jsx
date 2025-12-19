import React from "react";

export default function Contact() {
  // 1. Kita buat datanya dulu di sini agar rapi (Konsep Array of Objects)
  const contactList = [
    {
      label: "Email",
      value: "nazwa.school12@gmail.com",
      link: "mailto:nazwa.school12@gmail.com",
      icon: "📧", // Opsional: Pemanis visual
    },
    {
      label: "Instagram",
      value: "@nazlany_",
      link: "https://instagram.com/nazlany_",
      icon: "📸",
    },
    {
      label: "WhatsApp",
      value: "+62 823-8690-4624",
      // Format link WA: https://wa.me/nomor (ganti 0 dengan 62)
      link: "https://wa.me/6282386904624", 
      icon: "💬",
    },
  ];

  return (
    <section className="max-w-4xl mx-auto p-6 mt-24">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Kontak Saya</h2>
        <p className="text-slate-500">
          Silakan hubungi saya melalui media di bawah ini.
        </p>
      </div>

      {/* 2. Grid Layout untuk Kartu Kontak */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* 3. Mapping Data (Looping otomatis berdasarkan isi contactList) */}
        {contactList.map((item, index) => (
          <a
            key={index}
            href={item.link}
            target="_blank" 
            rel="noopener noreferrer"
            className="group block bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg hover:border-pink-300 transition-all duration-300"
          >
            <div className="flex flex-col items-center text-center">
              {/* Icon */}
              <div className="text-4xl mb-4 bg-pink-50 w-16 h-16 flex items-center justify-center rounded-full group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              
              {/* Label */}
              <h3 className="text-lg font-bold text-slate-700 mb-1">
                {item.label}
              </h3>
              
              {/* Value */}
              <p className="text-slate-500 text-sm font-medium group-hover:text-pink-500 transition-colors">
                {item.value}
              </p>
            </div>
          </a>
        ))}
        
      </div>
    </section>
  );
}