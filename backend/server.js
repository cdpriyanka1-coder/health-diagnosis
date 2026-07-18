const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

app.post("/analyze", (req, res) => {
  const { name, age, gender, temperature, heartRate, oxygen, bp, symptoms, lifestyle } = req.body;

  let score = 100;
  let result = "✅ You seem healthy! Keep it up!";

  const temp = parseFloat(temperature);
  const hr = parseInt(heartRate);
  const oxy = parseFloat(oxygen);
  const [sys, dia] = bp.includes("/") ? bp.split("/").map(Number) : [0, 0];

  // Simple validation
  if (!temperature || !heartRate || !oxygen || !bp) {
    return res.status(400).json({
      diagnosis: "⚠️ Missing vital information for analysis.",
      healthScore: 0,
    });
  }

  // Health logic
  if (temp > 100) {
    score -= 15;
    result = "🌡️ Fever detected. Rest and drink fluids.";
  }
  if (hr > 100) {
    score -= 10;
    result = "💓 High heart rate. Try to relax.";
  }
  if (oxy < 94) {
    score -= 25;
    result = "🫁 Low oxygen levels. Get fresh air or consult a doctor.";
  }
  if (sys > 140 || dia > 90) {
    score -= 20;
    result = "⚠️ High blood pressure detected. Monitor regularly.";
  }
  if (symptoms && symptoms.toLowerCase().includes("cough")) {
    score -= 10;
    result = "🤧 Possible cold or flu. Rest well.";
  }
  if (lifestyle && lifestyle.toLowerCase().includes("stress")) {
    score -= 5;
    result = "🧘 Stress levels high. Practice relaxation techniques.";
  }

  const motivators = [
    "💪 Keep up your healthy habits!",
    "🌼 Health is a journey, not a race.",
    "🍎 A little care every day makes a big difference.",
    "☀️ Stay positive, stay active!",
  ];
  const motivation = motivators[Math.floor(Math.random() * motivators.length)];

  res.json({
    diagnosis: `${result}\n\n${motivation}`,
    healthScore: Math.max(0, score),
  });
});

app.listen(5000, () => console.log("🚀 Server running on port 5000"));
