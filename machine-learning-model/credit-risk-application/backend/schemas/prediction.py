
from pydantic import BaseModel, Field, ConfigDict


class CreditRiskInput(BaseModel):

    model_config = ConfigDict(
        str_strip_whitespace=True
    )

    person_age: int = Field(gt=17, lt=100)

    person_income: float = Field(gt=0)

    home_ownership: str = Field(min_length=1)

    employment_length_years: float = Field(ge=0)

    loan_purpose: str = Field(min_length=1)

    loan_grade: str = Field(min_length=1)

    loan_amount: float = Field(gt=0)

    loan_interest_rate: float = Field(gt=0, le=100)

    loan_income_ratio: float = Field(ge=0)

    has_prior_default: int = Field(ge=0, le=1)

    credit_history_length_years: int = Field(ge=0)


class PredictionResponse(BaseModel):

    prediction: int

    risk_status: str

    default_probability: float
