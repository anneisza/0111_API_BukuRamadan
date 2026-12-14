const { Op } = require('sequelize');
const db = require('../models');

const Amalan = db.Amalan || db.amalan;

const getAllAmalan = async (req, res, next) => {
  try {
    const where = { id_user: req.user.id_user };

    if (req.query.search) {
      where.nama_amalan = { [Op.iLike]: `%${req.query.search}%` };
    }

    if (req.query.tanggal) {
      where.tanggal = req.query.tanggal;
    } else if (req.query.dari && req.query.sampai) {
      where.tanggal = { [Op.between]: [req.query.dari, req.query.sampai] };
    } else if (req.query.dari) {
      where.tanggal = { [Op.gte]: req.query.dari };
    } else if (req.query.sampai) {
      where.tanggal = { [Op.lte]: req.query.sampai };
    }

    if (req.query.jenis_amalan) {
      where.jenis_amalan = req.query.jenis_amalan;
    }

    const data = await Amalan.findAll({
      where,
      order: [
        ['tanggal', 'DESC'],
        ['id_amalan', 'DESC'],
      ],
    });

    return res.status(200).json({ data });
  } catch (error) {
    return next(error);
  }
};

const getAmalanById = async (req, res, next) => {
  try {
    const data = await Amalan.findOne({
      where: {
        id_amalan: req.params.id,
        id_user: req.user.id_user,
      },
    });

    if (!data) {
      return res.status(404).json({ message: 'Data amalan tidak ditemukan.' });
    }

    return res.status(200).json({ data });
  } catch (error) {
    return next(error);
  }
};

const createAmalan = async (req, res, next) => {
  try {
    const { tanggal, jenis_amalan, nama_amalan, keterangan, nominal } = req.body;

    const namaFinal = nama_amalan && nama_amalan.trim() ? nama_amalan.trim() : jenis_amalan;
    const isInfak = jenis_amalan === 'Infak';
    const nominalFinal =
      isInfak && nominal !== undefined && nominal !== null && nominal !== ''
        ? nominal
        : null;

    const data = await Amalan.create({
      id_user: req.user.id_user,
      tanggal,
      jenis_amalan,
      nama_amalan: namaFinal,
      keterangan: keterangan || null,
      nominal: nominalFinal,
    });

    return res.status(201).json({
      message: 'Catatan amalan berhasil disimpan.',
      data,
    });
  } catch (error) {
    return next(error);
  }
};

const updateAmalan = async (req, res, next) => {
  try {
    const data = await Amalan.findOne({
      where: {
        id_amalan: req.params.id,
        id_user: req.user.id_user,
      },
    });

    if (!data) {
      return res.status(404).json({ message: 'Data amalan tidak ditemukan.' });
    }

    const jenisBaru = req.body.jenis_amalan ?? data.jenis_amalan;
    const namaInput = req.body.nama_amalan !== undefined ? req.body.nama_amalan : data.nama_amalan;

    if (jenisBaru === 'Kegiatan Positif' && (!namaInput || !String(namaInput).trim())) {
      return res.status(400).json({
        message: 'Nama amalan wajib diisi untuk kategori Kegiatan Positif.',
      });
    }

    const namaFinal = namaInput && String(namaInput).trim() ? String(namaInput).trim() : jenisBaru;
    const isInfak = jenisBaru === 'Infak';
    const nominalKandidat = req.body.nominal !== undefined ? req.body.nominal : data.nominal;
    const nominalFinal =
      isInfak && nominalKandidat !== undefined && nominalKandidat !== null && nominalKandidat !== ''
        ? nominalKandidat
        : null;

    await data.update({
      tanggal: req.body.tanggal ?? data.tanggal,
      jenis_amalan: jenisBaru,
      nama_amalan: namaFinal,
      keterangan: req.body.keterangan !== undefined ? req.body.keterangan || null : data.keterangan,
      nominal: nominalFinal,
    });

    return res.status(200).json({
      message: 'Catatan amalan berhasil diperbarui.',
      data,
    });
  } catch (error) {
    return next(error);
  }
};

const deleteAmalan = async (req, res, next) => {
  try {
    const deleted = await Amalan.destroy({
      where: {
        id_amalan: req.params.id,
        id_user: req.user.id_user,
      },
    });

    if (!deleted) {
      return res.status(404).json({ message: 'Data amalan tidak ditemukan.' });
    }

    return res.status(200).json({
      message: 'Catatan amalan berhasil dihapus.',
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getAllAmalan,
  getAmalanById,
  createAmalan,
  updateAmalan,
  deleteAmalan,
};
