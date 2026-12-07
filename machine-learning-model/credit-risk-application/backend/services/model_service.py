
import pickle
import pandas as pd

from pathlib import Path


# Locate saved model and training columns
BASE_DIR = Path(__file__).resolve().parent.parent

MODEL_PATH = BASE_DIR / "models" / "loan_default_model.pkl"
COLUMNS_PATH = BASE_DIR / "models" / "training_columns.pkl"


# Load model
def load_model():

    if not MODEL_PATH.exists():
        raise FileNotFoundError(
            f"Model not found: {MODEL_PATH}"
        )

    with open(MODEL_PATH, "rb") as file:
        model = pickle.load(file)

    print("XGBoost model loaded successfully!")

    return model


# Load training columns
def load_training_columns():

    if not COLUMNS_PATH.exists():
        raise FileNotFoundError(
            f"Training columns not found: {COLUMNS_PATH}"
        )

    with open(COLUMNS_PATH, "rb") as file:
        columns = pickle.load(file)

    print("Training columns loaded successfully!")

    return columns


# Initialise model and training columns
credit_risk_model = load_model()
training_columns = load_training_columns()


# Prediction service
def predict_credit_risk(applicant_data: dict):

    # Convert applicant information into DataFrame
    input_df = pd.DataFrame([applicant_data])

    # Apply the same one-hot encoding used during training
    input_df = pd.get_dummies(
        input_df,
        columns=[
            "home_ownership",
            "loan_purpose",
            "loan_grade"
        ],
        dtype=int
    )

    # Match the exact columns and order used during training
    input_df = input_df.reindex(
        columns=training_columns,
        fill_value=0
    )

    # Generate prediction
    prediction = int(
        credit_risk_model.predict(input_df)[0]
    )

    # Generate class probabilities
    probabilities = credit_risk_model.predict_proba(input_df)[0]

    # Identify the default class (1)
    classes = list(credit_risk_model.classes_)

    default_class_index = classes.index(1)

    default_probability = float(
        probabilities[default_class_index]
    )

    # Interpret prediction
    risk_status = (
        "Default Risk"
        if prediction == 1
        else "Non-Default Risk"
    )

    return {
        "prediction": prediction,
        "risk_status": risk_status,
        "default_probability": default_probability
    }
