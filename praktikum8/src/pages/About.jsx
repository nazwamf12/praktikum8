import React from "react";
import foto from "../assets/wawa_foto.jpg";

export default function About() {
  // Data Skill/Interest untuk ditampilkan sebagai tags
  const skills = [
    "Web Development",
    "UI/UX Design",
    "React.js",
    "Tailwind CSS",
    "Sistem Informasi",
    "Figma",
  ];

  return (
    <section className="max-w-6xl mx-auto p-6 mt-24 pb-20">
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* KOLOM KIRI: Foto */}
        <div className="flex justify-center md:justify-end">
          <div className="relative group">
            {/* Elemen Dekorasi (Kotak di belakang foto) */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-pink-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            
            {/* Foto Utama */}
            <img
              src={foto}
              alt="Nazwa Meilany Fauziah"
              className="relative w-72 md:w-80 rounded-2xl shadow-2xl border-4 border-white object-cover transform transition duration-500 group-hover:scale-[1.02]"
            />
          </div>
        </div>

        {/* KOLOM KANAN: Teks Deskripsi */}
        <div className="text-left">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Tentang <span className="text-blue-600">Saya</span>
          </h2>
          
          <h3 className="text-xl font-semibold text-slate-600 mb-4">
            Mahasiswa Sistem Informasi | Universitas Ahmad Dahlan
          </h3>

          <p className="text-slate-500 leading-relaxed mb-6 text-lg">
            Halo! Nama saya <strong>Nazwa Meilany Fauziah</strong>. Saya adalah seorang
            mahasiswa yang memiliki ketertarikan mendalam pada dunia teknologi, khususnya
            dalam membangun tampilan website yang interaktif dan ramah pengguna.
          </p>

          <p className="text-slate-500 leading-relaxed mb-8">
            Saat ini, saya sedang fokus mempelajari <strong>Web Development</strong> dan <strong>UI/UX Design</strong>. 
            Saya senang mengeksplorasi bagaimana sebuah ide dapat diubah menjadi 
            aplikasi nyata yang bermanfaat.
          </p>

          {/* Bagian Skills / Minat */}
          <div>
            <h4 className="font-bold text-slate-800 mb-3">Minat & Keahlian:</h4>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-slate-100 text-slate-600 text-sm font-medium rounded-full hover:bg-blue-100 hover:text-blue-600 transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}