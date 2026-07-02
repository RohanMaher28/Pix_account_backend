const cryptoHelper = require("../../utils/cryptoHelper");
const { encrypt, decrypt, hashValue } = cryptoHelper;

module.exports = (sequelize, DataTypes) => {
  const Account = sequelize.define(
    "account",
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },

      // Encrypted Name
      name: {
        type: DataTypes.STRING,
        allowNull: true,
      },

      // Hash for searching
      name_hash: {
        type: DataTypes.STRING,
        allowNull: true,
      },

      // Encrypted Description
      description: {
        type: DataTypes.STRING,
        allowNull: true,
        set(value) {
          if (value) this.setDataValue("description", encrypt(value));
        },
        get() {
          const encrypted = this.getDataValue("description");
          if (!encrypted) return null; 
          try {
            return decrypt(encrypted);
          } catch (err) {
            // console.error("Description decryption error:", err.message);
            return null; 
          }
        },
      },
      account_type: {
        type: DataTypes.ENUM,
        values: [
          "None",
          "PAYABLE_RECEIVABLE",
          "BANK",
          "CREDIT_CARD",
          "PRODUCT",
          "PERSONNEL",
          "SAVINGS",
          "CASH",
        ],
        defaultValue: "None",
        allowNull: false,
      },
      starting_balance: {
        type: DataTypes.DECIMAL(18,2),
        allowNull: true,
        defaultValue: 0.0,
      },
      unit: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      is_archive: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
      is_deleted: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
      balance: {
        type: DataTypes.DECIMAL(18,2),
        allowNull: true,
        defaultValue: 0.0,
      },
      createrBySuperAdmin: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
    },
    {
      tableName: "accounts",
    },
  );

  return Account;
};
