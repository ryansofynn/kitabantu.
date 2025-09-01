import { FaTools, FaShieldAlt, FaHandshake } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import NavLinkWithLoading from "../../../loadings/NavLinkWithLoading";

const About = () => {
  const services = [
    {
      icon: <FaTools className="size-10 text-primary" />,
      title: "Service Excellent",
      desc: (
        <>
          Hasil pekerjaan, akan anda fahami melalui service e-report yang
          didesign dengan <span className="font-[700]">User Friendly</span>.
        </>
      ),
    },
    {
      icon: <FaShieldAlt className="size-10 text-primary" />,
      title: "Product Quality",
      desc: (
        <>
          Selain harus memiliki{" "}
          <span className="font-[700]">Fungsional Benefit</span> yang sempurna,
          Brand AC yang kami berikan, harus memiliki{" "}
          <span className="font-[700]">Emotional Benefit</span>, dan memiliki
          After sales service yang Excellent.
        </>
      ),
    },
    {
      icon: <FaHandshake className="size-10 text-primary" />,
      title: "Solid Team",
      desc: (
        <>
          Selain <span className="font-[700]">Skill & Knowledge</span> team kami
          selalu diasah melalui training rutin, kami juga memiliki{" "}
          <span className="font-[700]">Budaya Kerja </span>
          untuk memastikan setiap orang yang berada di team kami memiliki{" "}
          <span className="font-[700]">Skill & Attitude</span> yang baik.
        </>
      ),
    },
  ];

  return (
    <section className="pt-32 pb-40 bg-bgPrimary">
      <div className="mx-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center text-dark mb-16">
            <h2 className="text-4xl font-[700] mb-2">Tentang Kami</h2>
            <p className="text-sm">
              "<span className="font-[700]">Kitabantu</span> adalah perusahaan
              yang berdedikasi dalam bidang Sales & Service AC ruangan"
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((item, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-md text-center hover:shadow-lg transition"
              >
                <div className="flex justify-center mb-4">{item.icon}</div>
                <h3 className="text-dark text-lg font-[700] mb-4">
                  {item.title}
                </h3>
                <div className="text-dark text-sm leading-relaxed">
                  {item.desc}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <NavLinkWithLoading to="/about">
              <button className="px-6 py-3 bg-primary rounded-xl text-white flex items-center gap-2 mx-auto">
                Jelajahi Kami
                <FiArrowRight className="size-6" />
              </button>
            </NavLinkWithLoading>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
