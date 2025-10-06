import { Router } from "express";
import { getMessages, postMessage } from "../controllers/messageController";

const router = Router();

router.post("/", postMessage);

router.get("/", getMessages);

export default router;
