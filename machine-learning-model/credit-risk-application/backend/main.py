
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from schemas.prediction import CreditRiskInput, PredictionResponse
from services.model_service import predict_credit_risk


# Initialise FastAPI application
app = FastAPI(
    title="Credit Risk Prediction API",
    description="XGBoost Credit Default Prediction System",
    version="1.0.0"
)


# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Homepage endpoint
@app.get("/")
def home():

    return {
        "message": "Credit Risk API is running"
    }


# Health check endpoint
@app.get("/health")
def health_check():

    return {
        "status": "healthy",
        "model_loaded": True
    }


# Prediction endpoint
@app.post(
    "/predict",
    response_model=PredictionResponse
)
def predict(data: CreditRiskInput):

    try:

        # Convert Pydantic object into dictionary
        applicant_data = data.model_dump()

        # Generate prediction
        result = predict_credit_risk(applicant_data)

        return result

    except Exception as error:

        raise HTTPException(
            status_code=500,
            detail=str(error)
        )
