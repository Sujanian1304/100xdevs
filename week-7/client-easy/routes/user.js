const { Router }=require("express");
const userRouter=Router();
const jwt=require("jsonwebtoken");
const {secretkey_user}=require("../configure");
const {z}= require("zod");
const bcrypt=require("bcrypt");
const {usermodel, coursemodel}=require("../db");
const { userMiddleware }=require("../middleware/user");
userRouter.post("/signup",async (req,res)=>{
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
    await usermodel.create({
        firstname:firstname,
        lastname:lastname,
        email:email,
        password:hashedpassword
    })
    res.status(200).json({message:"you are signed up"});
})
userRouter.post("/signin",async (req,res)=>{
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
        const user=await usermodel.findOne({
              email:email
        })
        const response=await bcrypt.compare(password,user.password);
        if(response){
              jwt.sign({id:user._id.toString()},secretkey_user);
              res.json({message:"you are logged in"});
        }else{
            res.status(404).json({message:"wrong password"});
        }
})
userRouter.get("/mycourse",userMiddleware,async (req,res)=>{
      const userId=req.userId;
      const courses=await coursemodel.find({
        userId:userId
      })
      res.json({message:"your course",courses});
})
module.exports={
    userRouter
}