module.exports = (sequelize, DataTypes) => {
  const Amalan = sequelize.define(
    "Amalan",
    {
      id_amalan: {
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
      jenis_amalan: {
        type: DataTypes.STRING(30),
        allowNull: false,
      },
      nama_amalan: {
        type: DataTypes.STRING(150),
        allowNull: false,
      },
      keterangan: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      nominal: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: true,
      },
    },
    {
      tableName: "amalan",
      freezeTableName: true,
      timestamps: false,
    }
  );

  Amalan.associate = (models) => {
    Amalan.belongsTo(models.User, { foreignKey: "id_user", as: "user" });
  };

  return Amalan;
};