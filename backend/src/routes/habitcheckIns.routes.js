import express from "express";
import { PrismaClient } from "@prisma/client";
import verifyUser from "../middlewares/verifyuser.middleware.js";
const prisma = new PrismaClient();
const router = express.Router();

router.post("/:habitId/check-ins", verifyUser, async (req, res) => {
  try {
    const { localDate } = req.body;
    const date = new Date(localDate);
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

    const currentLocalDateTime = new Intl.DateTimeFormat("en-GB",{
      timeZone:userTimezone.timezone,
    }).format(now)

    console.log(currentLocalDateTime);
    

    console.log(userTimezone);
    const IsUser = await prisma.habit.findFirst({
      where: {
        userId: userid,
        id: habitid,
      },
    });
    if (!IsUser) {
      return res.status(403).json({ message: "Forbidden" });
    }
  } catch (error) {
    console.log(error);
    
    return res.status(400).json(error);
  }
});

export default router;
