import express from "express";
import {
  generateBill,
  getAllBills,
  updatePaymentStatus,
} from "../controllers/billController.js";
import { protect, restrictTo } from "../middleware/authMiddleware.js";

const billRouter = express.Router();

billRouter.use(protect);

billRouter
  .route("/")
  .get(restrictTo("Admin", "Receptionist"), getAllBills)
  .post(restrictTo("Receptionist", "Admin"), generateBill);

billRouter
  .route("/:id")
  .patch(restrictTo("Receptionist", "Admin"), updatePaymentStatus);

export default billRouter;
