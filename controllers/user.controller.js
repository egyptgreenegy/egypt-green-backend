import User from '../models/user.model.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import asyncWrapper from '../middlewares/asyncWrapper.js';
import appError from '../utils/appError.js'
export const register = asyncWrapper(
    async(req,res,next)=>{
        const user = await User.create({
            ...req.body
        });
        res.status(201).json({
            status: true,
            data: {user}
        });
        if(!user){
            return next(new appError('المستخدم غير موجود' , 400));
        }
    }
)
export const login = asyncWrapper(
    async(req,res,next)=>{
        const {email,password} = req.body;
        if(!email || !password){
            return next(new appError('Please provide email and password', 400));
        }
        const user = await User.findOne({email}).select('+password');
        
        if(!user || ! password == user.password ){
            return next(new Error('خطا في المستخدم او كلمه المرور', 401));
        }
        const token = await jwt.sign({id: user._id},process.env.JWT_SECRET,{
            expiresIn: process.env.JWT_EXPIRE
        });
        res.status(200).json({
            status: true,
            message:'تم تسجيل الدخول بنجاح',
            data:{
                user,
                token
            }
        });
    }
);