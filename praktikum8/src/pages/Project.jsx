import React, { useState } from "react";
import ProjectCard from "../components/ProjectCard";

export default function Project() {
  // 1. STATE: Untuk menyimpan slug project yang dipilih
  const [selectedSlug, setSelectedSlug] = useState(null);

  // 2. DATA: Disimpan langsung di sini (karena tidak boleh buat file baru)
  const projects = [
    {
      slug: "company-profile",
      title: "Website Company Profile",
      desc: "Website responsif untuk profil perusahaan, menampilkan layanan dan kontak bisnis.",
      tech: ["React", "Tailwind", "Vite"],
      image: "https://placehold.co/600x400/2563eb/white?text=Company+Profile",
      content: "Proyek ini bertujuan untuk membangun identitas digital perusahaan. Fitur mencakup halaman Home, About Us, Services, dan Contact yang terintegrasi dengan email otomatis.",
    },
    {
      slug: "manajemen-data",
      title: "Aplikasi Data Mahasiswa",
      desc: "Sistem informasi sederhana untuk Create, Read, Update, dan Delete (CRUD) data mahasiswa.",
      tech: ["Laravel", "MySQL", "Bootstrap"],
      image: "https://placehold.co/600x400/db2777/white?text=Data+Mahasiswa",
      content: "Aplikasi ini memudahkan administrasi kampus dalam mengelola database mahasiswa. Dibuat dengan backend Laravel yang kuat dan database MySQL.",
    },
    {
      slug: "ui-mobile-app",
      title: "Prototype UI Mobile App",
      desc: "Desain antarmuka aplikasi mobile yang modern dan user-friendly menggunakan Figma.",
      tech: ["Figma", "UI/UX", "Prototyping"],
      image: "https://placehold.co/600x400/16a34a/white?text=UI+Design",
      content: "Studi kasus UX untuk aplikasi E-commerce. Fokus pada kemudahan navigasi pengguna (User Journey) dan tampilan visual yang menarik.",
    },
    {
      slug: "website-pribadi",
      title: "Website Pribadi",
      desc: "Website portofolio personal yang dibangun menggunakan React dan styling modern.",
      tech: ["React", "CSS", "Vite"],
      image: "https://placehold.co/600x400/ea580c/white?text=My+Portfolio",
      content: "Website ini adalah tempat saya memamerkan karya. Dibangun dengan React component-based architecture agar mudah dikembangkan.",
    },
    {
      slug: "aplikasi-survey",
      title: "Aplikasi Survey",
      desc: "Aplikasi web sederhana untuk pengumpulan data surveyor secara cepat dan real-time.",
      tech: ["JavaScript", "Firebase", "HTML"],
      image: "https://placehold.co/600x400/9333ea/white?text=App+Survey",
      content: "Menggantikan formulir kertas dengan formulir digital. Data disimpan secara real-time di Firebase Database.",
    },
  ];

  // 3. LOGIC: Mencari data project berdasarkan slug yang dipilih
  const selectedProjectData = projects.find((p) => p.slug === selectedSlug);

  // ---------------------------------------------------------
  // TAMPILAN 1: JIKA ADA PROJECT YANG DIPILIH (DETAIL VIEW)
  // ---------------------------------------------------------
  if (selectedProjectData) {
    return (
      <section className="max-w-4xl mx-auto p-6 mt-24 mb-20">
        {/* Tombol Kembali */}
        <button
          onClick={() => setSelectedSlug(null)} // Set state jadi null untuk kembali
          className="mb-6 px-4 py-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all font-medium flex items-center gap-2"
        >
          &larr; Kembali ke Daftar Project
        </button>

        {/* Gambar Detail */}
        <img
          src={selectedProjectData.image}
          alt={selectedProjectData.title}
          className="w-full h-64 md:h-96 object-cover rounded-2xl shadow-xl mb-8"
        />

        {/* Judul & Tech */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
            {selectedProjectData.title}
          </h1>
          <div className="flex gap-2 flex-wrap">
            {selectedProjectData.tech.map((t, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-blue-100 text-blue-600 text-sm font-semibold rounded-full"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Deskripsi Lengkap */}
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <p className="text-lg text-slate-700 leading-relaxed mb-4">
            {selectedProjectData.desc}
          </p>
          <hr className="my-4 border-slate-100" />
          <h3 className="font-bold text-slate-800 mb-2">Detail Pengerjaan:</h3>
          <p className="text-slate-600 leading-relaxed">
            {selectedProjectData.content}
          </p>
        </div>
      </section>
    );
  }

  // ---------------------------------------------------------
  // TAMPILAN 2: JIKA TIDAK ADA YANG DIPILIH (LIST VIEW)
  // ---------------------------------------------------------
  return (
    <section className="max-w-7xl mx-auto p-6 mt-24 pb-20">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-slate-800 mb-4">
          Project & Portofolio
        </h2>
        <p className="text-slate-500 max-w-2xl mx-auto">
          Berikut adalah kumpulan proyek yang telah saya kerjakan. Klik salah satu
          untuk melihat detailnya.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((item) => (
          <ProjectCard
            key={item.slug}
            slug={item.slug}
            title={item.title}
            desc={item.desc}
            tech={item.tech}
            image={item.image}
            onClick={setSelectedSlug} // Oper fungsi state ke Card
          />
        ))}
      </div>
    </section>
  );
}