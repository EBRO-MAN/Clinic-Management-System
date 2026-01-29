import express from "express";
import {
  bookAppointment,
  getAppointments,
} from "../controllers/appointmentController.js";
import { protect, restrictTo } from "../middleware/authMiddleware.js";

const appoRouter = express.Router();
appoRouter.use(protect);

appoRouter
  .route("/")
  .get(getAppointments)
  .post(restrictTo("Admin", "Receptionist"), bookAppointment);

export default appoRouter;
