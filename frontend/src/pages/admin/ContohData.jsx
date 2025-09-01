import { useState } from "react";

export default function ContohData() {
  const [data, setData] = useState([
    {
      nama: "Ryan Sofyan Yunior",
      nip: "20001",
      bagian: "Admin",
      email: "ryansofynn@gmail.com",
      telp: "081340004155",
    },
    {
      nama: "Budi Santoso",
      nip: "20002",
      bagian: "Staff",
      email: "budisantoso@example.com",
      telp: "08123456789",
    },
  ]);

  const [form, setForm] = useState({
    nama: "",
    nip: "",
    bagian: "",
    email: "",
    telp: "",
  });

  const [editIndex, setEditIndex] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // buka modal edit
  const handleEdit = (index) => {
    setForm(data[index]);
    setEditIndex(index);
    setShowModal(true);
  };

  // update data
  const handleUpdate = (e) => {
    e.preventDefault();
    const updated = [...data];
    updated[editIndex] = form;
    setData(updated);
    setShowModal(false);
    setEditIndex(null);
  };

  // hapus data
  const handleDelete = (index) => {
    setData(data.filter((_, i) => i !== index));
  };

  return (
    <section className="p-5">
      <h1 className="text-xl font-bold mb-4">Data Karyawan</h1>

      {/* TABLE */}
      <div className="overflow-x-auto rounded-lg shadow">
        <table className="min-w-max w-full bg-white border border-gray-200 rounded-lg">
          <thead className="bg-gray-200 text-gray-600 uppercase text-xs font-semibold">
            <tr>
              <th className="px-6 py-3 text-left">Nama</th>
              <th className="px-6 py-3 text-left">NIP</th>
              <th className="px-6 py-3 text-left">Bagian</th>
              <th className="px-6 py-3 text-left">Email</th>
              <th className="px-6 py-3 text-left">Telepon</th>
              <th className="px-6 py-3 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 text-sm">
            {data.map((row, i) => (
              <tr key={i} className="odd:bg-white even:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">{row.nama}</td>
                <td className="px-6 py-4 whitespace-nowrap">{row.nip}</td>
                <td className="px-6 py-4 whitespace-nowrap">{row.bagian}</td>
                <td className="px-6 py-4 whitespace-nowrap">{row.email}</td>
                <td className="px-6 py-4 whitespace-nowrap">{row.telp}</td>
                <td className="px-6 py-4 flex gap-2 justify-center">
                  <button
                    onClick={() => handleEdit(i)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(i)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-[400px]">
            <h2 className="text-lg font-bold mb-4">Edit Data Karyawan</h2>
            <form onSubmit={handleUpdate} className="space-y-3">
              <input
                type="text"
                name="nama"
                value={form.nama}
                onChange={handleChange}
                placeholder="Nama"
                className="w-full border p-2 rounded"
              />
              <input
                type="text"
                name="nip"
                value={form.nip}
                onChange={handleChange}
                placeholder="NIP"
                className="w-full border p-2 rounded"
              />
              <input
                type="text"
                name="bagian"
                value={form.bagian}
                onChange={handleChange}
                placeholder="Bagian"
                className="w-full border p-2 rounded"
              />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
                className="w-full border p-2 rounded"
              />
              <input
                type="text"
                name="telp"
                value={form.telp}
                onChange={handleChange}
                placeholder="Telepon"
                className="w-full border p-2 rounded"
              />

              <div className="flex justify-end gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-400 text-white rounded"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
