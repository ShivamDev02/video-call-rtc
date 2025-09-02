import { Router } from "express";
import {
createCall,
callOffer,
getAnswer,
sendAnswer,
getIce,
sendIce
} from "../controllers/videocall.controllers.js";
import { verifyJwt } from "../middlewares/auth.middlewares.js";


const router = Router();


router.post("/createcall", createCall);
router.get("/offer/:callId", callOffer); // no auth - public
router.post("/answer", sendAnswer);
router.get("/answer/:callId", getAnswer);
router.post("/ice-candidates", sendIce);
router.get("/ice-candidates/:callId", getIce);


export default router;

