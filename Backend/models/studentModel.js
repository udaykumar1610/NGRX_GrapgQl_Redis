import { DataTypes } from "sequelize";

import sequelize from "../config/db.js";

const Students = sequelize.define("Students", {
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true,
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    email:{
        type:DataTypes.STRING,
        allowNull:false,
        unique:true,
        validate:{
            isEmail:true,
        }
    },
    
    phoneNumber:{
        type:DataTypes.BIGINT,
        allowNull:false,
        unique:true,
        field:'phone_number'
    },
    address:{
        type:DataTypes.TEXT,
        allowNull:true,
    },
    collegeName:{
        type:DataTypes.STRING,
        allowNull:false,
        field:'college_name'
    },
    gender:{
        type:DataTypes.ENUM('Male', 'Female', 'Other'),
        allowNull:true,    
    },
     degree: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    branch: {
      type: DataTypes.STRING(100),
      allowNull: true
    }
},{
tableName:'students',
timestamps:true,
});

export default Students;