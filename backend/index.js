import express from "express";
import seedDatabase from "./seed/seed-database.js";
import bodyParser from "body-parser";
import "dotenv/config";

// import { config } from "dotenv";
// config();

import patientRouter from "./routes/patientRoute.js";
import doctorRouter from "./routes/doctorRoute.js";
import userRouter from "./routes/userRoute.js";
import appoRouter from "./routes/appointmentRoute.js";
import medHistoryRouter from "./routes/medHistoryRoute.js";
import billRouter from "./routes/billRoute.js";

// App Config
const app = express();
const port = process.env.PORT || 4000;

seedDatabase()
  .then(() => {
    console.log("\n Database ready");
  })
  .catch((err) => {
    console.error("Failed to seed database:", err);
  });

app.use(bodyParser.json());

// API endpoints
app.use("/user", userRouter);
app.use("/patient", patientRouter);
app.use("/doctor", doctorRouter);
app.use("/appointment", appoRouter);
app.use('/med-history', medHistoryRouter);
app.use('/billing', billRouter);

app.get("/", (req, res) => {
  res.send("API is working!");
});

app.listen(port, () => {
  console.log(`Server running on port: http://localhost:${port}`);
});
