module.exports = (sequelize, DataTypes) => {
    const UserDetails = sequelize.define("user_details",{
      email: {
        type: DataTypes.STRING(50),
        allowNull: false,
        primaryKey: true,
      },

      first_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },

      last_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },

      company: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },

      title: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },

      country: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },

      awareness_description: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },

    });
    
    return UserDetails
}