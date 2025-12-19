import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-white">
      
      {/* 1. Background Dekorasi (Blurry Blobs) */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        
        {/* 2. Badge Sapaan */}
        <span className="inline-block py-1 px-3 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold mb-6 border border-blue-100">
          👋 Halo, Selamat Datang!
        </span>

        {/* 3. Judul Utama dengan Gradasi */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6">
          Saya <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-pink-500">Nazwa Meilany</span>
        </h1>

        {/* 4. Deskripsi */}
        <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-2xl mx-auto">
          Mahasiswa <strong>Sistem Informasi</strong> Universitas Ahmad Dahlan. 
          Website ini adalah portofolio personal saya yang dibangun dengan performa 
          dan desain modern.
        </p>

        {/* 5. Tombol Aksi (CTA) */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link
            to="/project"
            className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-full shadow-lg hover:bg-blue-700 hover:shadow-blue-500/30 transition-all transform hover:-translate-y-1"
          >
            Lihat Project 🚀
          </Link>
          <Link
            to="/contact"
            className="px-8 py-3 bg-white text-slate-700 border border-slate-200 font-semibold rounded-full shadow-sm hover:bg-slate-50 hover:border-slate-300 transition-all"
          >
            Hubungi Saya
          </Link>
        </div>

        {/* 6. Tech Stack Info (Pemanis Bawah) */}
        <div className="flex flex-col items-center gap-3">
          <p className="text-sm text-slate-400 uppercase tracking-widest font-semibold">
            Dibuat Menggunakan
          </p>
          <div className="flex gap-4 opacity-80 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Logo React (SVG) */}
            <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-lg border border-slate-100">
               <span className="text-2xl text-blue-400">⚛️</span>
               <span className="font-medium text-slate-600">React</span>
            </div>
            {/* Logo Tailwind (SVG Simple) */}
            <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-lg border border-slate-100">
               <span className="text-2xl text-cyan-400">🎨</span>
               <span className="font-medium text-slate-600">Tailwind</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}