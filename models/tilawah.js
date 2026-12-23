module.exports = (sequelize, DataTypes) => {
  const Tilawah = sequelize.define(
    "Tilawah",
    {
      id_tilawah: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      id_user: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      tanggal: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      nama_surah: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      jenis_range: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      ayat_awal: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      ayat_akhir: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      halaman_awal: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      halaman_akhir: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      jumlah_ayat: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      catatan: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      tableName: "tilawah",
      freezeTableName: true,
      timestamps: false,
    }
  );

  Tilawah.associate = (models) => {
    Tilawah.belongsTo(models.User, { foreignKey: "id_user", as: "user" });
  };

  return Tilawah;
};