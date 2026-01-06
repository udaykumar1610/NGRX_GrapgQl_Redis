import redisClient from "../config/redis.js";
import Employee from "../models/EmployeeModel.js";

const EMP_LIST_KEY = "employees:all";
const EMP_SINGLE_KEY_PREFIX = "employees:id:";

const createEmployee = async (req, res) => {
  try {
    const {
      empName,
      designation,
      degree,
      gender,
      dob,
      office_name,
      address,
      number,
    } = req.body;

    if (!empName || !number) {
      return res.status(400).json({
        status: false,
        message: "empName and number are required",
      });
    }

    const newEmployee = await Employee.create({
      empName,
      designation,
      degree,
      gender,
      dob,
      office_name,
      address,
      number,
    });

    await redisClient.del(EMP_LIST_KEY);
    if(!newEmployee){
        return res.status(400).json({status:false,message:"Failed to Submit"});
    }

    return res.status(201).json({status:true,message:'Submitted successfully'});
  } catch (error) {
    console.error("error", error.message);
    return res.status(500).json({ status: false, message: error.message });
  }
};


const getAllEmployees=async(req,res)=>{
    try {
        const cached=await redisClient.get(EMP_LIST_KEY);
        if(cached){
            const data=JSON.parse(cached);
            return res.status(200).json({status:true,message:'Data Fetched Successfully',data});

        }

        const data=await Employee.findAll({ order: [["id", "DESC"]] });
        if(!data || data.length===0){
            return res.status(400).json({status:false,message:"No Employee data found"});
        }

        await redisClient.setEx(EMP_LIST_KEY,600,JSON.stringify(data));
        return res.status(200).json({status:true,message:'Data fetched successfully',data});

        
    } catch (error) {
        console.error("error",error.message);
        return res.status(500).json({status:false,message:error.message});
    }
}


const getEmployeeById=async(req,res)=>{
    try {
        const id=req.params.id;
        if(!id){
            return res.status(422).json({status:false,message:'Employee ID is required'});
        }
        const cacheKey=EMP_SINGLE_KEY_PREFIX+id;
        const cached=await redisClient.get(cacheKey);
        if(cached){
            const data=JSON.parse(cached);
            return res.status(200).json({status:false,message:'Data Fetched Successfully',data})
        }
        const data=await Employee.findByPk(id);
        await redisClient.setEx(cacheKey,600,JSON.stringify(data));
        return res.status(200).json({status:false,message:'Data fetched successfully',data})

    } catch (error) {
         console.error("error",error.message);
        return res.status(500).json({status:false,message:error.message});
    }
}

const employeeUpdate=async(req,res)=>{
    try {
        const id=req.params.id;
        const data=req.body;
        if(!id ||  Object.keys(data).length === 0){
            return res.status(400).json({status:false,message:'Some fields are missing'});

        }

        const [updatedCount]=await Employee.update(data,{where:{id}});
        if(!updatedCount){
            return res.status(404).json({status:false,message:'Employee with id not found'})
        }

        const updated=await Employee.findByPk(id);

        await redisClient.del(EMP_LIST_KEY);
        await redisClient.del(EMP_SINGLE_KEY_PREFIX+id);

        return res.status(200).json({status:true,message:"Employee Updated SuccessFully",data:updated});


        
    } catch (error) {
         console.error("error",error.message);
        return res.status(500).json({status:false,message:error.message});
    }
}

const deleteEmployee=async(req,res)=>{
    try {
        const id=req.params.id;
        if(!id){
            return res.status(422).json({status:false,message:"Id is missing"});
        }

        const deleteCount=await Employee.destroy({where:{id}});
        if(!deleteCount){
            return res.status(404).json({message:'Deleted employee successfully'});
        }

        await redisClient.del(EMP_LIST_KEY);
        await redisClient.del(EMP_SINGLE_KEY_PREFIX+id);
        return res.status(200).json({status:false,message:"Employee deleted sucessfully"})
    } catch (error) {
         console.error("error",error.message);
        return res.status(500).json({status:false,message:error.message});
    }
}

const deleteAllEmployees=async(req,res)=>{
    try {
        const deleteCount=await Employee.destroy({where:{},truncate:true});
        if(!deleteCount){
            return res.status(404).json({status:false,message:'Failed to delete'});
        }

        await redisClient.del(EMP_LIST_KEY);
        return res.status(200).json({status:true,message:"All employees data are deleted"})
    } catch (error) {
        console.error("erro",error.message);
        return res.status(500).json({status:false,message:error.message});
    }
}

export {createEmployee,getAllEmployees,getEmployeeById,employeeUpdate,deleteEmployee,deleteAllEmployees};