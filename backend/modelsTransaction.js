const mongoose = require("mongoose");

const TxSchema = new mongoose.Schema({
  userId: String,
  type: String, // deposit / withdraw
  amount: Number,
  status: { type: String, default: "pending" }
});

module.exports = mongoose.model("Transaction", TxSchema);