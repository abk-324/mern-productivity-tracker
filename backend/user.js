const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  hours: Number,
  productivity: String
});

module.exports = mongoose.model("User", userSchema);