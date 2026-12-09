import Student from "../model/student.js";
import bcrypt from "bcrypt";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import jwt from "jsonwebtoken";

const createToken = (student) => {
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is not configured");
    }

    return jwt.sign(
        { id: student._id.toString(), role: student.role },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );
};

const publicStudent = (student) => ({
    id: student._id,
    name: student.name,
    email: student.email,
    department: student.department,
    age: student.age,
    role: student.role
});

export const getAllStudents = async (req, res, next) => {
    try {const students = await Student.find();
        res.status(200).json(students);
    } catch (error) {
        next(error);
    }
}

export const addStudent = async (req, res, next) => {
    try {
        let imageUrl = "";
        let imagePublicId = "";

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);
            imageUrl = result.secure_url;
            imagePublicId = result.public_id;
        }
        //save student in MongoDB 
        const student = await Student.create({
            name: req.body.name,
            email: req.body.email,
            department: req.body.department,
            age: req.body.age,
            imageUrl: imageUrl,
            imagePublicId: imagePublicId
        });
        if (!student) {
            return res.status(400).json({ message: "Failed to create student" });
        } else {
            return res.status(201).json({ message: "Student created successfully", student });
        }
    }catch (err) {
        res.status(500).json({ message: "Internal server error", error: err.message });
    }
}

export const getStudentById = async (req, res, next) => {
    try {const student = await Student.findById(req.params.id);
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.status(200).json(student);
    } catch (error) {
        next(error);
    }
}

export const updateStudentById = async (req, res, next) => {
    try {const student = await Student.findByIdAndUpdate(req.params.id, req.body,{new:true,runvalidators:true});
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.status(200).json(student);
    } catch (error) {
        next(error);
    }
}

export const deleteStudent = async (req, res, next) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.status(200).json({ message: "Student deleted successfully" });
    } catch (error) {
        next(error);
    }
}

//Register student
export const registerStudent = async (req, res, next) => {
    try {
        const { name, email, department, age, password } = req.body || {};
        const numericAge = Number(age);

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof department !== "string" ||
            typeof password !== "string" ||
            !name.trim() ||
            !email.trim() ||
            !department.trim() ||
            !password ||
            !Number.isFinite(numericAge) ||
            numericAge < 18 ||
            numericAge > 50
        ) {
            return res.status(400).json({ message: "Invalid registration details" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = await Student.create({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            department: department.trim(),
            age: numericAge,
            password: hashedPassword,
            role: "student"
        });
        const token = createToken(student);

        return res.status(201).json({
            success: true,
            message: "Registration successful",
            token,
            student: publicStudent(student)
        });
    }catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: "Email is already registered" });
        }
        next(error);
    }
};
//Student Login
export const loginStudent = async (req, res, next) => {
  try{
    const { email, password } = req.body || {};
    if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
      return res.status(400).json({ success: false, message: "Email and password are required" });
    }

    const student = await Student.findOne({
      email: email.trim().toLowerCase()
    }).select("+password");
  
  if(!student)
  {
    return res.status(401).json({
      success: false,
      message:"Invalid email or password"
    });
  }
  const  isMatch=await bcrypt.compare(
    req.body.password,
    student.password
  );
  if(!isMatch)
  {
    return res.status(401).json({
      success: false,
      message:"Invalid email or password"
    });
  }
  //create JWT token
  const token = createToken(student);
  return res.json({
    success:true,
    message:"Login successful",
    token,
    student: publicStudent(student)
  });
}
catch (error) {
  return next(error);
}
};

//Get student profile
export const getStudentProfile=async(req,res,next)=>{
  try{
    const student=await Student.findById(req.user.id).select("-password");
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    return res.json({ success: true, student });
  } catch(error){
    next(error);
  }
};