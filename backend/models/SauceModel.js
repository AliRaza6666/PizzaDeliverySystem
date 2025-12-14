const mongoose=require("mongoose")

const SauceSchema=new mongoose.Schema({
    name:String,
    img:String
})

const Sauce=mongoose.model("Sauce",SauceSchema)
module.exports=Sauce