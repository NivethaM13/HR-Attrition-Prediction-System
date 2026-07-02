import pandas as pd
import joblib
from pathlib import Path

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report

# ==========================
# Load Dataset
# ==========================

project_root = Path(__file__).resolve().parent.parent

csv_path = (
    project_root
    / "dataset"
    / "employee_attrition.csv"
    / "WA_Fn-UseC_-HR-Employee-Attrition.csv"
)

df = pd.read_csv(csv_path)

print("✅ Dataset Loaded Successfully!")

# ==========================
# Encode Categorical Columns
# ==========================
# ==========================
# Encode Categorical Columns
# ==========================

label_encoders = {}

for column in df.columns:

    if df[column].dtype == "object" or str(df[column].dtype) == "category":

        encoder = LabelEncoder()

        df[column] = encoder.fit_transform(
            df[column].astype(str)
        )

        label_encoders[column] = encoder

# Convert any remaining non-numeric columns
for column in df.columns:
    if not pd.api.types.is_numeric_dtype(df[column]):
        df[column] = pd.factorize(df[column])[0]

# ==========================
# Features & Target
# ==========================

X = df.drop("Attrition", axis=1)
y = df["Attrition"]

# ==========================
# Train Test Split
# ==========================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
)

# ==========================
# Train Model
# ==========================

model = RandomForestClassifier(
    n_estimators=200,
    random_state=42,
)

model.fit(X_train, y_train)

# ==========================
# Prediction
# ==========================

y_pred = model.predict(X_test)

accuracy = accuracy_score(y_test, y_pred)

print("\n✅ Model Trained Successfully")
print(f"\nAccuracy: {accuracy:.2%}")

print("\nClassification Report:\n")
print(classification_report(y_test, y_pred))

# ==========================
# Save Model
# ==========================

joblib.dump(
    model,
    project_root / "ml" / "attrition_model.pkl",
)

joblib.dump(
    label_encoders,
    project_root / "ml" / "label_encoders.pkl",
)

joblib.dump(
    list(X.columns),
    project_root / "ml" / "feature_columns.pkl",
)

print("\n✅ Model Saved Successfully!")