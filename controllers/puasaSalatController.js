module.exports = (sequelize, DataTypes) => {
  const Puasa = sequelize.define(
    "Puasa",
    {
      id_puasa: {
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
      status_puasa: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
      alasan_tidak_puasa: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      // Diisi otomatis saat catatan dibuat; dipakai aplikasi untuk "Telat Mengisi"
      dibuat_pada: {
        type: DataTypes.DATE,
        allowNull: true,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: "puasa",
      freezeTableName: true,
      timestamps: false,
      indexes: [
        {
          unique: true,
          fields: ["id_user", "tanggal"],
        },
      ],
    }
  );

  Puasa.associate = (models) => {
    Puasa.belongsTo(models.User, { foreignKey: "id_user", as: "user" });
    Puasa.hasMany(models.Salat, { foreignKey: "id_puasa", as: "salat" });
  };

  return Puasa;
};
