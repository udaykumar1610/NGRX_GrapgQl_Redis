import Students from "../models/studentModel.js";

const create = async (req, res) => {
  try {
    // console.log("req.body",req.body);

    const {
      name,
      email,
      phoneNumber,
      address,
      collegeName,
      gender,
      degree,
      branch,
    } = req.body;
    if (!name || !email || !phoneNumber || !collegeName) {
      return res
        .status(400)
        .json({
          status: false,
          message: "Name, Email, Phone Number and College Name are required",
        });
    }

    const newStudent = await Students.create({
      name,
      email,
      phoneNumber,
      address,
      collegeName,
      gender,
      degree,
      branch,
    });
    if (!newStudent) {
      return res
        .status(400)
        .json({ status: false, message: "Failed to create student" });
    }
    return res
      .status(201)
      .json({
        status: true,
        message: "Student created successfully",
        data: newStudent,
      });
  } catch (error) {
    console.error("erro", error.message);
    if (error.name === "SequelizeUniqueConstraintError") {
      return res.status(409).json({ message: "Email already exists." });
    }
    return res
      .status(500)
      .json({ status: false, message: "Internal Server Error" });
  }
};

const findAll = async (req, res) => {
  try {
    const students = await Students.findAll();
    if (!students || students.length === 0) {
      return res
        .status(404)
        .json({ status: false, message: "No students found" });
    }
    return res
      .status(200)
      .json({
        status: true,
        message: "Students fetched successfully",
        data: students,
      });
  } catch (error) {
    console.error("error", error.message);
    return res
      .status(500)
      .json({ status: false, message: "Internal Server Error" });
  }
};

const findById = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) {
      return res
        .status(422)
        .json({ status: false, message: "Student ID is required" });
    }
    const student = await Students.findByPk(id);
    if (!student) {
      return res
        .status(404)
        .json({ status: false, message: "Student with ID not found" });
    }
    return res
      .status(200)
      .json({
        status: true,
        message: "Student fetched successfully",
        data: student,
      });
  } catch (error) {
    console.error("error", error.message);
    return res
      .status(500)
      .json({ status: false, message: "Internal Server Error" });
  }
};

const updateStudent = async (req, res) => {
  try {
    const id = req.params.id;
    const data = req.body;
    if (!id) {
      return res
        .status(422)
        .json({ status: false, message: "Student ID is required" });
    }
    if (!data || Object.keys(data).length === 0) {
      return res
        .status(400)
        .json({ status: false, message: "No data provided for update" });
    }
    const updatedStudent = await Students.update(data, { where: { id } });

    if (!updatedStudent || updatedStudent[0] === 0) {
      return res
        .status(404)
        .json({
          status: false,
          message: "Student with ID not found or no changes made",
        });
    }
    const updatedStudentData = await Students.findOne({ where: { id } });
    return res
      .status(200)
      .json({
        status: true,
        message: "Student updated successfully",
        data: updatedStudent,
      });
  } catch (error) {
    console.error("error", error.message);
    return res
      .status(500)
      .json({ status: false, message: "Internal Server Error" });
  }
};

const deleteStudent = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) {
      return res
        .status(422)
        .json({ status: false, message: "Student ID is required" });
    }
    const deleteStudent = await Students.destroy({ where: { id } });
    if (!deleteStudent) {
      return res
        .status(404)
        .json({ status: false, message: "Student with ID not found" });
    }
    return res
      .status(200)
      .json({ status: true, message: "Student deleted successfully" });
  } catch (error) {
    console.error("error", error.message);
    return res
      .status(500)
      .json({ status: false, message: "Internal Server Error" });
  }
};

const deleteAll = async (req, res) => {
  try {
    const deleteAll = await Students.destroy({ where: {}, truncate: true });
    if (!deleteAll) {
      return res
        .status(404)
        .json({ status: false, message: "No students to delete" });
    }
    return res
      .status(200)
      .json({ status: true, message: "All students deleted successfully" });
  } catch (error) {
    console.error("error", error.message);
    return res
      .status(500)
      .json({ status: false, message: "Internal Server Error" });
  }
};

export { create, findAll, findById, updateStudent, deleteStudent, deleteAll };
