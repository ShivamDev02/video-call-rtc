import { User } from "../models/user.models.js";
import bcrypt from "bcryptjs";
import { ApiError } from "../utils/apierror.js";
import { ApiResponse } from "../utils/apiresponse.js";


export const register = async (req, res, next) => {
try {
const { email, password } = req.body;
if (!email || !password) throw new ApiError(400, "Email and password are required");


const exists = await User.findOne({ email });
if (exists) throw new ApiError(409, "Email already registered");


const passwordHash = await bcrypt.hash(password, 10);
const user = await User.create({ email, passwordHash });
const token = user.generateAccessToken();
// optionally create refresh token and save
const refreshToken = user.generateRefreshToken();
user.refreshToken = refreshToken;
await user.save({ validateBeforeSave: false });


return res.json({ token });
} catch (err) {
next(err);
}
}


export const login = async (req, res, next) => {
try {
const { email, password } = req.body;
if (!email || !password) throw new ApiError(400, "Email and password are required");


const user = await User.findOne({ email });
if (!user) throw new ApiError(401, "Invalid credentials");


const ok = await user.verifyPassword(password);
if (!ok) throw new ApiError(401, "Invalid credentials");


const token = user.generateAccessToken();
return res.json({ token });
} catch (err) {
next(err);
}
}