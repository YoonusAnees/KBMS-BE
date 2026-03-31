import Payment from "../models/Payment.js";

export const createPaymentRecord = async ({ userName, amount, paidBy, note, createdBy }) => {
  const payment = await Payment.create({
    userName,
    amount,
    paidBy,
    note,
    createdBy
  });

  return payment;
};

export const getAllPaymentsData = async () => {
  const payments = await Payment.find()
    .populate("createdBy", "name email role")
    .sort({ createdAt: -1 });

  const totalAmount = payments.reduce((sum, item) => sum + item.amount, 0);

  const grouped = {};
  for (const item of payments) {
    if (!grouped[item.userName]) {
      grouped[item.userName] = 0;
    }
    grouped[item.userName] += item.amount;
  }

  const leaderboard = Object.entries(grouped)
    .map(([userName, total]) => ({ userName, total }))
    .sort((a, b) => b.total - a.total);

  return {
    totalAmount,
    totalRecords: payments.length,
    leaderboard,
    payments
  };
};