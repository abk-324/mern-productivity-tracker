const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/mernDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const userSchema = new mongoose.Schema({
  name: String,
  hours: Number,
  productivity: String
});

const User = mongoose.model("User", userSchema);

// TEST route
app.get("/", (req, res) => {
  res.send("API is working 🚀");
});

// GET users
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    console.log(err);
    res.status(500).send("Error");
  }
});

// CREATE user
app.post("/api/users", async (req, res) => {
  const { name, hours } = req.body;

  let productivity;
  if (hours <= 3) productivity = "Low 😴";
  else if (hours <= 6) productivity = "Medium 🙂";
  else productivity = "High 🚀";

  const user = new User({ name, hours, productivity });
  await user.save();

  res.json(user);
});

// DELETE user
app.delete("/api/users/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});