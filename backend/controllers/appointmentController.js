import Appointment from "../models/appointmentModel.js";

export const bookAppointment = async (req, res) => {
  try {
    const { doctor_id, appointment_date, appointment_time } = req.body;

    const existing = await Appointment.findOne({
      where: { doctor_id, appointment_date, appointment_time },
    });

    if (existing) {
      return res
        .status(400)
        .json({ message: "Doctor is already booked for this time." });
    }

    const appointment = await Appointment.create(req.body);
    res.status(201).json({ status: "success", data: { appointment } });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getAppointments = async (req, res) => {
  const appointments = await Appointment.findAll();
  res.status(200).json({ data: { appointments } });
};
