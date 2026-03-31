import express from "express";
import { addPayment, getPayments } from "../controllers/paymentController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getPayments);
router.post("/", protect, adminOnly, addPayment);

export default router;