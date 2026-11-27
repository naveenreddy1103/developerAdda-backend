const mongoose=require('mongoose');
require("dotenv").config({ override: true })

const dbConnect=async()=>{
    await mongoose.connect(
        process.env.MONGO_URI
    )
}

module.exports=dbConnect

// mongodb+srv://Nodejs:Nodejs@cluster0.r72zfn1.mongodb.net/developerAdda


