import express from "express";
import {
  createEmployee,
  deleteAllEmployees,
  deleteEmployee,
  employeeUpdate,
  getAllEmployees,
  getEmployeeById,
} from "../controllers/EmployeeController.js";

const router = express.Router();

router.post("/create", createEmployee);
router.get("/get", getAllEmployees);
router.get("/get/:id", getEmployeeById);
router.put("/update/:id", employeeUpdate);
router.delete("/delete/:id", deleteEmployee);
router.delete("deleteAll", deleteAllEmployees);

export { router };
