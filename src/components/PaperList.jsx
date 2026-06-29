import PaperCard from './PaperCard'
import './PaperList.css'

function PaperList({ papers, conferenceSlug, onAuthorClick, onInstituteClick, onTypeClick, onVenueClick, onAwardClick }) {
  return (
    <div className="paper-list">
      {papers.map((paper) => (
        <PaperCard 
          key={paper.ID} 
          paper={paper} 
          conferenceSlug={conferenceSlug}
          onAuthorClick={onAuthorClick}
          onInstituteClick={onInstituteClick}
          onTypeClick={onTypeClick}
          onVenueClick={onVenueClick}
          onAwardClick={onAwardClick}
        />
      ))}
    </div>
  )
}

export default PaperList
