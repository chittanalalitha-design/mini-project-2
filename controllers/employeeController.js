const Employee = require("../models/Employee");

// GET ALL
const getEmployees = async (req, res) => {
  const data = await Employee.find();
  res.json(data);
};

// ADD
const addEmployee = async (req, res) => {
  const data = await Employee.create(req.body);
  res.json({
    message: "Register successful",
    employee: data
  });
};

// GET BY ID
const getEmployeeById = async (req, res) => {
  const data = await Employee.findById(req.params.id);
  res.json(data);
};

// UPDATE
const updateEmployee = async (req, res) => {
  const data = await Employee.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(data);
};

// DELETE
const deleteEmployee = async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
};

// ✅ IMPORTANT EXPORT
module.exports = {
  getEmployees,
  addEmployee,
  getEmployeeById,
  updateEmployee,
  deleteEmployee
};