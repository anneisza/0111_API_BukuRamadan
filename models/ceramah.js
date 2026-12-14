module.exports = (sequelize, DataTypes) => {
  const Ceramah = sequelize.define(
    "Ceramah",
    {
      id_ceramah: {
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
      jenis_ceramah: {
        type: DataTypes.STRING(30),
        allowNull: false,
      },
      nama_masjid: {
        type: DataTypes.STRING(150),
        allowNull: true,
      },
      nama_imam: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      nama_penceramah: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      judul: {
        type: DataTypes.STRING(200),
        allowNull: false,
      },
      ringkasan: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      foto_bukti: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
    },
    {
      tableName: "ceramah",
      freezeTableName: true,
      timestamps: false,
    }
  );

  Ceramah.associate = (models) => {
    Ceramah.belongsTo(models.User, { foreignKey: "id_user", as: "user" });
  };

  return Ceramah;
};