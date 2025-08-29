const jwt=require("jsonwebtoken");
const { secretkey_admin }=require("../configure");

function adminMiddleware(req,res,next){
    const token=req.headers.token;
     const response=jwt.verify(token,secretkey_admin);
     if(response){
        req.body.userId=response.id;
        next();
     }else{
        res.status(403).json({message:"invalid token"});
     }
}
module.exports={
    adminMiddleware,
}