
import { Routes, Route, Link } from 'react-router-dom'

import ModelOverview from './pages/ModelOverview'
import RiskAssessment from './pages/RiskAssessment'

function App() {
  return (
    <div>
      <nav>
        <Link to="/">Model Overview</Link>
        {' | '}
        <Link to="/assessment">Risk Assessment</Link>
      </nav>

      <Routes>
        <Route path="/" element={<ModelOverview />} />
        <Route path="/assessment" element={<RiskAssessment />} />
      </Routes>
    </div>
  )
}

export default App
