const { default: mongoose } = require("mongoose")
const moongoose=require("mongoose")
const { stringify } = require("postcss")

const orderSchema=new mongoose.Schema({
    orderId:Number,
    name:String,
    pizza:String,
    cheeze:String,
    sauce:String,
    veggies:Array,
    status:{type:String,default:"Order Recieved"}

})

const Order=mongoose.model("Order",orderSchema)
module.exports=Order