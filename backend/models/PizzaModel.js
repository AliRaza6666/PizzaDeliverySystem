const mongoose=require("mongoose")

const pizzaSchema=new mongoose.Schema({
    name:String,
    img:String
})
const Pizza=mongoose.model("Pizza",pizzaSchema)
module.exports=Pizza