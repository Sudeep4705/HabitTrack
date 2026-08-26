import express from "express";
import { PrismaClient } from "@prisma/client";
import verifyUser from "../middlewares/verifyuser.middleware.js";
import { calculateStreaks } from "../utils/streak.js";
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
    return res.status(400).json(error);
  }
});

router.get("/", verifyUser, async (req, res) => {
  try {
    const id = req.user.id;
    const user = await prisma.user.findUnique({
      where: {
        id: req.user.id,
      },
      select: {
        timezone: true,
      },
    });

    const today = new Intl.DateTimeFormat("en-CA", {
      timeZone: user.timezone,
    }).format(new Date());

    const allhabits = await prisma.habit.findMany({
      where: {
        userId: id,
      },
      include: {
        checkIns: true,
      },
    });

    const habitsWithStreaks = allhabits.map((habit) => {
      const { currentStreak, longestStreak } = calculateStreaks(
        habit.checkIns,
        today,
      );

      return {
        id: habit.id,
        name: habit.name,
        createdAt: habit.createdAt,
        currentStreak,
        longestStreak,
        checkIns: habit.checkIns,
      };
    });

    return res.status(200).json({
      habits: habitsWithStreaks,
    });
  } catch (error) {
    return res.status(400).json(error);
  }
});

export default router;
