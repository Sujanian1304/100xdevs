const mongoose=require("mongoose");
const Schema=mongoose.Schema;
const ObjectId=mongoose.ObjectId;

const userSchema=new Schema({
    userId: ObjectId,
    email: String,
    password: String,
    firstname: String,
    Lastname: String
})

const adminSchema=new Schema({
    userId: ObjectId,
    email: String,
    password: String,
    firstname: String,
    Lastname: String
})

const courseSchema=new Schema({
    userId: ObjectId,
    Title: String,
    description: String,
    price: Number,
    Imageurl: String,
    creatorId: ObjectId
})

const purchaseSchema=new Schema({
    __id: ObjectId,
    courseId: ObjectId,
    userId: ObjectId,
   
})
const usermodel=mongoose.model("user",userSchema);
const Adminmodel=mongoose.model("admin",adminSchema);
const coursemodel=mongoose.model("course",courseSchema);
const purchasemodel=mongoose.model("purchase",purchaseSchema);


module.exports={
    usermodel,
    Adminmodel,
    purchasemodel,
    coursemodel
}