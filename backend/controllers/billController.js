// import Billing from '../models/billModel.js';

// export const createBill = async (req, res) => {
//     try {
//         const bill = await Billing.create(req.body);
//         res.status(201).json({ status: 'success', data: { bill } });
//     } catch (error) {
//         res.status(400).json({ message: error.message });
//     }
// };
import Billing from "../models/billModel.js";

export const generateBill = async (req, res) => {
  try {
    const { patient_id, appointment_id, amount, payment_method } = req.body;

    const bill = await Billing.create({
      patient_id,
      appointment_id,
      amount,
      payment_method,
      payment_status, // Default status
      bill_date: new Date(),
    });

    res.status(201).json({
      status: "success",
      data: { bill },
    });
  } catch (error) {
    res.status(400).json({
      status: "fail",
      message: error.message,
    });
  }
};

export const updatePaymentStatus = async (req, res) => {
  try {
    const bill = await Billing.findByPk(req.params.id);

    if (!bill) {
      return res.status(404).json({ message: "Bill not found" });
    }

    await bill.update({ payment_status: "Paid" });

    res.status(200).json({
      status: "success",
      message: "Payment status updated to Paid",
      data: { bill },
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getAllBills = async (req, res) => {
  try {
    const bills = await Billing.findAll();
    res.status(200).json({
      status: "success",
      results: bills.length,
      data: { bills },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
