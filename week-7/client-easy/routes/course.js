const { Router }=require("express");
const courseRouter=Router();

const {courseModel}=require("../db");
courseRouter.get("/preview",(req,res)=>{
    
})

courseRouter.post("/purchase",(req,res)=>{
    
})

module.exports={
    courseRouter
}