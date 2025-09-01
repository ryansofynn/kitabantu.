import { PiPhoneCallFill } from "react-icons/pi";
import { MdEmail } from "react-icons/md";
import { IoLocationSharp } from "react-icons/io5";

const Contact = () => {
  return (
    <section id="contact" className="pt-32 pb-10 bg-slate-50">
      <div className="mx-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center text-dark mb-12">
            <h2 className="text-4xl font-bold mb-2">Kontak Kami</h2>
            <p className="text-sm mb-12">
              Ada pertanyaan atau komentar? Cukup tulis pesan kepada kami!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full">
            <div className="bg-blue-800 text-bgPrimary rounded-xl shadow-md p-5 hover:shadow-xl transition flex flex-col pt-10 pb-24">
              <h3 className="text-xl font-[700] mb-10">Informasi Kontak</h3>
              <p className="text-sm text-bgPrimary mb-10 mr-5">
                Jika Anda mempunyai pertanyaan atau kekhawatiran, Anda dapat
                menghubungi kami dengan mengisi formulir kontak, menelepon kami,
                datang kekantor kami, menemukan kami dijejaring sosial lain,
                atau Anda dapat mengirim email pribadi kepada kami di :
              </p>
              <ul className="space-y-10 block text-sm">
                <li className="flex items-center gap-6">
                  <PiPhoneCallFill className="size-7" />
                  +62 813-4000-4155
                </li>
                <li className="flex items-center gap-6">
                  <MdEmail className="size-7" />
                  ryansofynn@gmail.com
                </li>
                <li className="flex items-center gap-6">
                  <IoLocationSharp className="size-8" />
                  Perumahan Grand Fernata B/1, Margasari, Karawang Timur, Kab.
                  Karawang.
                </li>
              </ul>
            </div>

            <form>
              <div className="w-full mb-8">
                <label
                  htmlFor="name"
                  className="text-base font-[700] text-dark"
                >
                  NAMA
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full bg-slate-200 text-dark p-3 rounded-md focus:outline-none focus:ring-dark focus:ring-1 focus:border-dark"
                />
              </div>
              <div className="w-full mb-8">
                <label
                  htmlFor="email"
                  className="text-base font-[700] text-dark"
                >
                  EMAIL
                </label>
                <input
                  type="text"
                  id="email"
                  className="w-full bg-slate-200 text-dark p-3 rounded-md focus:outline-none focus:ring-dark focus:ring-1 focus:border-dark"
                />
              </div>
              <div className="w-full mb-8">
                <label
                  htmlFor="message"
                  className="text-base font-[700] text-dark"
                >
                  PESAN
                </label>
                <textarea
                  type="text"
                  id="message"
                  className="w-full bg-slate-200 text-dark p-3 rounded-md focus:outline-none focus:ring-dark focus:ring-1 focus:border-dark h-40"
                ></textarea>
              </div>
              <div className="w-full">
                <button className="w-full text-base py-3 px-8 rounded-full bg-gray-800 hover:bg-gray-900 text-white font-[700]">
                  KIRIM
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
