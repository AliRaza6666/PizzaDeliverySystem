const express=require("express")
const { default: mongoose } = require("mongoose")
const dotenv=require("dotenv")
const app=express()
const cors=require("cors")
app.use(cors())
const Pizza=require("./models/PizzaModel")
const Cheeze=require("./models/CheezeModel")
const Sauce=require("./models/SauceModel")
const path=require("path")
const multer=require("multer")
const User=require("./models/userModel")
const Admin = require("./models/AdminModel")
const Order = require("./models/OrderModel")
const sendEmail=require("./sendEmail")
dotenv.config()
app.use(express.json())
app.use('/images', express.static(path.join(__dirname, 'images')));
const storage=multer.diskStorage({
    destination:(req,file,cb)=>cb(null,"images"),
    filename:(req,file,cb)=>{
        const uniqueName=file.fieldname+"_"+Date.now()+path.extname(file.originalname)
        cb(null,uniqueName)
    }
})

const upload=multer({storage:storage})
mongoose.connect(process.env.MONGODB_URI).then(()=>{
    console.log("database connected")
    app.listen(process.env.PORT,()=>{console.log(`server running on PORT ${process.env.PORT}`)})
})
.catch(()=>{
    console.log("error while connecting to database")
})

app.post("/addPizza",upload.single("file"),async(req,res)=>{
    const pizzaName=req.body.name
    const imgFile=req.file.filename  //file.filename is returned by multer after saving the file the location specified in multer storage
     const newPizza=await Pizza.create({
        name:pizzaName,
        img:imgFile
     })
})
app.get("/getAllPizza",async(req,res)=>{
    try{
       const  pizzas=await Pizza.find()
        res.send(pizzas)
    }
    catch(err){
      res.send({
        status:500,
        error:"can not get pizza"
      })
    }
})

app.post("/addCheeze",upload.single("file"),async(req,res)=>{
       const Cheezename=req.body.name
       const imgFile=req.file.filename
       const newCheeze=await Cheeze.create({
        name:Cheezename,
        img:imgFile
       })
})
app.get("/getAllCheeze",async(req,res)=>{
    try{
        const cheeze=await Cheeze.find()
        res.send(cheeze)
    }
    catch(err){
        res.send({
            status:500,
            msg:"Can not get Cheeze"
        })
    }
})
app.post("/addSauce",upload.single("file"),async(req,res)=>{
     const sauceName=req.body.name
     const imgFile=req.file.filename
     const newSauce=await Sauce.create({
        name:sauceName,
        img:imgFile
         })
})

app.get("/getAllSauces",async(req,res)=>{
    try{
        const sauces=await Sauce.find()
         res.send(sauces)
    }
    catch{
        res.send({
            status:500,
            msg:"Can not get Sauces"
        })
    }
})

app.post("/createUser",async(req,res)=>{
    
    try{
    const newUser=User.create({
        name:req.body.name,
        password:req.body.password
    })   
    res.send({
        msg:"user created succcesffuly",
        data:newUser
    })

    }
    catch(err){
      res.send("err while creating user")
    }
})
app.post("/checkUser",async(req,res)=>{
    try{
         const user=await User.findOne({
            name:req.body.name,
            password:req.body.password})
         if(user){
            res.send(true)
         }
         else{
            res.send(false)
         }
    }
    catch{
        res.send("error while checking user logged in or not")
    }
})
app.post("/createAdmin",async(req,res)=>{
    
    try{
    const newUser=Admin.create({
        name:req.body.name,
        password:req.body.password
    })   
    res.send({
        msg:"Admin created succcesffuly",
        data:newUser
    })

    }
    catch(err){
      res.send("err while creating user")
    }
})
app.post("/checkAdmin",async(req,res)=>{
    try{
         const user=await Admin.findOne({
            name:req.body.name,
            password:req.body.password})
         if(user){
            res.send(true)
         }
         else{
            res.send(false)
         }
    }
    catch{
        res.send("error while checking user logged in or not")
    }
})

app.post("/createOrder",async(req,res)=>{
    try{
       const newOrder=await Order.create({
        orderId:req.body.orderId,
        name:req.body.name,
        pizza:req.body.pizza,
        sauce:req.body.sauce,
        cheeze:req.body.cheeze,
        veggies:req.body.veggies
       })
        try {
      await sendEmail(
        "BITF23M039@pucit.edu.pk", // recipient
        "New Order placed",
        `Order ID: ${req.body.orderId}`
      );
      console.log("Email sent successfully");
      res.status(200).send("email sent")
    } catch (emailError) {
      console.log("Failed to send email:", emailError);
      // You can choose whether to fail order creation or just log
      // res.status(500).send("Order created but email failed"); 
      // return;
    }
    
    }
    catch(error){
       res.status(500).send(error)
    }
})
app.get("/getAllOrders",async(req,res)=>{
    try{
         const orders=await Order.find()
         res.send(orders)
    }
    catch{
        res.send("error while fetching orders from database")
    }
})

app.patch("/updateStatus",async(req,res)=>{
    try{
        const update=await Order.updateOne(
        {orderId:req.body.orderId},
        {$set:
            {status:req.body.status}
        }
)
   res.send("order status updated successfully")
    }
    catch{
      res.send("Can not update order status")
    }
    
})
app.get("/getOrderStatus/:id",async(req,res)=>{
    try{
        const order=await Order.findOne({orderId:req.params.id})
        console.log(order)
        if(order){
            res.send(order.status)
        }
        else{
            res.send("order status can not be fectched")
        }
    }
    catch(err){
      res.status(400).send(err)
    }
})

