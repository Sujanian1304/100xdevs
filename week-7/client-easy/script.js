// write your code here 
const express=require("express");
const jwt=require("jsonwebtoken");
const secretkey="ilovevan";
const mongoose=require("mongoose");
const app=express();
mongoose.connect("mongodb+srv://piyush1304kumar:R2AXPWhWTQpV2v3i@cluster0.tl8runz.mongodb.net/courseSellingApp")
app.use(express.json());
const {userRouter}=require("./routes/user");
const {courseRouter}=require("./routes/course");
const {adminRouter}=require("./routes/admin")

app.use("/api/v1/user",userRouter);
app.use("/api/v1/course",courseRouter);

app.use("/api/v1/admin",adminRouter);

app.listen(3000);