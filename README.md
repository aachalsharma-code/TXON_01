# AI-Based Predictive Maintenance — Integrated Frontend + ML

## 1. Train/export the models

Put `ai4i2020.csv` in this folder and run:

```bash
python train_model.py
```

This creates:
- predictive_maintenance_model.pkl
- preprocessor.pkl
- model_features.pkl
- isolation_forest_model.pkl

## 2. Install dependencies

```bash
pip install -r requirements.txt
```

## 3. Run the web application

```bash
python app.py
```

Open:

http://127.0.0.1:5000

Do not double-click `index.html`; open the Flask URL so the frontend and API use the same server.

## Inputs used by the ML model

- Type: L / M / H
- Air Temperature [K]
- Process Temperature [K]
- Rotational Speed [rpm]
- Torque [Nm]
- Tool Wear [min]

Operating hours is NOT a feature in the supplied ML notebook/dataset, so it is not sent to the model.
