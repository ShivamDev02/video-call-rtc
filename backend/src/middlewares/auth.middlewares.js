import jwt from "jsonwebtoken";
import { ApiError } from "../utils/apierror.js";


export const verifyJwt = (req, res, next) => {
const token = req.header("Authorization")?.replace("Bearer ", "");
if (!token) return next(new ApiError(401, "Unauthorized - token missing"));


try {
const payload = jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET);
req.user = payload; // contains sub, email, iat, exp
next();
} catch (err) {
next(new ApiError(401, err.message || "Invalid token"));
}
}