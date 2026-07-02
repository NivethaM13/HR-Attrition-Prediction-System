import pandas as pd
import joblib
from pathlib import Path

from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder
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
# Split Features & Target
# ==========================

X = df.drop("Attrition", axis=1)

y = df["Attrition"]

categorical_columns = X.select_dtypes(
    include=["object"]
).columns.tolist()

numerical_columns = X.select_dtypes(
    exclude=["object"]
).columns.tolist()


# ==========================
# Preprocessing Pipeline
# ==========================

preprocessor = ColumnTransformer(
    transformers=[
        (
            "cat",
            OneHotEncoder(handle_unknown="ignore"),
            categorical_columns,
        ),
        (
            "num",
            "passthrough",
            numerical_columns,
        ),
    ]
)

# ==========================
# Build Model Pipeline
# ==========================

pipeline = Pipeline(
    steps=[
        ("preprocessor", preprocessor),
        (
            "classifier",
            RandomForestClassifier(
                n_estimators=200,
                random_state=42,
            ),
        ),
    ]
)

# ==========================
# Train/Test Split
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

pipeline.fit(X_train, y_train)

# ==========================
# Evaluate Model
# ==========================

y_pred = pipeline.predict(X_test)

accuracy = accuracy_score(y_test, y_pred)

print("\n✅ Model Trained Successfully")
print(f"\nAccuracy: {accuracy:.2%}")

print("\nClassification Report:\n")
print(classification_report(y_test, y_pred))

# ==========================
# Save Pipeline
# ==========================

joblib.dump(
    pipeline,
    project_root / "ml" / "attrition_pipeline.pkl",
)

print("\n✅ Pipeline Saved Successfully!")