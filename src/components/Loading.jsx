import './Loading.css'

function Loading({ label }) {
  return (
    <div className="loading-container">
      <div className="loading-spinner" />
      <p>Loading data from Google Sheets{label ? ` for ${label}` : ''}...</p>
    </div>
  )
}

export default Loading
