const { default: mongoose } = require("mongoose")
const moongoose=require("mongoose")

const adminSchema=new mongoose.Schema({
    name:String,
    password:String
})

const Admin=mongoose.model("Admin",adminSchema)
module.exports=Admin