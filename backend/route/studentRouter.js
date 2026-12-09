import express from "express";
import {
  getAllStudents,
  addStudent,
  getStudentById,
  updateStudentById,
  deleteStudent,
  registerStudent,
  loginStudent,
  getStudentProfile,
} from "../controller/studentController.js";
import upload from "../middleware/upload.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import validateSchema from "../middleware/validateSchema.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();
router.get("/", authMiddleware, getAllStudents);
router.post("/", upload.single("file"), validateSchema, addStudent);
router.post("/register", registerStudent);
router.post("/login", loginStudent);
router.get("/profile", authMiddleware, getStudentProfile);
router.get("/:id", getStudentById);
router.put("/:id", validateSchema, updateStudentById);
router.delete("/:id", deleteStudent);

export default router;