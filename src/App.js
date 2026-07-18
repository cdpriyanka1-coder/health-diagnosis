import React, { useState } from "react";

export default function App() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    temperature: "",
    heartRate: "",
    bp: "",
    oxygen: "",
    symptoms: "",
    lifestyle: "",
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const fields = [
    { key: "name", question: "👋 What's your name?" },
    { key: "age", question: "🎂 How old are you?" },
    { key: "gender", question: "🚻 Your gender?" },
    { key: "temperature", question: "🌡️ What's your body temperature (°F)?" },
    { key: "heartRate", question: "💓 Heart rate (bpm)?" },
    { key: "bp", question: "🩸 Blood pressure (e.g. 120/80)?" },
    { key: "oxygen", question: "🫁 Oxygen level (%)?" },
    { key: "symptoms", question: "🤧 Describe your symptoms..." },
    { key: "lifestyle", question: "🏃‍♀️ How's your lifestyle?" },
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [fields[step].key]: e.target.value });
  };

  const nextStep = () => {
    if (step < fields.length - 1) setStep(step + 1);
    else analyzeHealth();
  };

  const analyzeHealth = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      setResult({ error: "⚠️ Server error. Please try again." });
    }
    setLoading(false);
  };

  const restart = () => {
    setStep(0);
    setResult(null);
    setFormData({
      name: "",
      age: "",
      gender: "",
      temperature: "",
      heartRate: "",
      bp: "",
      oxygen: "",
      symptoms: "",
      lifestyle: "",
    });
  };

  // If we got result, show dashboard
  if (result) {
    const healthScore = result.healthScore || 0;
    const color =
      healthScore > 75 ? "#00e676" : healthScore > 50 ? "#ffca28" : "#ef5350";

    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <h1 style={styles.heading}>🏥 Health Diagnosis Result</h1>
          <div style={styles.gaugeBox}>
            <div
              style={{
                ...styles.gaugeCircle,
                background: `conic-gradient(${color} ${healthScore * 3.6}deg, #eee 0deg)`,
              }}
            >
              <div style={styles.gaugeInner}>{healthScore}%</div>
            </div>
            <p style={styles.statusText}>
              {healthScore > 75
                ? "✨ Excellent Health!"
                : healthScore > 50
                ? "⚠️ Moderate Condition"
                : "🚨 Needs Attention"}
            </p>
          </div>
          <p style={styles.diagnosis}>{result.diagnosis}</p>
          <button style={styles.button} onClick={restart}>
            🔁 Try Again
          </button>
        </div>
      </div>
    );
  }

  // If still answering questions
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>{fields[step].question}</h2>
        <input
          style={styles.input}
          value={formData[fields[step].key]}
          onChange={handleChange}
          placeholder="Type your answer..."
        />
        <div style={styles.progressBarOuter}>
          <div
            style={{
              ...styles.progressBarInner,
              width: `${((step + 1) / fields.length) * 100}%`,
            }}
          />
        </div>
        <button
          style={styles.button}
          onClick={nextStep}
          disabled={loading || !formData[fields[step].key]}
        >
          {step === fields.length - 1 ? "🩺 Analyze Health" : "Next ➡️"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    background:
      "linear-gradient(135deg, #74ebd5 0%, #9face6 100%)",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Poppins', sans-serif",
  },
  card: {
    background: "white",
    borderRadius: "20px",
    padding: "40px 35px",
    textAlign: "center",
    width: "360px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
    animation: "fadeIn 0.4s ease",
  },
  heading: {
    marginBottom: "25px",
    color: "#2b2b52",
  },
  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "2px solid #ccc",
    outline: "none",
    fontSize: "16px",
  },
  button: {
    marginTop: "25px",
    background: "linear-gradient(to right, #667eea, #764ba2)",
    border: "none",
    color: "white",
    padding: "12px 30px",
    borderRadius: "12px",
    cursor: "pointer",
    fontSize: "16px",
    transition: "transform 0.2s",
  },
  progressBarOuter: {
    height: "8px",
    background: "#eee",
    borderRadius: "8px",
    marginTop: "20px",
  },
  progressBarInner: {
    height: "8px",
    background: "linear-gradient(to right, #00c6ff, #0072ff)",
    borderRadius: "8px",
    transition: "width 0.3s ease",
  },
  gaugeBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  gaugeCircle: {
    width: "160px",
    height: "160px",
    borderRadius: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: "20px",
  },
  gaugeInner: {
    background: "white",
    borderRadius: "50%",
    width: "120px",
    height: "120px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "24px",
    fontWeight: "bold",
    color: "#2b2b52",
    boxShadow: "inset 0 0 10px rgba(0,0,0,0.2)",
  },
  statusText: { fontSize: "18px", fontWeight: "bold" },
  diagnosis: {
    marginTop: "20px",
    color: "#333",
    lineHeight: "1.5",
  },
};
