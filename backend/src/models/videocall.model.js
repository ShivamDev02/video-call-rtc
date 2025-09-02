import mongoose from "mongoose";


const videoCallSchema = new mongoose.Schema({
callId: { type: String, required: true, index: true },
offer: { type: Object },
answer: { type: Object },
iceCandidates: { type: [Object], default: [] }
}, { timestamps: true });


export const VideoCall = mongoose.model("VideoCall", videoCallSchema);