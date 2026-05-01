import bcrypt from "bcrypt"
import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken"
export const signupRepo = async(data) => {
    const {name, email, password} = data;
    console.log(name,email);


    const userExist = await User.findOne({email: email.toLowerCase()});
    console.log(userExist,"exist or not")

    if(userExist){
       throw new Error("User already exist")
    }

    const hashedPass = await bcrypt.hash(password, 10);

    const res = await User.create({name, email, password: hashedPass});
    
    return res;
}

export const loginRepo = async(data) => {
    const {email, password} = data;

     const userExist = await User.findOne({email: email.toLowerCase()});

      if(!userExist){
       throw new Error("User already exist")
    }
    console.log(userExist, "here is exist");
    

    const isMatch = await bcrypt.compare(password, userExist.password);
    console.log(isMatch,"here is matcj");
    

    if(!isMatch){
        throw new Error("Invalid creadentials")
    }

    const token = await jwt.sign({name: userExist.name, emai: userExist.email, id: userExist._id},process.env.SECRET_KEY,{expiresIn: "7d"})

    console.log(token);
    
    return {
        user: {
           name: userExist.name, emai: userExist.email, id: userExist._id 
        },
        token
    }

}