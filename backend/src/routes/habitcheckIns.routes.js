import express from "express";
import { PrismaClient } from "@prisma/client";
import verifyUser from "../middlewares/verifyuser.middleware.js";
const prisma = new PrismaClient();
const router = express.Router();

router.post("/:habitId/check-ins", verifyUser, async (req, res) => {
  try {
    const { localDate } = req.body;
    const habitid = Number(req.params.habitId);
    const userid = req.user.id;
    const userTimezone = await prisma.user.findUnique({
      where: {
        id: userid,
      },
      select:{
        timezone:true
      },
    });
    const now = new Date()
    const currentLocalDateTime = new Intl.DateTimeFormat("en-CA",{
      timeZone:userTimezone.timezone,
    }).format(now)

    if(localDate>currentLocalDateTime){
      return res.status(400).json({message:"Cannot check in for future date"})
    }
    const IsUser = await prisma.habit.findFirst({
      where: {
        userId: userid,
        id: habitid,
      },
    });
    if (!IsUser) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const checkIn = await prisma.habitCheckIn.create({
      data:{
        habitId:habitid,
        localDate:new Date(localDate)
      }
    })
    return res.status(201).json(checkIn)
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({
        message: "You have already checked in for this date",
      });
    }


    return res.status(500).json({
      message: "Something went wrong",
    });
  }
});

export default router;
