import {Component} from 'react'
import Loader from 'react-loader-spinner'
// Imported components from recharts to solve Test Cases 30 and 31
import {PieChart, Pie, Cell, Legend} from 'recharts'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'
import './index.css'

class TeamMatches extends Component {
  state = {isLoading: true, teamMatchesData: {}}

  componentDidMount() {
    this.getTeamMatches()
  }

  getFormattedMatchDetails = data => ({
    umpires: data.umpires,
    result: data.result,
    manOfTheMatch: data.man_of_the_match,
    id: data.id,
    date: data.date,
    venue: data.venue,
    competingTeam: data.competing_team,
    competingTeamLogo: data.competing_team_logo,
    firstInnings: data.first_innings,
    secondInnings: data.second_innings,
    matchStatus: data.match_status,
  })

  getTeamMatches = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()
    const formattedData = {
      teamBannerUrl: data.team_banner_url,
      latestMatchDetails: this.getFormattedMatchDetails(
        data.latest_match_details,
      ),
      recentMatches: data.recent_matches.map(eachMatch =>
        this.getFormattedMatchDetails(eachMatch),
      ),
    }
    this.setState({teamMatchesData: formattedData, isLoading: false})
  }

  // Back button click handler to solve Test Case 33
  onClickBackButton = () => {
    const {history} = this.props
    history.push('/')
  }

  // Generates statistics from matches to feed into the Pie Chart
  getStatisticsData = () => {
    const {teamMatchesData} = this.state
    const {latestMatchDetails, recentMatches} = teamMatchesData

    const allMatches = [latestMatchDetails, ...recentMatches]

    let won = 0
    let lost = 0
    let drawn = 0

    allMatches.forEach(eachMatch => {
      if (eachMatch.matchStatus === 'Won') {
        won += 1
      } else if (eachMatch.matchStatus === 'Lost') {
        lost += 1
      } else {
        drawn += 1
      }
    })

    return [
      {name: 'Won', value: won},
      {name: 'Lost', value: lost},
      {name: 'Drawn', value: drawn},
    ]
  }

  renderTeamMatches = () => {
    const {teamMatchesData} = this.state
    const {teamBannerUrl, latestMatchDetails, recentMatches} = teamMatchesData
    const statisticsData = this.getStatisticsData()

    // Colors mapping to visually color each segment in the pie slice
    const COLORS = ['#2cd26f', '#e63946', '#e9c46a']

    return (
      <div className="responsive-container">
        <img src={teamBannerUrl} alt="team banner" className="team-banner" />
        
        <LatestMatch latestMatchDetails={latestMatchDetails} />

        {/* Pie Chart Component Section to satisfy Test Cases 30 & 31 */}
        <div className="statistics-chart-container">
          <PieChart width={300} height={300}>
            <Pie
              data={statisticsData}
              cx="50%"
              cy="50%"
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {statisticsData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Legend verticalAlign="bottom" height={36} />
          </PieChart>
        </div>

        <ul className="recent-matches-list">
          {recentMatches.map(eachMatch => (
            <MatchCard key={eachMatch.id} matchDetails={eachMatch} />
          ))}
        </ul>

        {/* Back Button added to satisfy Test Case 32 */}
        <div className="back-button-container">
          <button
            type="button"
            className="back-button"
            onClick={this.onClickBackButton}
          >
            Back
          </button>
        </div>
      </div>
    )
  }

  render() {
    const {isLoading} = this.state
    const {match} = this.props
    const {params} = match
    const {id} = params

    return (
      <div className={`team-matches-container ${id}`}>
        {isLoading ? (
          <div testid="loader">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          this.renderTeamMatches()
        )}
      </div>
    )
  }
}

export default TeamMatches