/* eslint-disable react/prop-types */
import { useState } from 'react'
import { getSwissAuthorNames } from '../utils/dataUtils'
import './PaperCard.css'

function normalizeVenue(value) {
  const raw = (value || '').trim()
  if (!raw) return ''

  const lower = raw.toLowerCase()
  if (lower === 'l@s' || lower.includes('learning at scale')) return 'L@S'
  if (lower.includes('aied')) return 'AIED'
  if (lower.includes('edm')) return 'EDM'

  return raw
}

function getAllAuthorNames(allAuthors) {
  return (allAuthors || '')
    .split(',')
    .map(name => name.trim())
    .filter(Boolean)
}

function PaperCard({ paper, conferenceSlug, onAuthorClick, onInstituteClick, onTypeClick, onVenueClick, onAwardClick }) {
  const [expanded, setExpanded] = useState(false)
  const institutes = (paper['Swiss Institutes'] || '')
    .split('; ')
    .filter(Boolean)
  const venue = normalizeVenue(paper['Venue'])

  const award = (paper['Awards'] || '').trim()
  const authorsMessage = (paper["Author's Message"] || '').trim()

  const allAuthors = paper['All Authors'] || ''
  const swissNames = getSwissAuthorNames(paper['Swiss Authors'] || '')

  // Render authors with clickable Swiss author names
  const renderAuthors = () => {
    if (!allAuthors) return null

    if (conferenceSlug === 'fol26') {
      const names = getAllAuthorNames(allAuthors)
      if (names.length === 0) return allAuthors

      return names.map((name, index) => (
        <span key={name + index}>
          <button
            className="swiss-author-link"
            onClick={() => onAuthorClick?.(name)}
          >
            {name}
          </button>
          {index < names.length - 1 ? ', ' : ''}
        </span>
      ))
    }
    
    // Build a regex to split by Swiss author names
    if (swissNames.length === 0) return allAuthors
    
    const escapedNames = swissNames.map(name => 
      name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    )
    const regex = new RegExp(`(${escapedNames.join('|')})`, 'g')
    const parts = allAuthors.split(regex)
    
    return parts.map((part, index) => {
      if (swissNames.includes(part)) {
        return (
          <button
            key={index}
            className="swiss-author-link"
            onClick={() => onAuthorClick?.(part)}
          >
            {part}
          </button>
        )
      }
      return <span key={index}>{part}</span>
    })
  }

  return (
    <article className="paper-card">
      <h3>
        <a href={paper.Link} target="_blank" rel="noopener noreferrer">
          {paper.Title}
        </a>
      </h3>
      <div className="paper-meta">
        <button 
          className="tag tag-type tag-clickable"
          onClick={() => onTypeClick?.(paper.Type)}
        >
          {paper.Type}
        </button>
        {venue && (
          <button
            className="tag tag-venue tag-clickable"
            onClick={() => onVenueClick?.(venue)}
          >
            {venue}
          </button>
        )}
        {institutes.map((inst) => (
          <button 
            key={inst} 
            className="tag tag-institute tag-clickable"
            onClick={() => onInstituteClick?.(inst)}
          >
            {inst}
          </button>
        ))}
        {award && (
          <button 
            className={`tag tag-award tag-clickable ${award.toLowerCase().includes('best paper') ? 'tag-award-best' : 'tag-award-honorable'}`}
            onClick={() => onAwardClick?.(award)}
          >
            {award.toLowerCase().includes('best paper') ? '🏆' : '🏅'} {award}
          </button>
        )}
      </div>
      <div className="paper-authors">
        {renderAuthors()}
      </div>
      {authorsMessage && (
        <>
          <button 
            className="expand-toggle"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "▲ Hide Author's Message" : "▼ Author's Message"}
          </button>
          {expanded && (
            <div className="paper-expandable">
              <p>{authorsMessage}</p>
            </div>
          )}
        </>
      )}
    </article>
  )
}

export default PaperCard
