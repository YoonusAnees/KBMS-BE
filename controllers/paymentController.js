import { createPaymentRecord, getAllPaymentsData } from "../services/paymentService.js";

export const addPayment = async (req, res) => {
  try {
    const { userName, amount, paidBy, note } = req.body;

    if (!userName || !amount || !paidBy) {
      return res.status(400).json({ message: "userName, amount and paidBy are required" });
    }

    const payment = await createPaymentRecord({
      userName,
      amount,
      paidBy,
      note,
      createdBy: req.user.id
    });

    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPayments = async (req, res) => {
  try {
    const data = await getAllPaymentsData();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};