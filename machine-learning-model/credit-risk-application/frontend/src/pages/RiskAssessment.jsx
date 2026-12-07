import './RiskAssessment.css'

import { useState } from 'react'
import { predictCreditRisk } from '../services/api'

function RiskAssessment() {
  const [formData, setFormData] = useState({
    person_age: '',
    person_income: '',
    home_ownership: 'RENT',
    employment_length_years: '',
    loan_purpose: 'PERSONAL',
    loan_grade: 'C',
    loan_amount: '',
    loan_interest_rate: '',
    loan_income_ratio: '',
    has_prior_default: '0',
    credit_history_length_years: '',
  })

  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const loanIncomeRatio =
        Number(formData.loan_amount) / Number(formData.person_income)

      const payload = {
        person_age: Number(formData.person_age),
        person_income: Number(formData.person_income),
        home_ownership: formData.home_ownership,
        employment_length_years: Number(formData.employment_length_years),
        loan_purpose: formData.loan_purpose,
        loan_grade: formData.loan_grade,
        loan_amount: Number(formData.loan_amount),
        loan_interest_rate: Number(formData.loan_interest_rate),
        loan_income_ratio: loanIncomeRatio,
        has_prior_default: Number(formData.has_prior_default),
        credit_history_length_years: Number(
          formData.credit_history_length_years
        ),
      }

      const prediction = await predictCreditRisk(payload)

      setResult(prediction)
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="risk-assessment">

      {/* PAGE HEADER */}

      <div className="risk-header">
        <div>
          <span className="risk-eyebrow">CREDIT INTELLIGENCE / 02</span>
          <h1>Risk Assessment</h1>
          <p>
            Evaluate borrower information and generate an AI-powered
            credit default risk prediction.
          </p>
        </div>
      </div>

      <div className="risk-divider"></div>

      <form onSubmit={handleSubmit}>

        {/* PERSONAL INFORMATION */}

        <section className="risk-form-section">
          <div className="risk-section-heading">
            <div className="risk-section-number">01</div>
            <div>
              <h2>Personal Information</h2>
              <p>Basic details about the loan applicant.</p>
            </div>
          </div>

          <div className="risk-form-grid">

            <div className="risk-field">
              <label htmlFor="person_age">Age</label>
              <input
                id="person_age"
                type="number"
                name="person_age"
                placeholder="e.g. 25"
                value={formData.person_age}
                onChange={handleChange}
                min="18"
                max="99"
                required
              />
            </div>

            <div className="risk-field">
              <label htmlFor="person_income">Annual Income ($)
              </label>
              <input
                id="person_income"
                type="number"
                name="person_income"
                placeholder="e.g. 45000"
                value={formData.person_income}
                onChange={handleChange}
                min="0.01"
                step="any"
                required
              />
            </div>

            <div className="risk-field">
              <label htmlFor="home_ownership">Home Ownership</label>
              <select
                id="home_ownership"
                name="home_ownership"
                value={formData.home_ownership}
                onChange={handleChange}
              >
                <option value="MORTGAGE">Mortgage</option>
                <option value="RENT">Rent</option>
                <option value="OWN">Own</option>
                <option value="OTHER">Other</option>
              </select>
            </div>

          </div>
        </section>

        {/* EMPLOYMENT INFORMATION */}

        <section className="risk-form-section">
          <div className="risk-section-heading">
            <div className="risk-section-number">02</div>
            <div>
              <h2>Employment Information</h2>
              <p>Information regarding the applicant's employment.</p>
            </div>
          </div>

          <div className="risk-form-grid">

            <div className="risk-field">
              <label htmlFor="employment_length_years">
                Employment Length (Years)
              </label>
              <input
                id="employment_length_years"
                type="number"
                name="employment_length_years"
                placeholder="e.g. 3"
                value={formData.employment_length_years}
                onChange={handleChange}
                min="0"
                step="any"
                required
              />
            </div>

          </div>
        </section>

        {/* LOAN INFORMATION */}

        <section className="risk-form-section">
          <div className="risk-section-heading">
            <div className="risk-section-number">03</div>
            <div>
              <h2>Loan Information</h2>
              <p>Specify the requested loan details and classification.</p>
            </div>
          </div>

          <div className="risk-form-grid">

            <div className="risk-field">
              <label htmlFor="loan_purpose">Loan Purpose</label>
              <select
                id="loan_purpose"
                name="loan_purpose"
                value={formData.loan_purpose}
                onChange={handleChange}
              >
                <option value="PERSONAL">Personal</option>
                <option value="MEDICAL">Medical</option>
                <option value="EDUCATION">Education</option>
                <option value="DEBTCONSOLIDATION">Debt Consolidation</option>
                <option value="VENTURE">Venture</option>
                <option value="HOMEIMPROVEMENT">Home Improvement</option>
              </select>
            </div>

            <div className="risk-field">
              <label htmlFor="loan_grade">Loan Grade</label>
              <select
                id="loan_grade"
                name="loan_grade"
                value={formData.loan_grade}
                onChange={handleChange}
              >
                {['A', 'B', 'C', 'D', 'E', 'F', 'G'].map((grade) => (
                  <option key={grade} value={grade}>
                    Grade {grade}
                  </option>
                ))}
              </select>
            </div>

            <div className="risk-field">
              <label htmlFor="loan_amount">Loan Amount ($)</label>
              <input
                id="loan_amount"
                type="number"
                name="loan_amount"
                placeholder="e.g. 10000"
                value={formData.loan_amount}
                onChange={handleChange}
                min="0.01"
                step="any"
                required
              />
            </div>

            <div className="risk-field">
              <label htmlFor="loan_interest_rate">
                Loan Interest Rate (%)
              </label>
              <input
                id="loan_interest_rate"
                type="number"
                name="loan_interest_rate"
                placeholder="e.g. 10.5"
                value={formData.loan_interest_rate}
                onChange={handleChange}
                min="0.01"
                max="100"
                step="any"
                required
              />
            </div>

          </div>
        </section>

        {/* CREDIT HISTORY */}

        <section className="risk-form-section">
          <div className="risk-section-heading">
            <div className="risk-section-number">04</div>
            <div>
              <h2>Credit History</h2>
              <p>Previous credit behaviour and repayment history.</p>
            </div>
          </div>

          <div className="risk-form-grid">

            <div className="risk-field">
              <label htmlFor="has_prior_default">Previous Default</label>
              <select
                id="has_prior_default"
                name="has_prior_default"
                value={formData.has_prior_default}
                onChange={handleChange}
              >
                <option value="0">No</option>
                <option value="1">Yes</option>
              </select>
            </div>

            <div className="risk-field">
              <label htmlFor="credit_history_length_years">
                Credit History Length (Years)
              </label>
              <input
                id="credit_history_length_years"
                type="number"
                name="credit_history_length_years"
                placeholder="e.g. 5"
                value={formData.credit_history_length_years}
                onChange={handleChange}
                min="0"
                step="any"
                required
              />
            </div>

          </div>
        </section>

        {/* SUBMIT */}

        <div className="risk-submit-section">
          <div>
            <span className="risk-submit-title">Ready to assess?</span>
            <p>Review the borrower information before generating a prediction.</p>
          </div>

          <button
            type="submit"
            className="risk-submit-button"
            disabled={loading}
          >
            {loading ? 'Processing Assessment...' : 'Generate Prediction'}
            {!loading && <span>→</span>}
          </button>
        </div>

      </form>

      {/* ERROR */}

      {error && (
        <div className="risk-error">
          <strong>Assessment Failed</strong>
          <p>{error}</p>
        </div>
      )}

      {/* PREDICTION RESULTS */}

      {result && (
        <section className="prediction-results">

          <div className="prediction-heading">
            <div>
              <span className="risk-eyebrow">ASSESSMENT COMPLETE / 03</span>
              <h2>Prediction Results</h2>
            </div>

            <span className="prediction-complete">Completed</span>
          </div>

          <div
            className={`prediction-main ${
              result.prediction === 1 ? 'prediction-default' : 'prediction-safe'
            }`}
          >
            <span className="prediction-label">MODEL CLASSIFICATION</span>

            <h3>
              {result.prediction === 1 ? 'Default Risk' : 'Non-Default'}
            </h3>

            <p>
              {result.prediction === 1
                ? 'The model has identified this borrower as having an elevated likelihood of default.'
                : 'The model has classified this borrower as unlikely to default.'}
            </p>
          </div>

          <div className="prediction-detail-grid">

            <div className="prediction-detail-card">
              <span>Risk Status</span>
              <h3>{result.risk_status}</h3>
            </div>

            <div className="prediction-detail-card">
              <span>Default Probability</span>
              <h3>
                {(result.default_probability * 100).toFixed(2)}%
              </h3>
            </div>

          </div>

          <div className="prediction-disclaimer">
            This prediction is generated by a machine learning model and
            should be considered alongside additional financial information
            and human credit assessment.
          </div>

        </section>
      )}

    </div>
  )
}

export default RiskAssessment