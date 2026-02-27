module.exports = (sequelize, DataTypes) => {
    const UserAuth = sequelize.define("user_auth",{
      email: {
        type: DataTypes.STRING(50),
        allowNull: false,
        primaryKey: true,
      },

      hash: {
        type: DataTypes.STRING(128),
        allowNull: false,
      },

      salt: {
        type: DataTypes.STRING(32),
        allowNull: false,
      },

      role: {
        type: DataTypes.STRING(50),
        defaultValue: "user",
        allowNull: false,
      },

      verified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        allowNull: false,
      },

      token: {
        type: DataTypes.STRING(50),
        allowNull: true,
      }

    });
    
    return UserAuth
}