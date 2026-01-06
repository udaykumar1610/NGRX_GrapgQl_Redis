import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";


const Products=sequelize.define("products",{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    productName:{
        type:DataTypes.STRING,
        allowNull:false
    },
    price:{
        type:DataTypes.FLOAT,
        allowNull:false
    },
    quantity:{
        type:DataTypes.INTEGER,
        allowNull:false,
        defaultValue:0
    },
    manufacture:{
        type:DataTypes.STRING,
        allowNull:false
    },
    rating:{
        type:DataTypes.FLOAT,
        allowNull:true,
        defaultValue:0
    },
    description:{
        type:DataTypes.TEXT,
        allowNull:true
    },
    category:{
        type:DataTypes.STRING,
        allowNull:true
    },
    inStock:{
        type:DataTypes.BOOLEAN,
        allowNull:false,
        defaultValue:true
    },


},{
    timestamps:true,
    tableName:"products",
     underscored: true,
    })


export default Products;