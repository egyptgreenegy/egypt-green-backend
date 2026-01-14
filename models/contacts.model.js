import mongoose from "mongoose";

export const contacScehma = new mongoose.Schema({
    name:{
        type: String,
        required: [true, "Name is required"],
    },
    email: {
        type: String,
        required: [true, "Email is required"],
    },
    message: {
        type: String,
    },
    phone: {
        type: String,
    },
    subject: {
        type: String,
    }
}, { timestamps: true });
export const Contact = mongoose.model('Contact', contacScehma);