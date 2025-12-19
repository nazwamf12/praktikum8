import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  // Daftar Menu (Sesuai dengan Route di App.jsx)
  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/hobbies", label: "Hobbies" },
    { path: "/project", label: "Project" },
    { path: "/contact", label: "Contact" },
  ];

  // Fungsi untuk mengecek apakah link tersebut sedang aktif
  const linkClass = (path) => {
    // Jika path-nya sama dengan lokasi url sekarang, beri warna biru & tebal
    const isActive = location.pathname === path;
    return isActive
      ? "text-blue-600 font-bold border-b-2 border-blue-600 pb-1 transition-all"
      : "text-gray-500 hover:text-blue-500 hover:font-medium transition-all";
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo / Nama */}
        <Link to="/" className="text-2xl font-bold text-blue-600 tracking-wide">
          Nazwa MF
        </Link>

        {/* Menu Navigasi */}
        <nav>
          <ul className="flex space-x-6 md:space-x-8 text-sm md:text-base">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.path} className={linkClass(link.path)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;