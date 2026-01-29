import Sequelize from "sequelize";
import sequelize from "../config/database.js";
import Patient from "./patient.js";
import Doctor from "./doctor.js";
import User from "./userModel.js";
import Appointment from "./appointment.js";
import Med_history from "./med_history.js";
import Billing from "./bill.js";

const db = {
  sequelize,
  Sequelize,
  Patient,
  Doctor,
  User,
  Appointment,
  Med_history,
  Billing,
};

export default db;
