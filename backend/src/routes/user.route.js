import express from "express";
import {  PrismaClient } from "@prisma/client";
import validate from "../middlewares/validate.middleware.js";
import { registerValidate } from "../validator/user.validator.js";
import { loginValidate } from "../validator/user.validator.js";
import jwt from "jsonwebtoken";
import bcypt from "bcrypt";
const prisma = new PrismaClient();
const router = express.Router();

router.post("/register", validate(registerValidate), async (req, res) => {
  try {
    let {email, password,timezone } = req.body;
    let checkemail = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });
    if (checkemail) {
      return res.status(403).json("Email already exist try to login");
    }
    const hashedPassword = await bcypt.hash(password, 10);
    const userdata = await prisma.user.create({
      data: {
        timezone,
        email,
        password: hashedPassword,
      },
    });
    const token = jwt.sign({ id: userdata.id }, process.env.JWT_SECRET, {
      expiresIn: "5h",
    });
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });
    res.json(userdata);
  } catch (error) {
    return res.status(400).json(error);
  }
});

router.post("/login", validate(loginValidate), async (req, res) => {
  try {
    let { email, password } = req.body;
    const checkemail = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });
    if (!checkemail) {
      return res.status(401).json({message:"Email or Password in invalid"});
    }
    const checkpassword = await bcypt.compare(password, checkemail.password);
    if (!checkpassword) {
      return res.status(401).json("Email or Password in invalid");
    }
    const token = jwt.sign({ id: checkemail.id }, process.env.JWT_SECRET, {
      expiresIn: "5h",
    });
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });
    return res.status(200).json({message:"login successfully"});
  } catch (error) {
    console.log(error);
    return res.status(400).json(error);
  }
});

router.post("/logout", (req, res) => {
  console.log("logout hitt");
  res.clearCookie("token", {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });
  return res.status(200).json({message:"logout sucessfully"});
});

export default router;