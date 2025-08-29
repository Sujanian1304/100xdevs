const { Router }=require("express");
const courseRouter=Router();
const {userMiddleware}=require("../middleware/user");
const {coursemodel, purchasemodel}=require("../db");
courseRouter.get("/preview",async (req,res)=>{
    const courses=await coursemodel.find({});
    res.json({courses});
})

courseRouter.post("/purchase",userMiddleware,async (req,res)=>{
    const userId=req.userId;
    const courseId=req.body.courseId;
    await purchasemodel.create({
        userId:userId,
        courseId:courseId
    })
    res.json({message:"you have successfully bought the course"});
})

module.exports={
    courseRouter
}