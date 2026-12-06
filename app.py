from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import pandas as pd
import numpy as np
import joblib
from pathlib import Path

BASE = Path(__file__).resolve().parent
FRONTEND = BASE / "frontend"

app = Flask(__name__, static_folder=str(FRONTEND), static_url_path="")
CORS(app)

rf_model = joblib.load(BASE / "predictive_maintenance_model.pkl")
preprocessor = joblib.load(BASE / "preprocessor.pkl")
iso_model = joblib.load(BASE / "isolation_forest_model.pkl")

FEATURES = [
    "Type",
    "Air temperature [K]",
    "Process temperature [K]",
    "Rotational speed [rpm]",
    "Torque [Nm]",
    "Tool wear [min]"
]

def status_from_probability(prob):
    if prob < 30:
        return "Healthy"
    elif prob < 60:
        return "Warning"
    elif prob < 80:
        return "At Risk"
    return "Critical"

def recommendation_for(prob, anomaly):
    if prob >= 80:
        return "Immediate maintenance required"
    elif prob >= 60:
        return "Schedule preventive inspection"
    elif anomaly:
        return "Inspect machine for abnormal behavior"
    elif prob >= 30:
        return "Monitor machine condition"
    return "No immediate maintenance required"

def concerns_for(row, anomaly):
    concerns = []
    if row["Tool wear [min]"] > 180:
        concerns.append("High tool wear")
    if row["Torque [Nm]"] > 55:
        concerns.append("High torque")
    if row["Rotational speed [rpm]"] > 2000 or row["Rotational speed [rpm]"] < 1200:
        concerns.append("Abnormal rotational speed")
    if row["Air temperature [K]"] > 303:
        concerns.append("Elevated air temperature")
    if row["Process temperature [K]"] > 312:
        concerns.append("Elevated process temperature")
    if anomaly:
        concerns.append("Anomalous operating pattern")
    if not concerns:
        concerns.append("Parameters within expected operating range")
    return concerns

@app.get("/")
def home():
    return send_from_directory(FRONTEND, "index.html")

@app.post("/predict")
def predict():
    try:
        data = request.get_json(force=True)

        required = {
            "type", "air_temperature", "process_temperature",
            "rpm", "torque", "tool_wear"
        }
        missing = sorted(required - set(data.keys()))
        if missing:
            return jsonify({"error": f"Missing fields: {', '.join(missing)}"}), 400

        machine_type = str(data["type"]).upper()
        if machine_type not in {"L", "M", "H"}:
            return jsonify({"error": "Type must be L, M, or H."}), 400

        row = pd.DataFrame([{
            "Type": machine_type,
            "Air temperature [K]": float(data["air_temperature"]),
            "Process temperature [K]": float(data["process_temperature"]),
            "Rotational speed [rpm]": float(data["rpm"]),
            "Torque [Nm]": float(data["torque"]),
            "Tool wear [min]": float(data["tool_wear"])
        }], columns=FEATURES)

        X_encoded = preprocessor.transform(row)

        predicted_failure = int(rf_model.predict(X_encoded)[0])
        probabilities = rf_model.predict_proba(X_encoded)[0]

        # Robustly locate class 1 (failure) rather than assuming column order.
        class_list = list(rf_model.classes_)
        failure_index = class_list.index(1) if 1 in class_list else 0
        failure_probability = round(float(probabilities[failure_index]) * 100, 1)

        health_score = round(max(0.0, 100.0 - failure_probability), 1)
        status = status_from_probability(failure_probability)

        anomaly_prediction = int(iso_model.predict(X_encoded)[0])
        anomaly = anomaly_prediction == -1

        recommendation = recommendation_for(failure_probability, anomaly)
        concerns = concerns_for(row.iloc[0], anomaly)

        # Feature importance is the actual Random Forest global importance,
        # grouped back to the user-facing features.
        raw_names = list(preprocessor.get_feature_names_out())
        importances = rf_model.feature_importances_
        grouped = {
            "Type": 0.0,
            "Air Temperature": 0.0,
            "Process Temperature": 0.0,
            "Rotational Speed": 0.0,
            "Torque": 0.0,
            "Tool Wear": 0.0
        }
        for name, value in zip(raw_names, importances):
            if "Type_" in name:
                grouped["Type"] += float(value)
            elif "Air temperature" in name:
                grouped["Air Temperature"] += float(value)
            elif "Process temperature" in name:
                grouped["Process Temperature"] += float(value)
            elif "Rotational speed" in name:
                grouped["Rotational Speed"] += float(value)
            elif "Torque" in name:
                grouped["Torque"] += float(value)
            elif "Tool wear" in name:
                grouped["Tool Wear"] += float(value)

        total = sum(grouped.values()) or 1.0
        importance = [
            {"name": k, "value": round(v / total * 100, 1)}
            for k, v in grouped.items()
            if v > 0
        ]
        importance.sort(key=lambda x: x["value"], reverse=True)

        return jsonify({
            "predicted_failure": predicted_failure,
            "failure_probability": failure_probability,
            "health_score": health_score,
            "status": status,
            "anomaly": "Anomaly Detected" if anomaly else "Normal",
            "recommendation": recommendation,
            "concerns": concerns,
            "importance": importance
        })

    except Exception as exc:
        return jsonify({"error": str(exc)}), 500

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
