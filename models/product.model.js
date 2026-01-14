import mongoose from "mongoose";
const productSchema = new mongoose.Schema({
    name: {
    type: {
        ar: { type: String, },
        en: { type: String,  },
        fr: { type: String,  },
    },
    required: true,
    unique: true,  // Note: unique on nested fields might not work as expected; consider indexing strategy
    },
    description: {
    type: {
        ar: { type: String,  },
        en: { type: String,},
        fr: { type: String, },
    },
    required: true,
    },
    image: {
        type: String,
        required: [true, "Product image is required"],
    },
    category: {
        type: String,
        ref:'Category',
        required: [true, "Product category is required"],
    },
    viewer: {
        type: Number,
        default: 0,
    },
});
const Product = mongoose.model("Product", productSchema);
export default Product;