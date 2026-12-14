module.exports = (sequelize, DataTypes) => {
  const LaporanRamadan = sequelize.define(
    "LaporanRamadan",
    {
      id_laporan: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      id_user: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      tahun_ramadan: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      foto_bersama_orangtua: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      tanggal_ekspor: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      tableName: "laporan_ramadan",
      freezeTableName: true,
      timestamps: false,
    }
  );

  LaporanRamadan.associate = (models) => {
    LaporanRamadan.belongsTo(models.User, { foreignKey: "id_user", as: "user" });
  };

  return LaporanRamadan;
};