const { default: mongoose } = require("mongoose")
const moongoose=require("mongoose")

const userSchema=new mongoose.Schema({
    name:String,
    password:String
})

const User=mongoose.model("User",userSchema)
module.exports=User