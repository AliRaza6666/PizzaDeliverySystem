const mongoose=require("mongoose")

const cheezeSchema=new mongoose.Schema({
    name:String,
    img:String
})

const Cheeze=mongoose.model("Cheeze",cheezeSchema)
module.exports=Cheeze