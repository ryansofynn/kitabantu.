import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const EditData = () => {
  const [nama, setNama] = useState("");
  const [nip, setNip] = useState("");
  const [bagian, setBagian] = useState("");
  const [email, setEmail] = useState("");
  const [nomor, setNomor] = useState("");

  const navigate = useNavigate();
  const { id } = useParams();

  // Ambil data berdasarkan ID
  const getDataById = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3000/data-karyawan/getData/${id}`
      );
      console.log("Get Data by ID:", response.data);

      const data = response.data.data;
      setNama(data.nama);
      setNip(data.nip);
      setBagian(data.bagian);
      setEmail(data.email);
      setNomor(data.nomor);
    } catch (error) {
      console.log(error);
      toast.error("Gagal mengambil data", { position: "top-right" });
    }
  };

  // Update data
  const updateData = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:3000/data-karyawan/editData/${id}`, {
        nama,
        nip,
        bagian,
        email,
        nomor,
      });

      toast.success("Data berhasil diperbarui", { position: "top-right" });

      setTimeout(() => {
        navigate("/admin/data-karyawan");
      }, 2000);
    } catch (error) {
      console.log(error);
      toast.error("Gagal memperbarui data", { position: "top-right" });
    }
  };

  useEffect(() => {
    getDataById();
  }, [id]);

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white shadow-md p-6 rounded-xl">
      <h2 className="text-3xl font-[700] text-blue-600 text-center mb-6">
        Edit Data Karyawan
      </h2>
      <form className="space-y-5" onSubmit={updateData}>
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
        <div className="flex justify-center items-center gap-5 mt-10">
          <Link to="/admin/data-karyawan" className="w-full">
            <button
              type="button"
              className="w-full bg-slate-600 hover:bg-slate-700 text-white font-[700] py-2 rounded transition"
            >
              Kembali
            </button>
          </Link>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
          >
            Simpan Perubahan
          </button>
        </div>
      </form>
      <ToastContainer />
    </div>
  );
};

export default EditData;
