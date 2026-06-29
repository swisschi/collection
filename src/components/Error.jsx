/* eslint-disable react/prop-types */
import './Error.css'

function Error({ message, conference, onBack }) {
  const showSetupSteps = message.includes('No data source configured')

  return (
    <div className="error-container">
      <div className="error-card">
        <h2>Error loading data</h2>
        <p className="error-message">{message}</p>
        {showSetupSteps && (
          <div className="error-instructions">
            <p>Make sure to:</p>
            <ol>
              <li>Publish your Google Sheet (File → Share → Publish to web)</li>
              <li>Select CSV format</li>
              <li>Set <code>sheetCsvUrl</code> for <code>{conference?.slug}</code> in <code>src/config/conferences.js</code></li>
            </ol>
          </div>
        )}
        <button className="error-back" onClick={onBack}>Back to conference list</button>
      </div>
    </div>
  )
}

export default Error
