import { Router } from "express";
import { postMessage } from "../Controllers/messageController.js";

const route = Router()

route.post("/", postMessage)

export default route