import { DataTypes } from "sequelize";

import sequelize from "../config/db.js";



const Employee=sequelize.define("Employee",{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    empName:{
        type:DataTypes.STRING,
        allowNull:false
    },
    designation:{
        type:DataTypes.STRING,
        allowNull:false
    },
    degree:{
        type:DataTypes.STRING,
        allowNull:false
    },
    gender:{
        type:DataTypes.ENUM("Male","Female","Others"),
        allowNull:false
    },
    dob:{
        type:DataTypes.DATEONLY,
        allowNull:true,
    },
    office_name:{
        type:DataTypes.STRING,
        allowNull:true
    },
    address:{
        type:DataTypes.STRING,
        allowNull:false
    },
    number:{
        type:DataTypes.BIGINT,
        allowNull:false,
        unique:true
    }
},{
    tableName:"employees",
    timestamps:true,
    underscored: true,
})


export default Employee;