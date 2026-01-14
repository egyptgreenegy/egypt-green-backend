import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "User name is required"],
    },
    email: {
        type: String,
        required: [true, "User email is required"],
        unique: true,
    },
    password: {
        type: String,
        required: [true, "User password is required"],
        select:false
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user",
    },
});
const User = mongoose.model("User", userSchema);
export default User;