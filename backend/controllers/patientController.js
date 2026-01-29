import Patient from '../models/patientModel.js';

// Register New Patient
export const registerPatient = async (req, res) => {
  try {
    const patient = await Patient.create(req.body);
    res.status(201).json({ status: 'success', data: { patient } });
  } catch (error) {
    res.status(400).json({ status: 'fail', message: error.message });
  }
};

// View All Patients
export const getAllPatients = async (req, res) => {
  try {
    const patients = await Patient.findAll();
    res.status(200).json({ status: 'success', results: patients.length, data: { patients } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};