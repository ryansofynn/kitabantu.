import { Link } from "react-scroll";
import NavLinkWithLoading from "../../../loadings/NavLinkWithLoading";

import bg from "../../../assets/hero-background.png";

const Hero = () => {
  return (
    <section
      id="id"
      className="relative min-h-screen w-full flex justify-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${bg})`,
      }}
    >
      {/* Overlay transparan gelap */}
      <div className="absolute inset-0 bg-black/20 z-0"></div>

      {/* Gradasi bawah, hanya dari tombol ke bawah */}
      <div className="absolute bottom-0 left-0 right-0 h-20  bg-gradient-to-t from-[#f1f5f9] via-[#f1f5f9]/10 to-transparent z-0"></div>

      <div className="relative z-10 pt-72 max-w-3xl mx-auto px-5 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-[700] leading-10 text-dark">
          <span className="text-primary">Jasa Service AC Panggilan</span>
          <span className="block mt-3 text-primary">100% Bergaransi</span>
        </h1>
        <p className="mt-8 mb-10 text-base sm:text-lg md:text-xl text-dark">
          Jika anda <span className="text-dark font-[700]">Mencari Jasa</span>{" "}
          cuci AC, jasa perbaikan AC & bongkar pasang AC? Anda di tempat yang
          tepat, <span className="text-dark font-[700]">Layanan Terbaik</span>{" "}
          dengan teknisi internal,{" "}
          <span className="text-dark font-[700]">
            Berpengalaman & Bergaransi
          </span>
        </p>

        <div className="flex flex-wrap justify-center items-center gap-5">
          <NavLinkWithLoading to="/pricing">
            <button className="cursor-pointer text-base bg-primary py-3 px-6 rounded-full text-bgPrimary hover:shadow-lg hover:bg-blue-700 transition duration-300 ease-in-out">
              Selengkapnya
            </button>
          </NavLinkWithLoading>
          <NavLinkWithLoading to="/contact">
            <button className="cursor-pointer text-base bg-white py-3 px-8 rounded-full text-dark hover:shadow-lg hover:bg-slate-300 transition duration-300 ease-in-out">
              Kontak Kami
            </button>
          </NavLinkWithLoading>
        </div>
      </div>
    </section>
  );
};

export default Hero;
