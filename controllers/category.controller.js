import asyncWrapper from "../middlewares/asyncWrapper.js";
import { Category } from "../models/category.model.js";
import appError from "../utils/appError.js";
export const createCategory = asyncWrapper(async (req, res, next) => {    
    const category = await Category.create(req.body);
    res.status(201).json({
        status: 'success',
        message:'تم اضافه التصنيف بنجاح',
        data: { category }
    });
});

export const getCategory = asyncWrapper(async (req, res , next) => {
    const category = await Category.findById(req.params.id);
    if(!category){
        return next(new appError('Category not found', 404));
    }
    res.status(200).json({
        status: 'success',
        message: 'تم الحصول التصنيف بنجاح',
        data: { category }
    });
});

export const updateCategory = asyncWrapper(async (req, res , next) => {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.status(200).json({
        status: 'success',
        message: 'تم تحديث التصنيف بنجاح',
        data: { category }
    });
});

export const getAllCategories = asyncWrapper(async (req, res , next) => {
    const categories = await Category.find();
    res.status(200).json({
        status: 'success',
        message: 'تم الحصول على جميع التصنيفات بنجاح',
        data: { categories }
    });
})

export const deleteCategory = asyncWrapper(async (req, res , next) => {
    const category = await Category.findByIdAndDelete(req.params.id);
    if(!category){
        return next(new appError('Category not found', 404));
    }
    res.status(204).json({
        status: 'success',
        message: 'تم حذف التصنيف بنجاح',
        data: null
    });
});