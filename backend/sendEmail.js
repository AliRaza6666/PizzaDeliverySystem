const nodemailer=require("nodemailer")


const sendEmail=async(to,subject,text)=>{
    try{
        const transporter=nodemailer.createTransport({
            service:"gmail",
            auth:{
                user:process.env.USER,
                pass:process.env.PASSWORD
            }
        })
            await transporter.sendMail({
                from:process.env.USER,
                to,
                subject,
                text
            })
    console.log("email send successfully")

    }
    catch(error){
      console.log("Email failed",error)
    }

}
module.exports=sendEmail