import { PiPhoneCallFill } from "react-icons/pi";
import { IoLocationSharp } from "react-icons/io5";
import {
  FaInstagram,
  FaYoutube,
  FaTwitter,
  FaTelegram,
  FaLinkedinIn,
} from "react-icons/fa";
import NavLinkWithLoading from "../loadings/NavLinkWithLoading";

const Footer = () => {
  return (
    <footer className="bg-slate-800 text-slate-400 pt-16">
      <div className="mx-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 w-full gap-16 mb-10">
            {/* Logo */}
            <div className="text-white flex items-center group cursor-pointer space-x-4">
              <img
                src="../favicons-1.png"
                alt="Logo"
                className="w-16 h-16 object-contain filter grayscale hover:grayscale-0 transition duration-300 group-hover:grayscale-0"
              />
              <h1 className="text-2xl font-bold filter grayscale group-hover:grayscale-0 transition duration-300">
                Kitabantu.
              </h1>
            </div>

            {/* Tautan */}
            <div>
              <h3 className="text-slate-200 text-base mb-5">TAUTAN</h3>
              <ul className="block text-sm">
                <NavLinkWithLoading to="/id">
                  <li className="cursor-pointer text-sm whitespace-nowrap text-gray-300 hover:text-blue-500 transition-colors mb-5">
                    Beranda
                  </li>
                </NavLinkWithLoading>
                <NavLinkWithLoading to="/about">
                  <li className="cursor-pointer text-sm whitespace-nowrap text-gray-300 hover:text-blue-500 transition-colors mb-5">
                    Tentang Kami
                  </li>
                </NavLinkWithLoading>
                <NavLinkWithLoading to="/pricing">
                  <li className="cursor-pointer text-sm whitespace-nowrap text-gray-300 hover:text-blue-500 transition-colors mb-5">
                    Promo & Paket
                  </li>
                </NavLinkWithLoading>
                <NavLinkWithLoading to="/contact">
                  <li className="cursor-pointer text-sm whitespace-nowrap text-gray-300 hover:text-blue-500 transition-colors mb-5">
                    Kontak
                  </li>
                </NavLinkWithLoading>
              </ul>
            </div>

            {/* Kontak */}
            <div>
              <h3 className="text-slate-200 text-base mb-5">HUBUNGI KAMI</h3>
              <ul className="space-y-5 block text-sm">
                <li className="flex items-center gap-6">
                  <PiPhoneCallFill className="w-5 h-5 shrink-0" />
                  +62 813-4000-4155
                </li>
                <li className="flex items-center gap-6">
                  <IoLocationSharp className="w-5 h-6 shrink-0" />
                  Perumahan Grand Fernata B/1, Margasari, Karawang Timur, Kab.
                  Karawang.
                </li>
              </ul>
            </div>
          </div>

          {/* Sosial Media */}
          <div className="py-6 border-t border-slate-600">
            <div className="flex justify-center items-center gap-2 mb-3">
              <a
                href="https://www.instagram.com/ryansofynn"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-slate-400 rounded-full hover:bg-slate-700 transition"
              >
                <FaInstagram className="size-4 text-slate-200" />
              </a>
              <a
                href="https://youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-slate-400 rounded-full hover:bg-slate-700 transition"
              >
                <FaYoutube className="size-4 text-slate-200" />
              </a>
              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-slate-400 rounded-full hover:bg-slate-700 transition"
              >
                <FaTwitter className="size-4 text-slate-200" />
              </a>
              <a
                href="https://t.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-slate-400 rounded-full hover:bg-slate-700 transition"
              >
                <FaTelegram className="size-4 text-slate-200" />
              </a>
              <a
                href="https://www.linkedin.com/in/ryansofyan08"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-slate-400 rounded-full hover:bg-slate-700 transition"
              >
                <FaLinkedinIn className="size-4 text-slate-200" />
              </a>
            </div>

            <div className="flex justify-center items-center">
              <p className="text-xs">
                Copyright &copy; 2025 by Kitabantu. All right reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
