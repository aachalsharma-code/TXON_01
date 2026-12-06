import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestClassifier, IsolationForest

# Load the supplied AI4I dataset
df = pd.read_csv("ai4i2020.csv")

# Same predictive features used in the supplied notebook:
# Type + Air temperature + Process temperature + Rotational speed + Torque + Tool wear
features = [
    "Type",
    "Air temperature [K]",
    "Process temperature [K]",
    "Rotational speed [rpm]",
    "Torque [Nm]",
    "Tool wear [min]"
]
target = "Machine failure"

X = df[features].copy()
y = df[target].copy()

# One-hot encode Type and keep all other numeric columns unchanged.
preprocessor = ColumnTransformer(
    transformers=[
        ("type", OneHotEncoder(handle_unknown="ignore", sparse_output=False), ["Type"])
    ],
    remainder="passthrough"
)

X_encoded = preprocessor.fit_transform(X)
feature_names = list(preprocessor.get_feature_names_out())

X_train, X_test, y_train, y_test = train_test_split(
    X_encoded,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

# Random Forest classifier matching the supplied project approach.
rf_model = RandomForestClassifier(
    n_estimators=200,
    random_state=42,
    class_weight="balanced"
)
rf_model.fit(X_train, y_train)

# Isolation Forest for anomaly detection.
iso_model = IsolationForest(
    contamination=0.05,
    random_state=42
)
iso_model.fit(X_encoded)

joblib.dump(rf_model, "predictive_maintenance_model.pkl")
joblib.dump(preprocessor, "preprocessor.pkl")
joblib.dump(feature_names, "model_features.pkl")
joblib.dump(iso_model, "isolation_forest_model.pkl")

print("Models saved successfully.")
print("Files:")
print("  predictive_maintenance_model.pkl")
print("  preprocessor.pkl")
print("  model_features.pkl")
print("  isolation_forest_model.pkl")
