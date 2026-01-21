import jwt from "jsonwebtoken";
import userSchema from "../models/userSchema.js";
import bcrypt from "bcrypt";

export const register = async (req, res) => {
  try {
    const { userName, email, password } = req.body;

    const existing = await userSchema.findOne({ email });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: "User already Register",
      });

    };

    return res.status(201).json({
      success: true,
      message: "User Register Successfully",
      data: data,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });

  };
};


export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userSchema.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "invlid eamil",
      });

    };

    const checkPassword = await bcrypt.compare(password, user.password);
     if (!checkPassword) {
      return res.status(400).json({
        success: false,
        message: "invlid password",
      });

    };

    return res.status(201).json({
      success: true,
      message: "User Login succesfully",
      data: data
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });

  }
};









