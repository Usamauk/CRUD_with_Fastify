import { DataTypes } from "sequelize";
import Sequelize from "../Database/db.js";



const User =  Sequelize.define("User", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  age: {
    type: DataTypes.INTEGER,
    defaultValue: 18,
  },
  password:{
    type:DataTypes.STRING,
    allowNull:false,
  },
  image:{
    type:DataTypes.STRING,
    allowNull: false,
  },
},

{ tableName: 'users', // database me table ka Nam
  timestamps: true,  // createdAt aur updatedAt columns
});

export default User;
