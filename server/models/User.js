const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  uniqueId: { type: String, required: true, unique: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  dob: { type: Date, required: true },
  gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
  bloodGroup: { type: String, required: true },
  contact: { type: String, required: true },
  address: { type: String, required: true },
  role: { type: String, enum: ["doctor", "patient"], required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
