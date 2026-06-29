/* eslint-disable react/prop-types */
import './Filters.css'

function Filters({
  search,
  setSearch,
  typeFilter,
  setTypeFilter,
  venueFilter,
  setVenueFilter,
  instituteFilter,
  setInstituteFilter,
  awardFilter,
  setAwardFilter
}) {
  const hasActiveFilters = search || typeFilter || venueFilter || instituteFilter || awardFilter

  if (!hasActiveFilters) return null

  return (
    <div className="active-filters">
      <span className="active-filters-label">Active filters:</span>
      {search && (
        <button 
          className="filter-chip"
          onClick={() => setSearch('')}
        >
          Search: &quot;{search}&quot;
          <span className="filter-chip-remove">×</span>
        </button>
      )}
      {typeFilter && (
        <button 
          className="filter-chip filter-chip-type"
          onClick={() => setTypeFilter('')}
        >
          {typeFilter}
          <span className="filter-chip-remove">×</span>
        </button>
      )}
      {venueFilter && (
        <button
          className="filter-chip filter-chip-venue"
          onClick={() => setVenueFilter('')}
        >
          Venue: {venueFilter}
          <span className="filter-chip-remove">×</span>
        </button>
      )}
      {instituteFilter && (
        <button 
          className="filter-chip filter-chip-institute"
          onClick={() => setInstituteFilter('')}
        >
          {instituteFilter}
          <span className="filter-chip-remove">×</span>
        </button>
      )}
      {awardFilter && (
        <button 
          className="filter-chip filter-chip-award"
          onClick={() => setAwardFilter('')}
        >
          {awardFilter.toLowerCase().includes('best paper') ? '🏆' : '🏅'} {awardFilter}
          <span className="filter-chip-remove">×</span>
        </button>
      )}
      <button 
        className="clear-all-filters"
        onClick={() => {
          setSearch('')
          setTypeFilter('')
          setVenueFilter('')
          setInstituteFilter('')
          setAwardFilter('')
        }}
      >
        Clear all
      </button>
    </div>
  )
}

export default Filters
