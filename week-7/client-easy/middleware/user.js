const jwt =require("jsonwebtoken");
const { secretkey_user }=require("../configure");

function userMiddleware(req,res,next){
    const token=req.headers.token;
     const response=jwt.verify(token,secretkey_user);
     if(response){
        req.body.userId=response.id;
        next();
     }else{
        res.status(403).json({message:"invalid token"});
     }
}
module.exports={
    userMiddleware,
}