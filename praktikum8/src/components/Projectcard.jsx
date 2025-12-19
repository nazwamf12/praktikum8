import React from "react";

// Terima prop 'onClick' bukan Link
export default function ProjectCard({ slug, image, title, desc, tech, onClick }) {
  return (
    <div
      onClick={() => onClick(slug)} // Panggil fungsi saat diklik
      className="cursor-pointer group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-slate-100 flex flex-col h-full"
    >
      {/* Bagian Gambar */}
      <div className="overflow-hidden h-52 relative">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition duration-300"></div>
      </div>

      {/* Bagian Konten */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition">
          {title}
        </h3>

        <p className="text-slate-500 text-sm mb-4 line-clamp-3 leading-relaxed flex-grow">
          {desc}
        </p>

        {/* Tags Teknologi */}
        <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-slate-100">
          {tech.map((t, index) => (
            <span
              key={index}
              className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full font-semibold"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}