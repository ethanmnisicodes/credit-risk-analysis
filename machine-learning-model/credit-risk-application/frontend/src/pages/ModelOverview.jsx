import './ModelOverview.css'

function ModelOverview() {
  const metrics = [
    { label: 'Accuracy', value: '93.17%', description: 'Overall model accuracy' },
    { label: 'Precision (Default)', value: '95%', description: 'Correct default predictions' },
    { label: 'Recall (Default)', value: '73%', description: 'Defaults successfully identified' },
    { label: 'F1-Score (Default)', value: '82%', description: 'Precision and recall balance' },
  ]

  const classificationReport = [
    {
      className: 'No Default',
      precision: '0.93',
      recall: '0.99',
      f1Score: '0.96',
      support: '5,095',
    },
    {
      className: 'Default',
      precision: '0.95',
      recall: '0.73',
      f1Score: '0.82',
      support: '1,422',
    },
    {
      className: 'Macro Average',
      precision: '0.94',
      recall: '0.86',
      f1Score: '0.89',
      support: '6,517',
    },
    {
      className: 'Weighted Average',
      precision: '0.93',
      recall: '0.93',
      f1Score: '0.93',
      support: '6,517',
    },
  ]

  return (
    <div className="model-overview">

      <div className="model-header">
        <div>
          <span className="section-eyebrow">MODEL INTELLIGENCE / 01</span>
          <h1>Model Overview</h1>
          <p className="model-description">
            Performance metrics and evaluation results for the XGBoost
            credit risk classification model.
          </p>
        </div>

        <div className="model-status">
          <span className="status-indicator"></span>
          Model Evaluated
        </div>
      </div>

      <div className="model-divider"></div>

      <section className="performance-section">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">PERFORMANCE</span>
            <h2>Model Performance</h2>
          </div>
          <span className="section-caption">Test Dataset · 6,517 Records</span>
        </div>

        <div className="metrics-grid">
          {metrics.map((metric, index) => (
            <div className="metric-card" key={metric.label}>
              <span className="metric-number">0{index + 1}</span>
              <h3>{metric.value}</h3>
              <p className="metric-label">{metric.label}</p>
              <p className="metric-description">{metric.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="classification-section">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">MODEL EVALUATION</span>
            <h2>Classification Report</h2>
          </div>
          <span className="section-caption">XGBoost · Test Results</span>
        </div>

        <div className="table-container">
          <table className="classification-table">
            <thead>
              <tr>
                <th>CLASS</th>
                <th>PRECISION</th>
                <th>RECALL</th>
                <th>F1-SCORE</th>
                <th>SUPPORT</th>
              </tr>
            </thead>

            <tbody>
              {classificationReport.map((row) => (
                <tr
                  key={row.className}
                  className={
                    row.className.includes('Average') ? 'average-row' : ''
                  }
                >
                  <td className="class-name">{row.className}</td>
                  <td>{row.precision}</td>
                  <td>{row.recall}</td>
                  <td>{row.f1Score}</td>
                  <td>{row.support}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="model-footer">
        <span>XGBOOST CLASSIFICATION MODEL</span>
        <span>MODEL OVERVIEW / 01</span>
      </div>

    </div>
  )
}

export default ModelOverview