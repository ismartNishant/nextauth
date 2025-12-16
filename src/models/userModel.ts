import mongoose, { model, models } from "mongoose";

export interface IUser {
    userName: string;
    email: string;
    password: string;
    isVerified?: boolean;
    isAdmin?: boolean;
}


const userSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: [true, "Please provide a username"],
        unique: [true, "Please provide another username this already taken "]
    },
    email: {
        type: String,
        required: [true, "Please provide a email"],
        unique: [true, "This email already taken "]
    },
    password: {
        type: String,
        required: [true, "Please provide a password"],
    },

    isVerified: {
        type: Boolean,
        default: false
    },
    isAdmin: {
        type: Boolean,
        default: false
    },
   
     // FIXED FIELD NAMES
     forgotPasswordToken: String,
     forgotPasswordTokenExpiry: Date,
     verifyToken: String,
     verifyTokenExpiry: Date
})

export const User = models.User || model<IUser>("User", userSchema);