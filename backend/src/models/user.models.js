import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


const userSchema = new mongoose.Schema({
email: { type: String, required: true, unique: true, lowercase: true, trim: true },
passwordHash: { type: String, required: true },
refreshToken: { type: String }
}, { timestamps: true });


userSchema.methods.generateAccessToken = function() {
return jwt.sign({ sub: this._id, email: this.email }, process.env.JWT_ACCESS_TOKEN_SECRET, { expiresIn: process.env.ACCESS_TOKEN_EXPIRY });
}


userSchema.methods.generateRefreshToken = function() {
return jwt.sign({ sub: this._id }, process.env.JWT_REFRESH_TOKEN_SECRET, { expiresIn: process.env.REFRESH_TOKEN_EXPIRY });
}


userSchema.methods.verifyPassword = function(password) {
return bcrypt.compare(password, this.passwordHash);
}


export const User = mongoose.model("User", userSchema);