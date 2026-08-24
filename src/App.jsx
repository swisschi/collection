/* eslint-disable react/prop-types */
import { useState, useEffect, useMemo } from 'react'
import Header from './components/Header'
import ConferenceIndex from './components/ConferenceIndex'
import Filters from './components/Filters'
import PaperList from './components/PaperList'
import Loading from './components/Loading'
import ErrorView from './components/Error'
import { parseCSV } from './utils/dataUtils'
import { conferences, conferenceBySlug } from './config/conferences'
import './App.css'

// Parse URL hash for filter parameters
// Supports: #filter:value or #search=x&institute=y&type=z&award=w
function parseHashFilters() {
  const hash = window.location.hash.slice(1) // Remove #
  if (!hash) return {}
  
  // Support simple format: filter:value
  if (hash.startsWith('filter:')) {
    return { search: decodeURIComponent(hash.slice(7)) }
  }
  
  // Support query-string format: search=x&institute=y
  const params = new URLSearchParams(hash)
  return {
    search: params.get('search') || '',
    type: params.get('type') || '',
    venue: params.get('venue') || '',
    institute: params.get('institute') || '',
    award: params.get('award') || ''
  }
}

// Build URL hash from filter state
function buildHashFromFilters(search, type, venue, institute, award) {
  const params = new URLSearchParams()
  if (search) params.set('search', search)
  if (type) params.set('type', type)
  if (venue) params.set('venue', venue)
  if (institute) params.set('institute', institute)
  if (award) params.set('award', award)
  return params.toString()
}

function normalizeVenue(value) {
  const raw = (value || '').trim()
  if (!raw) return ''

  const lower = raw.toLowerCase()
  if (lower === 'l@s' || lower.includes('learning at scale')) return 'L@S'
  if (lower.includes('aied')) return 'AIED'
  if (lower.includes('edm')) return 'EDM'

  return raw
}

function getRoute(pathname) {
  const segments = pathname.split('/').filter(Boolean)
  if (segments.length === 0) return { type: 'index' }

  const slug = segments[0].toLowerCase()
  const conference = conferenceBySlug[slug]

  if (conference) return { type: 'conference', conference }
  return { type: 'not-found', slug }
}

function getInitialPathname() {
  const params = new URLSearchParams(window.location.search)
  const redirectedPath = params.get('redirect')

  if (!redirectedPath) {
    return window.location.pathname
  }

  const restored = new URL(redirectedPath, window.location.origin)
  const nextUrl = `${restored.pathname}${restored.search}${restored.hash}`
  window.history.replaceState(null, '', nextUrl)

  return restored.pathname
}

function ConferenceApp({ conference, onBack }) {
  const [papers, setPapers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [venueFilter, setVenueFilter] = useState('')
  const [instituteFilter, setInstituteFilter] = useState('')
  const [awardFilter, setAwardFilter] = useState('')

  useEffect(() => {
    const filters = parseHashFilters()
    setSearch(filters.search || '')
    setTypeFilter(filters.type || '')
    setVenueFilter(filters.venue || '')
    setInstituteFilter(filters.institute || '')
    setAwardFilter(filters.award || '')
  }, [conference.slug])

  useEffect(() => {
    async function loadData() {
      try {
        if (!conference.sheetCsvUrl) {
          throw new Error(
            `No data source configured for ${conference.label}. Add its sheetCsvUrl in src/config/conferences.js.`
          )
        }

        const response = await fetch(conference.sheetCsvUrl)
        if (!response.ok) throw new Error('Failed to fetch data')

        const text = await response.text()
        const data = parseCSV(text)

        // A header-only sheet is a valid empty conference; only fail when the
        // response doesn't look like the expected spreadsheet at all.
        if (data.length === 0 && !text.includes('Title')) {
          throw new Error('No data found in spreadsheet')
        }

        setPapers(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    setLoading(true)
    setError(null)
    setPapers([])
    loadData()
  }, [conference])

  // Sync filter state to URL hash
  useEffect(() => {
    const hash = buildHashFromFilters(search, typeFilter, venueFilter, instituteFilter, awardFilter)
    const newHash = hash ? `#${hash}` : ''
    if (window.location.hash !== newHash) {
      window.history.replaceState(null, '', newHash || window.location.pathname)
    }
  }, [search, typeFilter, venueFilter, instituteFilter, awardFilter])

  // Handle browser back/forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      const filters = parseHashFilters()
      setSearch(filters.search || '')
      setTypeFilter(filters.type || '')
      setVenueFilter(filters.venue || '')
      setInstituteFilter(filters.institute || '')
      setAwardFilter(filters.award || '')
    }
    
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const filteredPapers = useMemo(() => {
    return papers.filter(p => {
      const matchesSearch = !search ||
        (p.Title || '').toLowerCase().includes(search.toLowerCase()) ||
        (p['All Authors'] || '').toLowerCase().includes(search.toLowerCase()) ||
        (p.Abstract || '').toLowerCase().includes(search.toLowerCase())

      const matchesType = !typeFilter || p.Type === typeFilter
      const matchesVenue = !venueFilter || normalizeVenue(p.Venue) === venueFilter
      const matchesInstitute = !instituteFilter ||
        (p['Swiss Institutes'] || '').includes(instituteFilter)
      const matchesAward = !awardFilter ||
        (p['Awards'] || '').toLowerCase().includes(awardFilter.toLowerCase())

      return matchesSearch && matchesType && matchesVenue && matchesInstitute && matchesAward
    })
  }, [papers, search, typeFilter, venueFilter, instituteFilter, awardFilter])

  if (loading) return <Loading label={conference.label} />
  if (error) return <ErrorView message={error} conference={conference} onBack={onBack} />

  return (
    <div className="app">
      <Header conference={conference} onBack={onBack} />
      <div className="container">        
        <section className="section">
          <h2>All Contributions</h2>
          <Filters
            search={search}
            setSearch={setSearch}
            typeFilter={typeFilter}
            setTypeFilter={setTypeFilter}
            venueFilter={venueFilter}
            setVenueFilter={setVenueFilter}
            instituteFilter={instituteFilter}
            setInstituteFilter={setInstituteFilter}
            awardFilter={awardFilter}
            setAwardFilter={setAwardFilter}
          />
          <div className="papers-count">
            Showing {filteredPapers.length} contributions
          </div>
          <PaperList 
            papers={filteredPapers} 
            conferenceSlug={conference.slug}
            onAuthorClick={(author) => setSearch(author)}
            onInstituteClick={(institute) => setInstituteFilter(institute)}
            onTypeClick={(type) => setTypeFilter(type)}
            onVenueClick={(venue) => setVenueFilter(normalizeVenue(venue))}
            onAwardClick={(award) => setAwardFilter(award)}
          />
        </section>
      </div>
      
      <footer className="footer">
        Data from {conference.dataSourceLabel} &bull; Vibe-Coded by Claude and <a href='https://peachlab.inf.ethz.ch/' target="_blank" rel="noopener noreferrer">April Wang</a> with ❤️
      </footer>
    </div>
  )
}

function App() {
  const [route, setRoute] = useState(() => getRoute(getInitialPathname()))

  useEffect(() => {
    const handlePopState = () => {
      setRoute(getRoute(window.location.pathname))
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigateTo = (path) => {
    if (window.location.pathname === path) return
    window.history.pushState({}, '', path)
    window.location.hash = ''
    setRoute(getRoute(path))
  }

  if (route.type === 'index') {
    return (
      <ConferenceIndex
        conferences={conferences}
        onOpenConference={(slug) => navigateTo(`/${slug}`)}
      />
    )
  }

  if (route.type === 'not-found') {
    return (
      <div className="app">
        <ConferenceIndex
          conferences={conferences}
          onOpenConference={(slug) => navigateTo(`/${slug}`)}
        />
        <div className="route-warning">Unknown conference slug: /{route.slug}</div>
      </div>
    )
  }

  return <ConferenceApp conference={route.conference} onBack={() => navigateTo('/')} />
}

export default App
