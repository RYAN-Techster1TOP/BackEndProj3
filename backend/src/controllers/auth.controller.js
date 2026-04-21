import fs from "fs/promises";
import path from "path";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const filePath = path.join(process.cwd(), "src/database/users.json");

// ================= REGISTER =================
import User from "../models/user.model.js";

export const postRegister = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exist = await User.findOne({ email });
    if (exist) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      photo: req.file?.filename
    });

    res.status(201).json({
      message: "User Created",
      user
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= LOGIN =================
export const postLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { email: user.email, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res
      .cookie("token", token, { httpOnly: true })
      .json({ message: "Login successful" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= ID CARD =================
export const getIdCard = async (req, res) => {
  try {
    const user = await User.findOne({ email: req.user.email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      name: user.name,
      email: user.email,
      photo: user.photo 
        ? `http://localhost:4000/uploads/${user.photo}`
        : null,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= HOME =================
export const getHome = (req, res) => {
  res.send("Protected Home ✅");
};

// ================= LOGOUT =================
export const getLogout = (req, res) => {
  res.clearCookie("token").json({
    message: "Logout successful",
  });
};
