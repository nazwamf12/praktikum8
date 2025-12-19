import React from "react";

export default function Hobbies() {
  // Data Hobi
  const hobbies = [
    {
      title: "Membaca Buku",
      desc: "Gemar membaca novel fiksi, sci-fi, dan buku pengembangan diri untuk memperluas wawasan.",
      icon: "📚",
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Bermain Gitar",
      desc: "Menikmati waktu luang dengan bermain musik akustik dan mengeksplorasi nada baru.",
      icon: "🎸",
      color: "bg-orange-100 text-orange-600",
    },
    {
      title: "Menari (Modern & Hip-hop)",
      desc: "Mengekspresikan diri melalui gerak tari modern dan koreografi hip-hop yang energik.",
      icon: "💃",
      color: "bg-pink-100 text-pink-600",
    },
    {
      title: "Menonton Film",
      desc: "Pecinta film bergenre thriller dan dokumenter yang memicu adrenalin dan berpikir kritis.",
      icon: "🎬",
      color: "bg-purple-100 text-purple-600",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto p-6 mt-24 pb-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Hobi & Minat</h2>
        <p className="text-slate-500">
          Hal-hal yang saya lakukan untuk menjaga keseimbangan hidup dan kreativitas.
        </p>
      </div>

      {/* Grid Layout: 1 kolom di HP, 2 kolom di Tablet/Laptop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {hobbies.map((item, index) => (
          <div
            key={index}
            className="group bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-start gap-4"
          >
            {/* Bagian Icon dengan Background Warna-warni */}
            <div
              className={`w-14 h-14 flex items-center justify-center rounded-xl text-2xl flex-shrink-0 ${item.color} group-hover:scale-110 transition-transform duration-300`}
            >
              {item.icon}
            </div>

            {/* Bagian Teks */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-1 group-hover:text-pink-500 transition-colors">
                {item.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}