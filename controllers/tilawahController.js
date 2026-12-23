const db = require('../models');
const { DAFTAR_SURAH, cariSurah } = require('../utils/daftarSurah');

const Tilawah = db.Tilawah || db.tilawah;

const getDaftarSurah = (req, res) => {
  return res.status(200).json({ data: DAFTAR_SURAH });
};


const getNamaHariID = (tanggalStr) =>
  new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    timeZone: 'Asia/Jakarta',
  })
    .format(new Date(`${tanggalStr}T00:00:00+07:00`))
    .toLowerCase();

const getAllTilawah = async (req, res, next) => {
  try {
    const where = { id_user: req.user.id_user };

    if (req.query.tanggal) {
      where.tanggal = req.query.tanggal;
    }
    if (req.query.jenis_range) {
      where.jenis_range = req.query.jenis_range;
    }

    let data = await Tilawah.findAll({
      where,
      order: [
        ['tanggal', 'DESC'],
        ['id_tilawah', 'DESC'],
      ],
    });

    if (req.query.search) {
      const keyword = req.query.search.toLowerCase();
      data = data.filter(
        (item) =>
          item.nama_surah.toLowerCase().includes(keyword) ||
          getNamaHariID(item.tanggal).includes(keyword)
      );
    }

    return res.status(200).json({ data });
  } catch (error) {
    return next(error);
  }
};

const getTilawahById = async (req, res, next) => {
  try {
    const data = await Tilawah.findOne({
      where: {
        id_tilawah: req.params.id,
        id_user: req.user.id_user,
      },
    });

    if (!data) {
      return res.status(404).json({ message: 'Data tilawah tidak ditemukan.' });
    }

    return res.status(200).json({ data });
  } catch (error) {
    return next(error);
  }
};

const createTilawah = async (req, res, next) => {
  try {
    const {
      tanggal,
      nama_surah,
      jenis_range,
      ayat_awal,
      ayat_akhir,
      halaman_awal,
      halaman_akhir,
      satu_surat_penuh,
      catatan,
    } = req.body;

    const isAyat = jenis_range === 'Ayat';
    const daftarInput = Array.isArray(nama_surah)
      ? nama_surah
      : String(nama_surah).split(',').map((s) => s.trim()).filter(Boolean);

    const isMultiSurah = daftarInput.length > 1;
    const rowsToCreate = daftarInput.map((namaItem) => {
      const infoSurah = cariSurah(namaItem);
      const namaBaku = infoSurah ? infoSurah.nama : namaItem;

      let awal = null;
      let akhir = null;
      let jumlahAyat = null;

      if (isAyat) {
        if (satu_surat_penuh === true || isMultiSurah) {
          awal = 1;
          akhir = infoSurah.jumlah_ayat;
        } else {
          awal = Number(ayat_awal);
          akhir = Number(ayat_akhir);
        }
        jumlahAyat = akhir - awal + 1;
      }

      return {
        id_user: req.user.id_user,
        tanggal,
        nama_surah: namaBaku,
        jenis_range,
        ayat_awal: awal,
        ayat_akhir: akhir,
        halaman_awal: !isAyat ? Number(halaman_awal) : null,
        halaman_akhir: !isAyat ? Number(halaman_akhir) : null,
        jumlah_ayat: jumlahAyat,
        catatan: catatan || null,
      };
    });

    const createdData = await Tilawah.bulkCreate(rowsToCreate);

    return res.status(201).json({
      message: 'Catatan tilawah berhasil disimpan.',
      data: createdData.length === 1 ? createdData[0] : createdData,
    });
  } catch (error) {
    return next(error);
  }
};

const updateTilawah = async (req, res, next) => {
  try {
    const data = await Tilawah.findOne({
      where: {
        id_tilawah: req.params.id,
        id_user: req.user.id_user,
      },
    });

    if (!data) {
      return res.status(404).json({ message: 'Data tilawah tidak ditemukan.' });
    }

        const jenisBaru = req.body.jenis_range ?? data.jenis_range;
    const isAyat = jenisBaru === 'Ayat';
    const namaInput = req.body.nama_surah ?? data.nama_surah;
    const infoSurah = cariSurah(namaInput);
    const namaBaku = infoSurah ? infoSurah.nama : namaInput;

    let ayatAwal = isAyat ? Number(req.body.ayat_awal ?? data.ayat_awal) : null;
    let ayatAkhir = isAyat ? Number(req.body.ayat_akhir ?? data.ayat_akhir) : null;
    let jumlahAyat = null;

    if (isAyat && req.body.satu_surat_penuh === true && infoSurah) {
      ayatAwal = 1;
      ayatAkhir = infoSurah.jumlah_ayat;
    }

    const halAwal = !isAyat ? Number(req.body.halaman_awal ?? data.halaman_awal) : null;
    const halAkhir = !isAyat ? Number(req.body.halaman_akhir ?? data.halaman_akhir) : null;

    if (isAyat) {
      if (!Number.isInteger(ayatAwal) || !Number.isInteger(ayatAkhir) || ayatAkhir < ayatAwal) {
        return res.status(400).json({
          message: 'Ayat akhir harus sama atau lebih besar dari ayat awal.',
        });
      }
      jumlahAyat = ayatAkhir - ayatAwal + 1;
    }

    if (!isAyat && (!Number.isInteger(halAwal) || !Number.isInteger(halAkhir) || halAkhir < halAwal)) {
      return res.status(400).json({
        message: 'Halaman akhir harus sama atau lebih besar dari halaman awal.',
      });
    }

    await data.update({
      tanggal: req.body.tanggal ?? data.tanggal,
      nama_surah: namaBaku,
      jenis_range: jenisBaru,
      ayat_awal: ayatAwal,
      ayat_akhir: ayatAkhir,
      halaman_awal: halAwal,
      halaman_akhir: halAkhir,
      jumlah_ayat: jumlahAyat,
      catatan: req.body.catatan !== undefined ? req.body.catatan || null : data.catatan,
    });

    return res.status(200).json({
      message: 'Catatan tilawah berhasil diperbarui.',
      data,
    });
  } catch (error) {
    return next(error);
  }
};

const deleteTilawah = async (req, res, next) => {
  try {
    const deleted = await Tilawah.destroy({
      where: {
        id_tilawah: req.params.id,
        id_user: req.user.id_user,
      },
    });

    if (!deleted) {
      return res.status(404).json({ message: 'Data tilawah tidak ditemukan.' });
    }

    return res.status(200).json({
      message: 'Catatan tilawah berhasil dihapus.',
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getDaftarSurah,
  getAllTilawah,
  getTilawahById,
  createTilawah,
  updateTilawah,
  deleteTilawah,
};
