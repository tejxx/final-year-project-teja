// index.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors"); // to allow React frontend requests
const app = express();

// Enable CORS so frontend can call backend
app.use(cors());
app.use(express.json()); // parse JSON

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/journeyDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB connected"))
.catch((err) => console.error("MongoDB connection error:", err));

// Journey model
const journeySchema = new mongoose.Schema(
  {
    title: String,
    source: String,
    destination: String,
    content: String,
    image: String,
    likeCount: { type: Number, default: 0 },
    commentCount: { type: Number, default: 0 },
    likes: { type: Array, default: [] },
    comments: { type: Array, default: [] },
  },
  { timestamps: true }
);

const Journey = mongoose.model("Journey", journeySchema);

// POST route – add a new journey
app.post("/journey", async (req, res) => {
  try {
    const newJourney = new Journey(req.body);
    const savedJourney = await newJourney.save();
    res.json({ message: "Journey added successfully", journey: savedJourney });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error adding journey" });
  }
});

// GET route – fetch all journeys
app.get("/journey", async (req, res) => {
  try {
    const journeys = await Journey.find();
    res.json(journeys); // return array of journeys
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error getting journeys" });
  }
});

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
