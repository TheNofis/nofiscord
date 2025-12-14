import express from "express";
import authMiddleware from "../../middlewares/authMiddleware";
import { UserController } from "./user.controller";

const router = express.Router();
const controller = new UserController();

router.get("/status", authMiddleware, controller.getStatus);
router.put("/status", authMiddleware, controller.updateStatus);

export default router;

