module.exports = (sequelize, DataTypes) => {
  const Salat = sequelize.define(
    "Salat",
    {
      id_salat: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      id_puasa: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      jenis_salat: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      nama_salat: {
        type: DataTypes.STRING(30),
        allowNull: false,
      },
      terlaksana: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
      cara_pelaksanaan: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      alasan_tidak_salat: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      tableName: "salat",
      freezeTableName: true,
      timestamps: false,
    }
  );

  Salat.associate = (models) => {
    Salat.belongsTo(models.Puasa, { foreignKey: "id_puasa", as: "puasa" });
  };

  return Salat;
};