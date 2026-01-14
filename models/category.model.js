import mongoose from "mongoose";

export const categorySchema = new mongoose.Schema({
    name: {
    type: {
        ar: { type: String, },
        en: { type: String, },
        fr: { type: String, },
    },
    required: true,
    unique: true,  // Note: unique on nested fields might not work as expected; consider indexing strategy
    },
    description: {
    type: {
            ar: { type: String, },
            en: { type: String, },
            fr: { type: String, },
        },
    },
    imageUrl:{
    type:String,
    required:false
}
}, { timestamps: true });
export const Category = mongoose.model('Category', categorySchema);