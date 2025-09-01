const karyawanModel = require("../models/karyawanModel");
const { responseDefault } = require("../utils/responseMessage");
const { createValidation } = require("../validations/karyawanValidation");

// Add Data
const addData = async (req, res) => {
  try {
    // Cek data sudah ada atau belum
    const dataExist = await karyawanModel.findOne({ nip: req.body.nip });
    if (dataExist) {
      return res.status(400).json({
        message: responseDefault.DATA_EXISTS,
      });
    }

    // Validation
    const { error } = createValidation(req.body);
    if (error) {
      return res.status(400).json({
        message: error.details[0].message,
      });
    }

    const response = await karyawanModel.create(req.body);
    res.status(201).json({
      message: responseDefault.CREATED_DATA,
      data: response,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};

// Get All Data
const getData = async (req, res) => {
  try {
    const response = await karyawanModel.find();
    res.status(200).json({
      data: response,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};

// Get Data by ID
const getDataById = async (req, res) => {
  try {
    const response = await karyawanModel.findById(req.params.id);
    if (!response) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }
    res.status(200).json({
      data: response,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};

// Update Data
const updateData = async (req, res) => {
  try {
    const response = await karyawanModel.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true } // return data terbaru
    );

    if (!response) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }

    res.status(200).json({
      message: responseDefault.UPDATE_DATA,
      data: response,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};

// Delete Data by ID
const deleteData = async (req, res) => {
  try {
    await karyawanModel.findByIdAndDelete(req.params.id);
    res.status(200).json({
      message: responseDefault.DELETE_DATA,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};

module.exports = {
  addData,
  getData,
  getDataById,
  updateData,
  deleteData,
};
