module.exports = (sequelize, DataTypes) => {
    const CustomMaps = sequelize.define("custom_maps",{
      user: {
        type: DataTypes.STRING(50),
        allowNull: false,
        primaryKey: true,
      },

      title: {
        type: DataTypes.STRING(50),
        allowNull: false,
        primaryKey: true,
      },

      url: {
        type: DataTypes.STRING(200),
        allowNull: true,
      },

    });
    
    return CustomMaps
}