import mongoose from "mongoose";

export const articleSchema = new mongoose.Schema({
    title: {
        type: {
            ar: { type: String, required: [true, "Article title in Arabic is required"] },
            en: { type: String, required: [true, "Article title in English is required"] },
            fr: { type: String, required: [true, "Article title in French is required"] },
        },
        required: true,
        unique: true,
    },
    content: {
        type: {
            ar: { type: String, required: [true, "Article content in Arabic is required"] },
            en: { type: String, required: [true, "Article content in English is required"] },
            fr: { type: String, required: [true, "Article content in French is required"] },
        },
        required: true,
    },
    category:{
        type: {
            ar: { type: String },
            en: { type: String},
            fr: { type: String },
        },
        required: false,
    },
    imageUrl:{
        type:String,
    }
}, { timestamps: true });
export const Article = mongoose.model('Article', articleSchema);
