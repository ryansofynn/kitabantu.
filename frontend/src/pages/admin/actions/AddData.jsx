import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AddData = () => {
  const [nama, setNama] = useState("");
  const [nip, setNip] = useState("");
  const [bagian, setBagian] = useState("");
  const [email, setEmail] = useState("");
  const [nomor, setNomor] = useState("");
  const [dataKaryawan, setDataKaryawan] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Admin - Tambah Data";
  }, []);

  // GET DATA
  const getData = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:3000/data-karyawan/getData"
      );
      setDataKaryawan(data.data); // simpan data karyawan ke state
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  // Add Data
  const addData = async (e) => {
    e.preventDefault();

    try {
      // 🔎 Cek apakah NIP sudah ada
      const nipExist = dataKaryawan.some((karyawan) => karyawan.nip === nip);
      if (nipExist) {
        toast.error(" NIP sudah terdaftar", { position: "top-center" });
        return; // hentikan fungsi
      }

      // 🚀 Jika belum ada → tambah data
      await axios.post("http://localhost:3000/data-karyawan/addData", {
        nama,
        nip,
        bagian,
        email,
        nomor,
      });

      toast.success("Data berhasil ditambahkan", { position: "top-right" });

      setTimeout(() => {
        navigate("/admin/data-karyawan");
      }, 2000);
    } catch (error) {
      console.log(error);
      toast.error("Data sudah ada", { position: "top-right" });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-50 to-white px-6">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-3xl font-[700] text-green-600 text-center mb-6">
          Tambah Karyawan
        </h2>

        {/* Form */}
        <form className="space-y-5" onSubmit={addData}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nama Lengkap
            </label>
            <input
              type="text"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Masukan nama lengkap karyawan"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              NIP
            </label>
            <input
              type="text"
              value={nip}
              onChange={(e) => setNip(e.target.value)}
              placeholder="Masukan NIP karyawan"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Bagian
            </label>
            <input
              type="text"
              value={bagian}
              onChange={(e) => setBagian(e.target.value)}
              placeholder="Masukan bagian karyawan"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Masukan email karyawan"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              No Telepon
            </label>
            <input
              type="number"
              value={nomor}
              onChange={(e) => setNomor(e.target.value)}
              placeholder="Masukan no telepon karyawan"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          </div>

          {/* Tombol */}
          <div className="flex justify-center items-center gap-5 mt-10">
            <Link to="/admin/data-karyawan" className="w-full">
              <button
                type="button"
                className="w-full bg-slate-600 hover:bg-slate-700 text-white font-semibold py-3 rounded-lg transition"
              >
                Kembali
              </button>
            </Link>
            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition"
            >
              Tambah Data
            </button>
          </div>
        </form>

        {/* ✅ Toast khusus AddData */}
        <ToastContainer autoClose={2000} />
      </div>
    </section>
  );
};

export default AddData;
