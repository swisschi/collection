import './ConferenceIndex.css'

function ConferenceIndex({ conferences, onOpenConference }) {
  return (
    <main className="conference-index">
      <div className="conference-index-inner">
        <h1>SwissCHI Conference Dashboards</h1>
        <p>
          Select a conference slug to open its dashboard. Examples: <code>/chi26</code>,{' '}
          <code>/fol26</code>, <code>/dis26</code>.
        </p>

        <div className="conference-grid">
          {conferences.map((conference) => {
            const live = conference.status === 'live'

            return (
              <article key={conference.slug} className="conference-card">
                <div className="conference-card-top">
                  <h2>{conference.label}</h2>
                  <span className={`status-pill status-${conference.status}`}>
                    {live ? 'Live' : 'Planned'}
                  </span>
                </div>
                <p className="conference-description">{conference.description}</p>
                <p className="conference-path">/{conference.slug}</p>
                <a
                  className={`conference-link ${live ? '' : 'is-disabled'}`}
                  href={`/${conference.slug}`}
                  onClick={(event) => {
                    event.preventDefault()
                    onOpenConference(conference.slug)
                  }}
                >
                  {live ? 'Open dashboard' : 'Open placeholder'}
                </a>
              </article>
            )
          })}
        </div>
      </div>
    </main>
  )
}

export default ConferenceIndex
