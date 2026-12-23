const { body, param, query } = require('express-validator');
const validateRequest = require('../middleware/validateRequestMiddleware');
const { cariSurah } = require('../utils/daftarSurah');



const ALLOWED_JENIS_RANGE = ['Ayat', 'Halaman'];

const getTodayWIB = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(new Date());


const validasiNamaSurah = (value) => {
  const daftarInput = Array.isArray(value)
    ? value
    : String(value).split(',').map((s) => s.trim()).filter(Boolean);

  if (daftarInput.length === 0) {
    throw new Error('nama_surah wajib dipilih dari daftar surah Al-Quran.');
  }

  for (const item of daftarInput) {
    if (/^\d+$/.test(item)) {
      throw new Error('Nama surah tidak boleh diisi dengan angka.');
    }
    if (!cariSurah(item)) {
      throw new Error(`Nama surah "${item}" tidak ditemukan dalam daftar 114 surah Al-Quran.`);
    }
  }
  return true;
};

const cekRentangTilawah = body().custom((_, { req }) => {
  const { nama_surah, jenis_range, ayat_awal, ayat_akhir, halaman_awal, halaman_akhir, satu_surat_penuh } = req.body;
  if (!jenis_range) return true;

  const daftarInput = Array.isArray(nama_surah)
    ? nama_surah
    : String(nama_surah || '').split(',').map((s) => s.trim()).filter(Boolean);

  if (jenis_range === 'Ayat') {
    if (satu_surat_penuh === true || daftarInput.length > 1) {
      return true;
    }

    if (ayat_awal === undefined || ayat_awal === null || ayat_akhir === undefined || ayat_akhir === null) {
      throw new Error('ayat awal dan ayat akhir wajib diisi jika memilih Ayat.');
    }
    const awal = Number(ayat_awal);
    const akhir = Number(ayat_akhir);
    if (!Number.isInteger(awal) || awal < 1 || !Number.isInteger(akhir) || akhir < 1) {
      throw new Error('ayat awal dan ayat akhir harus berupa angka bulat minimal 1.');
    }
    if (akhir < awal) {
      throw new Error('Ayat akhir harus sama atau lebih besar dari ayat awal.');
    }

    const surahInfo = cariSurah(daftarInput[0]);
    if (surahInfo && akhir > surahInfo.jumlah_ayat) {
      throw new Error(`Surah ${surahInfo.nama} hanya memiliki ${surahInfo.jumlah_ayat} ayat.`);
    }
  }
    if (jenis_range === 'Halaman') {
    if (
      halaman_awal === undefined ||
      halaman_awal === null ||
      halaman_akhir === undefined ||
      halaman_akhir === null
    ) {
      throw new Error('halaman awal dan halaman akhir wajib diisi jika memilih Halaman.');
    }
    const awal = Number(halaman_awal);
    const akhir = Number(halaman_akhir);
    if (
      !Number.isInteger(awal) ||
      awal < 1 ||
      awal > 604 ||
      !Number.isInteger(akhir) ||
      akhir < 1 ||
      akhir > 604
    ) {
      throw new Error('halaman awal dan halaman akhir harus berupa angka bulat 1 sampai 604.');
    }
    if (akhir < awal) {
      throw new Error('Halaman akhir harus sama atau lebih besar dari halaman awal.');
    }
  }

  return true;
});
const validateCreateTilawah = [
  body('tanggal')
    .isDate({ format: 'YYYY-MM-DD', strictMode: true })
    .withMessage('Format tanggal wajib YYYY-MM-DD.')
    .custom((value) => {
      if (value > getTodayWIB()) {
        throw new Error('Tanggal tidak boleh melebihi hari ini.');
      }
      return true;
    }),
  body('nama_surah')
    .notEmpty()
    .withMessage('nama_surah wajib diisi.')
   .custom(validasiNamaSurah),
  body('jenis_range')
    .trim()
    .isIn(ALLOWED_JENIS_RANGE)
    .withMessage('jenis_range wajib Ayat atau Halaman.'),
  body('catatan')
    .optional({ values: 'falsy' })
    .isString()
    .withMessage('catatan harus berupa teks.')
    .trim(),
  cekRentangTilawah,
  validateRequest,
];

const validateUpdateTilawah = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('Parameter id harus berupa angka bulat positif.'),
  body('tanggal')
    .optional()
    .isDate({ format: 'YYYY-MM-DD', strictMode: true })
    .withMessage('Format tanggal wajib YYYY-MM-DD.')
    .custom((value) => {
      if (value > getTodayWIB()) {
        throw new Error('Tanggal tidak boleh melebihi hari ini.');
      }
      return true;
    }),
  body('nama_surah')
    .optional()
   .custom(validasiNamaSurah),
  body('jenis_range')
    .optional()
    .trim()
    .isIn(ALLOWED_JENIS_RANGE)
    .withMessage('jenis_range wajib Ayat atau Halaman.'),
  body('catatan')
    .optional({ values: 'falsy' })
    .isString()
    .withMessage('catatan harus berupa teks.')
    .trim(),
  cekRentangTilawah,
  validateRequest,
];

const validateIdTilawah = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('Parameter id harus berupa angka bulat positif.'),
  validateRequest,
];

const validateFilterTilawah = [
  query('search')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Query search maksimal 100 karakter.'),
  query('tanggal')
    .optional()
    .isDate({ format: 'YYYY-MM-DD', strictMode: true })
    .withMessage('Query tanggal wajib berformat YYYY-MM-DD.'),
  query('jenis_range')
    .optional()
    .trim()
    .isIn(ALLOWED_JENIS_RANGE)
    .withMessage('Query jenis_range wajib Ayat atau Halaman.'),
  validateRequest,
];

module.exports = {
  validateCreateTilawah,
  validateUpdateTilawah,
  validateIdTilawah,
  validateFilterTilawah,
};
