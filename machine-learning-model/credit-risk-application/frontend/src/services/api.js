
const API_URL = 'http://127.0.0.1:8000'

export const predictCreditRisk = async (borrowerData) => {
  const response = await fetch(`${API_URL}/predict`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(borrowerData),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.detail || 'Prediction request failed')
  }

  return await response.json()
}
