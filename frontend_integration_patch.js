/*
  ML INTEGRATION PATCH
  Replace the old calculatePrediction(), collectDashboardData(),
  collectPredictionData(), and runPrediction() functions in script.js
  with the versions below.

  The backend is Flask at /predict.
*/

const API_URL = "/predict";

function collectFormData(prefix = "pred") {
  return {
    type: document.getElementById(prefix + "Type")?.value || "M",
    air_temperature: Number(document.getElementById(prefix + "AirTemp")?.value || 300),
    process_temperature: Number(document.getElementById(prefix + "ProcessTemp")?.value || 310),
    rpm: Number(document.getElementById(prefix + "Rpm")?.value || 1500),
    torque: Number(document.getElementById(prefix + "Torque")?.value || 40),
    tool_wear: Number(document.getElementById(prefix + "Wear")?.value || 100)
  };
}

async function getMLPrediction(data) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(data)
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Prediction request failed.");
  }

  return {
    risk: result.failure_probability,
    health: result.health_score,
    status: result.status,
    anomaly: result.anomaly,
    action: result.recommendation,
    concerns: result.concerns,
    importance: (result.importance || []).map(x => [
      x.name,
      Math.round(x.value),
      "#2563eb"
    ])
  };
}

async function runMLPrediction(page = "prediction") {
  const prefix = page === "dashboard" ? "" : "pred";
  const data = collectFormData(prefix);

  try {
    const result = await getMLPrediction(data);

    if (page === "dashboard") {
      updateDashboardPrediction(result);
    } else {
      updatePredictionPage(result);
    }
  } catch (error) {
    console.error(error);
    alert("Could not connect to the ML backend. Make sure app.py is running.");
  }
}
