
const express=require('express');
const app=express();
const dbConnect=require('./config/database')
const cors=require('cors')

require("dotenv").config({ override: true });

const cookie=require('cookie-parser')

app.use(cors({
    origin: "http://13.51.205.235:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json()) // json middleware
app.use(cookie()) // cookie middleware


const authRouter=require('./routes/auth')
const profileRouter=require('./routes/profile')
const connectionRouter=require('./routes/connection')
const userRouter=require('./routes/user')

app.use('/',authRouter)
app.use('/',profileRouter)
app.use('/',connectionRouter)
app.use('/',userRouter)



dbConnect().then(()=>{
    console.log("database connected success");
    app.listen(process.env.PORT,()=>{
    console.log(`server start at:- localhost:${process.env.PORT}`)
})
}).catch((error)=>{
  console.error(error.message)
})

