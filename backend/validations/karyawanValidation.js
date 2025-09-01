const Joi = require("joi");
const { create } = require("../models/karyawanModel");

// CreateValidation
const createValidation = (data) => {
  const karyawanschema = Joi.object({
    nama: Joi.string().required(),
    nip: Joi.number().required(),
    bagian: Joi.string().required(),
    email: Joi.string().required(),
    nomor: Joi.number().required(),
  });
  return karyawanschema.validate(data);
};

module.exports = {
  createValidation,
};
