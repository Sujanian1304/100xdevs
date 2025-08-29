const { Router }=require("express");
const adminRouter=Router();
const { Adminmodel, coursemodel }=require("../db");
const bcrypt=require("bcrypt");
const {z} =require("zod");
const jwt=require("jsonwebtoken");
const {secretkey_admin}=require("../configure");
const { adminMiddleware }=require("../middleware/admin");

adminRouter.post("/signup",async (req,res)=>{
    const reqbody=z.object({
        email: z.string().min(3).max(100).email(),
        firstname:z.string(),
        lastname:z.string(),
        password:z.string().min(3).max(100)
    })
    const parsedBody=reqbody.safeParse(req.body);
    if(!parsedBody.success){
        res.status(404).json({message:"invalid cred"});
        return
    }
    const email=req.body.email;
    const firstname=req.body.firstname;
    const lastname=req.body.lastname;
    const password=req.body.password;
    const hashedpassword= await bcrypt.hash(password,5)
    await Adminmodel.create({
        firstname:firstname,
        lastname:lastname,
        email:email,
        password:hashedpassword
    })
    res.status(200).json({message:"you are signed up"});
})


adminRouter.post("/signin", async (req,res)=>{
    const reqbody=z.object({
        email: z.string().min(3).max(100).email(),
        password:z.string().min(3).max(100)
    })
    const parsedBody=reqbody.safeParse(req.body);
    if(!parsedBody.success){
        res.status(404).json({message:"invalid cred"});
        return
    }
    const email=req.body.email;
    const password=req.body.password;
    const user=await Adminmodel.findOne({
          email:email
    })
    const response=await bcrypt.compare(password,user.password);
    if(response){
          const token=jwt.sign({id:user._id.toString()},secretkey_admin);
          res.json({token:token});
    }else{
        res.status(404).json({message:"wrong password"});
    }
})

adminRouter.post("/createCourse",adminMiddleware,async(req,res)=>{
    const adminId=req.userId;
    const { title,description,imageurl,price }=req.body;
    const course=await coursemodel.create({
        title:title,
        description:description,
        imageurl:imageurl,
        price:price,
        creatorId:adminId

    })
    res.json({message:"course created",courseId:course._id});
    
})
adminRouter.put("/Course",adminMiddleware,async(req,res)=>{
    const adminId=req.userId;
    const { title,description,imageurl,price,courseId }=req.body;
    const course=await coursemodel.updateOne({_id:courseId,creatorId:adminId},{
        title:title,
        description:description,
        imageurl:imageurl,
        price:price,
        creatorId:adminId

    })
    res.json({message:"course created",courseId:course._id});
    
})

adminRouter.post("/course/bulk",adminMiddleware,async (req,res)=>{
    const adminId=req.userId;
    const courses=await coursemodel.find({
        creatorId:adminId
    })
    res.json({message:"course created",courses});
})

module.exports={
    adminRouter
}