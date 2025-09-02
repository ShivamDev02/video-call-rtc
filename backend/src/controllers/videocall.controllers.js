import { asyncHandler } from "../utils/asynchandeler.js";


export const createCall = asyncHandler(async (req, res) => {
  const { callId, offer } = req.body;
  if (!callId || !offer) throw new ApiError(400, "callId and offer required");

  let call = await VideoCall.findOne({ callId });
  if (!call) {
    call = new VideoCall({ callId, offer, iceCandidates: [] });
  } else {
    call.offer = offer;
  }
  await call.save();

  return res.status(201).json({ success: true, call });
});




export const callOffer = asyncHandler(async (req, res) => {
const callId = req.params.callId;
const call = await VideoCall.findOne({ callId }).select("offer");
if (call && call.offer) return res.json({ offer: call.offer });
return res.status(404).json({ error: "Offer not found" });
});


export const sendAnswer = asyncHandler(async (req, res) => {
const { callId, answer } = req.body;
if (!callId || !answer) throw new ApiError(400, "callId and answer required");


const call = await VideoCall.findOne({ callId });
if (!call) throw new ApiError(404, "Call not found");
call.answer = answer;
await call.save();
return res.json({ success: true });
});


export const getAnswer = asyncHandler(async (req, res) => {
const callId = req.params.callId;
const call = await VideoCall.findOne({ callId }).select("answer");
if (call && call.answer) return res.json({ answer: call.answer });
return res.status(404).json({ error: "Answer not found" });
});


export const sendIce = asyncHandler(async (req, res) => {
const { callId, candidate } = req.body;
if (!callId || !candidate) throw new ApiError(400, "callId and candidate required");


const call = await VideoCall.findOneAndUpdate(
{ callId },
{ $push: { iceCandidates: candidate } },
{ new: true, upsert: true }
);
return res.json({ success: true });
});


export const getIce = asyncHandler(async (req, res) => {
const callId = req.params.callId;
const call = await VideoCall.findOne({ callId }).select("iceCandidates");
return res.json({ iceCandidates: call?.iceCandidates || [] });
});

