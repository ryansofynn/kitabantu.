import { FaPlusCircle } from "react-icons/fa";
import NavLinkWithLoading from "../../loadings/NavLinkWithLoading";
import { FaTrash, FaEdit } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function DataKaryawan() {
  const [dataKaryawan, setDataPegawai] = useState([]);

  // GET DATA
  const getData = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:3000/data-karyawan/getData"
      );
      console.log(data.data);
      setDataPegawai(data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  // Delete Data
  const deleteData = async (id) => {
    try {
      const response = await axios.delete(
        `http://localhost:3000/data-karyawan/deleteData/${id}`
      );
      console.log(response);
      getData();
      toast.success("Data berhasil di hapus", { position: "top-center" });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="p-5">
      <div className="flex justify-between items-center text-dark">
        <h1 className="text-xl font-bold mb-10">Data Karyawan</h1>

        <NavLinkWithLoading to="/admin/addData">
          <button className="text-white py-2 px-5 rounded-full bg-green-600 hover:bg-green-700 text-xs flex items-center gap-3">
            <FaPlusCircle className="size-3" />
            Tambah Data
          </button>
        </NavLinkWithLoading>
      </div>

      <div className="overflow-x-auto rounded-lg shadow">
        <table className="min-w-max w-full bg-white border border-gray-200 rounded-lg">
          <thead className="bg-gray-200 text-gray-600 uppercase text-xs font-semibold">
            <tr>
              <th className="px-6 py-3 text-left">Nama</th>
              <th className="px-6 py-3 text-left">NIP</th>
              <th className="px-6 py-3 text-left">Bagian</th>
              <th className="px-6 py-3 text-left">Email</th>
              <th className="px-6 py-3 text-left">Telepon</th>
              <th className="px-6 py-3 text-left">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 text-sm">
            {dataKaryawan.map((data, index) => {
              return (
                <tr key={data._id} className="odd:bg-white even:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">{data.nama}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{data.nip}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{data.bagian}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{data.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{data.nomor}</td>
                  <td className="px-6 py-4 whitespace-nowrap flex items-center gap-2">
                    <Link to={`/admin/editData/${data._id}`}>
                      <i>
                        <FaEdit
                          className="size-4 cursor-pointer text-primary"
                          title="edit-data"
                        />
                      </i>
                    </Link>
                    <i>
                      <FaTrash
                        className="size-4 cursor-pointer text-red-600"
                        title="hapus-data"
                        onClick={() => {
                          return confirm("Data ingin dihapus?")
                            ? deleteData(data._id)
                            : "";
                        }}
                      />
                    </i>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <ToastContainer autoClose={2000} />
      </div>
    </section>
  );
}
