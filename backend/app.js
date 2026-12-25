import express from "express"
import cookieParser from "cookie-parser"
import dotEnv from "dotenv"
import dbConnect from "./config/db.js"
dotEnv.config()
import cors from "cors"
import authRouter from "./routes/auth.route.js"
import userRouter from "./routes/user.route.js"

const app = express()

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use(cookieParser())

const port = process.env.PORT || 3001

app.use('/api/auth', authRouter)
app.use('/api/user', userRouter)

app.listen(port , ()=>{
    console.log(`Server is running on:- ${port}`);
    dbConnect()
})
