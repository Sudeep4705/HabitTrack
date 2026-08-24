import "dotenv/config"
import express from "express"
import cookieParser from "cookie-parser"
const app = express()
const port = process.env.PORT



// middlewares
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())


// server
app.listen(port,()=>{
    console.log(`SERVER LISTENING ON PORT ${port}`);
})