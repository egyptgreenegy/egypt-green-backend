import { v2 as cloudinary } from "cloudinary";
import asyncWrapper from "../middlewares/asyncWrapper.js";
import appError from "../utils/appError.js";
import { Article } from "../models/articles.model.js";
cloudinary.config({
  cloud_name: "dnmccauo4",
  api_key: "893999252133434",
  api_secret: "L9rv7X0rqyqTG5-PVM_gadhbvyA", // Click 'View API Keys' above to copy your API secret
});

export const createArticle = asyncWrapper(async (req, res, next) => {
  const file = req.file;
  const result = await new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream((err, result) => {
        if (err) {
          reject(new appError("Failed to upload photo", 400, "Failed"));
        } else {
          resolve(result);
        }
      })
      .end(file.buffer); // Use the buffer if you're using Multer
  });
  const articleObj = {
    title: JSON.parse(req.body.title),
    content: JSON.parse(req.body.content),
    category: JSON.parse(req.body.category) ?? null, // Assuming category is sent in the request body
    imageUrl: result.secure_url, // Store the secure URL from Cloudinary
  };
  const article = await Article.create(articleObj);
  res.status(201).json({
    status: "success",
    data: { article },
  });
});

export const getAllArticles = asyncWrapper(async (req, res, next) => {
  const articles = await Article.find();
  res.status(200).json({
    status: "success",
    data: { articles },
  });
});

export const getArticle = asyncWrapper(async (req, res, next) => {
  const article = await Article.findById(req.params.id);
  if (!article) {
    return next(new Error("Article not found", 404));
  }
  res.status(200).json({
    status: "success",
    data: { article },
  });
});
export const updateArticle = asyncWrapper(async (req, res, next) => {
  const file = req.file;
  let imageUrl;
  if (file) {
    // If a new file is uploaded, upload it to Cloudinary
    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream((err, result) => {
          if (err) {
            reject(new appError("Failed to upload photo", 400, "Failed"));
          } else {
            resolve(result);
          }
        })
        .end(file.buffer);
    });
    imageUrl = result.secure_url; // Store the secure URL from Cloudinary
  }

  const articleObj = {
    title: JSON.parse(req.body.title),
    content: JSON.parse(req.body.content),
    category: JSON.parse(req.body.category) ?? null, // Assuming category is sent in the request body

  };
  if (imageUrl) {
    articleObj.imageUrl = imageUrl; // Only update imageUrl if a new file was uploaded
  }

  const article = await Article.findByIdAndUpdate(req.params.id, articleObj, {
    new: true,
    runValidators: true,
  });

  if (!article) {
    return next(new Error("Article not found", 404));
  }

  res.status(200).json({
    status: "success",
    message: "Article updated successfully",
    data: { article },
  });
});

export const deleteArticle = asyncWrapper(async (req, res, next) => {
  const article = await Article.findByIdAndDelete(req.params.id);
  if (!article) {
    return await next(new appError("Article not found", 404));
  }
  res.status(204).json({
    status: "success",
    message:' Article deleted successfully',
    data: null,
  });
});
