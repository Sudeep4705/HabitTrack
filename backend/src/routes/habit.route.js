import express from "express";
import { PrismaClient } from "@prisma/client";
import verifyUser from "../middlewares/verifyuser.middleware.js";
const prisma = new PrismaClient();
const router = express.Router();

router.post("/", verifyUser, async (req, res) => {
  try {
    const id = req.user.id;
    const { name } = req.body;
    if (typeof name !== "string" || name.trim().length === 0) {
      return res.status(400).json({ message: "Invalid input" });
    }
    const habit = await prisma.habit.create({
      data: {
        name: name,
        userId: id,
      },
    });
    res.status(201).json(habit);
  } catch (error) {
    console.log(error);
    
    return res.status(400).json(error);
  }
});

router.get("/", verifyUser,async (req, res) => {
  try {
    const id = req.user.id;
    const allahbits = await prisma.habit.findMany({where:{
        userId:id
    }})

    return res.status(200).json(allahbits)
  } catch (error) {
    return res.status(400).json(error);
  }
});

export default router
