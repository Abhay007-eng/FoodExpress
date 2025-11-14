import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import validator from "validator"


//login user

const loginUser = async (req,res) =>{
   const {email,password} = req.body;
   try {
      const user = await userModel.findOne({email});
      if (!user) {
         return res.json({success:false,message:"User doesn't exists"});
      } 
      const isMatch = await bcrypt.compare(password,user.password);
      if(!isMatch){
         return res.json({success:false,message:"Invalid Credential"})
      }
      const token = createToken(user._id);
      return res.json({success:true,token})   
   } catch (error) {
      console.log(error)
      res.json({success:false,message:"Error"})
   }
}

// const createToken = (id) => {
//     return jwt.sign({id},porcess.env.JWT_SECRET)
// }
export const createToken = (user) => {
  // Make sure process.env.JWT_SECRET exists
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined in .env");
  }

  return jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });
};

//register user

const registerUser = async (req,res) =>{
    const {name,password,email} = req.body;
    try {
        //checking if user alredy exists
     const exists = await userModel.findOne({email});  
     if (exists) {
        return res.json({success:false,message:"user already exists"})
     }
     //validatinf email formate and strong password
     if(!validator.isEmail(email)){
        return res.json({success:false,message:"please enter valid email"})
     }
     if(password.lenght<8){
        return res.json({success:false,message:"Please enter a strong password"})
     }

     //hashing user password
     const salt = await bcrypt.genSalt(10)
     const hashedPassword = await bcrypt.hash(password,salt)

     const newUser = new userModel({
        name:name,
        email:email,
        password:hashedPassword
     })

     const user = await newUser.save()
   //   const token = createToken(user._id)
   const token = createToken(user)
     res.json({success:true,token})


    } catch (error) {
        console.log(error);
        res.json({succes:false,message:error})
    } 
}


export {loginUser,registerUser}