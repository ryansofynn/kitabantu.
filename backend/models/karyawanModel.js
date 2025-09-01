const mongoose = require("mongoose");

const karyawanSchema = new mongoose.Schema(
  {
    nama: {
      type: String,
    },
    nip: {
      type: Number,
    },
    bagian: {
      type: String,
    },
    email: {
      type: String,
    },
    nomor: {
      type: Number,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Karyawan", karyawanSchema, "karyawan");
