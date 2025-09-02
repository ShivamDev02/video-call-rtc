import dotenv from "dotenv";
dotenv.config();


import connectDB from "./db/index.js";
import { server } from "./app.js";


const PORT = process.env.PORT || 5000;


connectDB()
.then(() => {
server.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
})
.catch((err) => {
console.error("Failed to start server:", err);
});