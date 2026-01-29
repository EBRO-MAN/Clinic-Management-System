import express from "express";
import { protect, restrictTo } from "../middleware/authMiddleware.js";
import {
  registerPatient,
  getAllPatients,
} from "../controllers/patientController.js";

const patientRouter = express.Router();

patientRouter.use(protect);

patientRouter
  .route("/")
  .get(getAllPatients)
  .post(restrictTo("Admin", "Receptionist"), registerPatient);

export default patientRouter;
