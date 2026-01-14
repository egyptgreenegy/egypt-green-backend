import Product from "../models/product.model.js";
import {v2 as cloudinary} from "cloudinary";
import asyncWrapper from'../middlewares/asyncWrapper.js';
import appError from "../utils/appError.js";
cloudinary.config({ 
    cloud_name: 'dnmccauo4', 
    api_key: '893999252133434', 
    api_secret: 'L9rv7X0rqyqTG5-PVM_gadhbvyA' // Click 'View API Keys' above to copy your API secret
});
export const createProduct =asyncWrapper( async (req, res , next) => {
        const file = req.file;
        // Upload file to Cloudinary
        const result = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream((err, result) => {
                if (err) {
                    reject(new appError('Failed to upload photo', 400, 'Failed'));
                } else {
                    resolve(result);
                }
            }).end(file.buffer); // Use the buffer if you're using Multer
        });
        
        const productObj = {
            name: JSON.parse(req.body.name),
            description: JSON.parse(req.body.description),
            category:req.body.category,
            image: result.secure_url
        }
        const product = await Product.create(productObj);
        res.status(201).json({
            status:'success',
            data:product
        });
})
export const getAllProducts = asyncWrapper(async (req, res) => {
    const { category , page , limit } = req.query;
    let filter = {};
    if (category) {
        console.log(category);
        filter.category = category;
    }
    if(!page){
        const products = await Product.find(filter)
                                        .populate('category');
        return res.status(200).json({
            status:'success',
            data:{
                products,
                pagination :{
                    currentPage: 1,
                    limit: products.length,
                    totalPages: 1,
                }
            }
        });
    } 
    const products = await Product.find(filter)
                                        .skip((page - 1) * limit || 0)
                                        .limit(limit ? parseInt(limit) : 10)
                                        .populate('category');
    res.status(200).json({
        status:'success',
        data:{
            products,
            pagination :{
                currentPage: parseInt(page) || 1,
                limit: parseInt(limit) || 10,
                totalPages: await Product.countDocuments(filter) ? Math.ceil(await Product.countDocuments(filter) / (limit ? parseInt(limit) : 10)) : 1,
            }
        }
    });
});
export const getProduct = asyncWrapper(async (req, res , next) => {
    const product = await Product.findById(req.params.id);
    if(!product){
        return next(new Error('Product not found', 404));
    }
    res.status(200).json({
        status:'success',
        data:{product}
    });
});
export const updateProduct = asyncWrapper(async (req, res , next) => {
    let img;
    if(req.file){
        const file = req.file;
        const result = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream((err, result) => {
                if (err) {
                    reject(new Error('Failed to upload photo', 500));
                } else {
                    resolve(result);
                }
            }).end(file.buffer); // Use the buffer if you're using Multer
        });
        img = result.secure_url;
    }
    const productObj = {
        ...req.body,
        image: img
    }
    const product = await Product.findByIdAndUpdate(req.params.id,productObj,{new:true,runValidators:true});
    if(!product){
        return next(new Error('Product not found', 404));
    }
    res.status(200).json({
        status:'success',
        data:{product}
    });
});

export const deleteProduct = asyncWrapper(async (req, res) => {
    const product = await Product.findByIdAndDelete(req.params.id);
    if(!product){
        return next(new Error('Product not found', 404));
    }
    res.status(204).json({
        status:'success',
        data:null
    });
});
