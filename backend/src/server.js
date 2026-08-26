import "dotenv/config"
import express from "express"
import cookieParser from "cookie-parser"
import cors from "cors"
import userRoute from "./routes/user.route.js"
import habitRoute from "./routes/habit.route.js"
import checkInsRoute from "./routes/habitcheckIns.routes.js"
const app = express()
const port = process.env.PORT



// middlewares
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())
app.use(cors({origin:"http://localhost:5173",credentials:true}))

// routes
app.use("/user",userRoute)
app.use("/habit",habitRoute)
app.use("/habits",checkInsRoute)
// server
app.listen(port,()=>{
    console.log(`SERVER LISTENING ON PORT ${port}`);
})