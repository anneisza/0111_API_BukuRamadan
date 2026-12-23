const { body, param, query } = require('express-validator');
const validateRequest = require('../middleware/validateRequestMiddleware');

const ALLOWED_JENIS = ['Dzikir', 'Infak', 'Kegiatan Positif'];

const getTodayWIB = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(new Date());

const POLA_DZIKIR =
  /\b(d?zikir|wirid|tasbih|tahmid|tahlil|istighfar|shalawat|sholawat|takbir|subhanallah|alhamdulillah|allahu\s*akbar|astaghfirullah|laa?\s*ilaaha\s*illallah|hasbunallah|hauqalah|pagi|petang|sore)\b/;
const POLA_INFAK =
  /\b(infak|infaq|sedekah|shadaqah|zakat|donasi|sumbangan|kotak\s*amal)\b/;
const POLA_KEGIATAN_POSITIF =
  /\b(menyapu|sapu|membersihkan|bersih|mengepel|pel|memasak|masak|mencuci|cuci|merapikan|rapi|membantu|bantu|menolong|gotong\s*royong|takjil|mengajar|berbagi)\b/;

const cekKesesuaianKategori = body().custom((_, { req }) => {
  const jenis = req.body.jenis_amalan;
  if (!jenis) return true;

  const nama = (req.body.nama_amalan || '').trim();
  const gabungan = `${nama} ${req.body.keterangan || ''}`.toLowerCase();

  if (jenis === 'Dzikir') {
    if (POLA_INFAK.test(gabungan)) {
      throw new Error('Aktivitas infak/sedekah sebaiknya dimasukkan ke kategori Infak.');
    }
    if (POLA_KEGIATAN_POSITIF.test(gabungan)) {
      throw new Error('Aktivitas tersebut sebaiknya dimasukkan ke kategori Kegiatan Positif.');
    }
    if (nama && !POLA_DZIKIR.test(gabungan)) {
      throw new Error('Nama amalan pada kategori Dzikir harus berupa bacaan dzikir (contoh: Tasbih, Istighfar, Shalawat, Dzikir Pagi/Petang).');
    }
  }

  if (jenis === 'Infak') {
    if (POLA_DZIKIR.test(gabungan)) {
      throw new Error('Aktivitas dzikir sebaiknya dimasukkan ke kategori Dzikir.');
    }
    if (POLA_KEGIATAN_POSITIF.test(gabungan)) {
      throw new Error('Aktivitas tersebut sebaiknya dimasukkan ke kategori Kegiatan Positif.');
    }
  }

  if (jenis === 'Kegiatan Positif') {
    if (POLA_DZIKIR.test(gabungan)) {
      throw new Error('Aktivitas dzikir sebaiknya dimasukkan ke kategori Dzikir.');
    }
    if (POLA_INFAK.test(gabungan)) {
      throw new Error('Aktivitas infak/sedekah sebaiknya dimasukkan ke kategori Infak.');
    }
  }

  return true;
});

const validateCreateAmalan = [
  body('tanggal')
    .isDate({ format: 'YYYY-MM-DD', strictMode: true })
    .withMessage('Format tanggal wajib YYYY-MM-DD.')
    .custom((value) => {
      if (value > getTodayWIB()) {
        throw new Error('Tanggal tidak boleh melebihi hari ini.');
      }
      return true;
    }),
  body('jenis_amalan')
    .trim()
    .isIn(ALLOWED_JENIS)
    .withMessage('jenis_amalan wajib Dzikir, Infak, atau Kegiatan Positif.'),
  body('nama_amalan')
    .optional({ nullable: true })
    .isString()
    .withMessage('nama_amalan harus berupa teks.')
    .trim()
    .isLength({ max: 150 })
    .withMessage('nama_amalan maksimal 150 karakter.'),
  body('nama_amalan').custom((value, { req }) => {
    if (req.body.jenis_amalan === 'Kegiatan Positif' && (!value || !String(value).trim())) {
      throw new Error('Nama amalan wajib diisi untuk kategori Kegiatan Positif.');
    }
    return true;
  }),
  body('keterangan')
    .optional({ nullable: true })
    .isString()
    .withMessage('keterangan harus berupa teks.')
    .trim(),
  body('nominal')
    .optional({ nullable: true })
    .isFloat({ min: 0, max: 9999999999.99 })
    .withMessage('nominal harus berupa angka 0 sampai 9999999999.99.'),
  
  cekKesesuaianKategori,
  validateRequest,
];

const validateUpdateAmalan = [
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
  body('jenis_amalan')
    .optional()
    .trim()
    .isIn(ALLOWED_JENIS)
    .withMessage('jenis_amalan wajib Dzikir, Infak, atau Kegiatan Positif.'),
  body('nama_amalan')
    .optional({ nullable: true })
    .isString()
    .withMessage('nama_amalan harus berupa teks.')
    .trim()
    .isLength({ max: 150 })
    .withMessage('nama_amalan maksimal 150 karakter.'),
  body('keterangan')
    .optional({ nullable: true })
    .isString()
    .withMessage('keterangan harus berupa teks.')
    .trim(),
  body('nominal')
    .optional({ nullable: true })
    .isFloat({ min: 0, max: 9999999999.99 })
    .withMessage('nominal harus berupa angka 0 sampai 9999999999.99.'),
  cekKesesuaianKategori,
  validateRequest,
];

const validateIdAmalan = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('Parameter id harus berupa angka bulat positif.'),
  validateRequest,
];

const validateFilterAmalan = [
  query('search')
    .optional()
    .trim()
    .isLength({ max: 150 })
    .withMessage('Query search maksimal 150 karakter.'),
  query('tanggal')
    .optional()
    .isDate({ format: 'YYYY-MM-DD', strictMode: true })
    .withMessage('Query tanggal wajib berformat YYYY-MM-DD.'),
  query('dari')
    .optional()
    .isDate({ format: 'YYYY-MM-DD', strictMode: true })
    .withMessage('Query dari wajib berformat YYYY-MM-DD.'),
  query('sampai')
    .optional()
    .isDate({ format: 'YYYY-MM-DD', strictMode: true })
    .withMessage('Query sampai wajib berformat YYYY-MM-DD.'),
  query('jenis_amalan')
    .optional()
    .trim()
    .isIn(ALLOWED_JENIS)
    .withMessage('Query jenis_amalan wajib Dzikir, Infak, atau Kegiatan Positif.'),
  validateRequest,
];

module.exports = {
  validateCreateAmalan,
  validateUpdateAmalan,
  validateIdAmalan,
  validateFilterAmalan,
};
