const { json } = require('express');
const User = require ('../models/user.model');
const generatetoken = require ('../utils/tokenCreat');
const appError = require('../utils/apperror');


const register=async (req,res ,next)=>{
    try{
        const {name,email,role,password}=req.body;
        const existUser = await User.findOne({email});
        if (existUser) {
            throw appError("Email already exists", 400);
        }
        const newUser = new User({name,email,role,password});
        await newUser.save();
        const token = generatetoken({name: newUser.name,role:newUser.role,userId:newUser._id})
        res.status(201).json({message:"user created ",user: {name: newUser.name},token});
        }catch(err){
            next(err);
        }
    };
const login = async (req, res, next)=>{
    try{
        const {email,password}=req.body;
        const user = await User.findOne({email});
        if(!user)
            return res.status(401).json({error:"invalid email"});
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            throw appError("Invalid password", 401);
        }
        const token = generatetoken({name: user.name,role:user.role,id:user._id});
        res.status(200).json({message:"login Done",token,user:{name:user.name}});
    }catch(err){
        next(err);
    }   
};
module.exports={register,login};
