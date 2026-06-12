// Write your code here
import './index.css'

const MatchCard = props => {
  const {matchDetails} = props
  const {competingTeamLogo, competingTeam, result, matchStatus} = matchDetails
  const statusColor = matchStatus === 'Won' ? 'status-won' : 'status-lost'

  return (
    <li className="match-item">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="competing-logo"
      />
      <p className="competing-name">{competingTeam}</p>
      <p className="result">{result}</p>
      <p className={`status ${statusColor}`}>{matchStatus}</p>
    </li>
  )
}

export default MatchCard
