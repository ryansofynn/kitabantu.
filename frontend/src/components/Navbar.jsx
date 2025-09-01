import { useState, useEffect } from "react";
import { Link as RouterLink } from "react-router-dom";
import NavLinkWithLoading from "../loadings/NavLinkWithLoading";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // Ambil user dari localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("role");
    localStorage.removeItem("user");
    setUser(null);
    window.location.href = "/";
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white/70 backdrop-blur-md shadow-md" : "bg-bgPrimary"
      }`}
    >
      <div className="flex items-center justify-between py-4 max-w-7xl mx-auto px-4 xl:px-0">
        {/* Logo */}
        <div className="flex justify-start items-center flex-1">
          <NavLinkWithLoading to="/id">
            <button className="cursor-pointer text-2xl font-[700] text-primary">
              Kitabantu.
            </button>
          </NavLinkWithLoading>
        </div>

        {/* Menu Desktop */}
        <ul className="hidden lg:flex gap-10 flex-1 justify-center">
          <NavLinkWithLoading to="/id">
            <li className="cursor-pointer text-sm whitespace-nowrap text-gray-700 hover:text-blue-600 transition-colors">
              Beranda
            </li>
          </NavLinkWithLoading>
          <NavLinkWithLoading to="/about">
            <li className="cursor-pointer text-sm whitespace-nowrap text-gray-700 hover:text-blue-600 transition-colors">
              Tentang Kami
            </li>
          </NavLinkWithLoading>
          <NavLinkWithLoading to="/pricing">
            <li className="cursor-pointer text-sm whitespace-nowrap text-gray-700 hover:text-blue-600 transition-colors">
              Promo & Paket
            </li>
          </NavLinkWithLoading>
          <NavLinkWithLoading to="/contact">
            <li className="cursor-pointer text-sm whitespace-nowrap text-gray-700 hover:text-blue-600 transition-colors">
              Kontak
            </li>
          </NavLinkWithLoading>
        </ul>

        {/* User Section Desktop */}
        <div className="hidden lg:flex items-center gap-5 flex-1 justify-end">
          {user ? (
            <div className="relative group">
              <div className="w-10 h-10 bg-blue-600 text-white flex items-center justify-center rounded-full cursor-pointer">
                {user.name ? user.name.charAt(0).toUpperCase() : "U"}
              </div>
              <div className="absolute right-0 mt-2 w-40 bg-white shadow-md rounded-lg opacity-0 group-hover:opacity-100 transition">
                <div className="p-3 border-b">
                  <p className="text-sm font-semibold">{user.name}</p>
                  <p className="text-xs text-gray-500">{user.email}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <RouterLink
              to="/login"
              className="px-4 py-2 rounded-full bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition"
            >
              Login
            </RouterLink>
          )}
        </div>

        {/* Hamburger Button (Mobile) */}
        <button
          className="lg:hidden flex flex-col gap-1 w-6 h-6 mr-4"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span
            className={`block h-[2px] w-6 bg-gray-800 transition ${
              isOpen ? "rotate-45 translate-y-[6px]" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-6 bg-gray-800 transition ${
              isOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-6 bg-gray-800 transition ${
              isOpen ? "-rotate-45 -translate-y-[6px]" : ""
            }`}
          />
        </button>
      </div>

      {/* ✅ Mobile Menu muncul di bawah navbar */}
      {isOpen && (
        <div className="lg:hidden bg-white shadow-md border-t">
          <ul className="flex flex-col p-4 gap-3">
            <NavLinkWithLoading to="/id">
              <li className="w-full text-left py-2 px-2 text-gray-700 hover:text-blue-600 transition-colors">
                Beranda
              </li>
            </NavLinkWithLoading>
            <NavLinkWithLoading to="/about">
              <li className="w-full text-left py-2 px-2 text-gray-700 hover:text-blue-600 transition-colors">
                Tentang Kami
              </li>
            </NavLinkWithLoading>
            <NavLinkWithLoading to="/pricing">
              <li className="w-full text-left py-2 px-2 text-gray-700 hover:text-blue-600 transition-colors">
                Promo & Paket
              </li>
            </NavLinkWithLoading>
            <NavLinkWithLoading to="/contact">
              <li className="w-full text-left py-2 px-2 text-gray-700 hover:text-blue-600 transition-colors">
                Kontak
              </li>
            </NavLinkWithLoading>

            {user ? (
              <li>
                <button
                  onClick={handleLogout}
                  className="block w-full py-2 px-2 rounded bg-red-600 text-bgPrimary text-center hover:bg-red-800 transition"
                >
                  Logout
                </button>
              </li>
            ) : (
              <li>
                <RouterLink
                  to="/login"
                  className="block w-full py-2 px-2 rounded bg-blue-600 text-white text-center hover:bg-blue-700 transition"
                >
                  Login
                </RouterLink>
              </li>
            )}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
