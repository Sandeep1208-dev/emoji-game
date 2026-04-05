import './index.css'

const NavBar = ({score, topScore, isGameOver}) => (
  <nav className="nav-container">
    <div className="nav-logo-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
        alt="emoji logo"
        className="nav-logo"
      />
      <h1 className="nav-title">Emoji Game</h1>
    </div>
    {!isGameOver && (
      <div className="nav-score-container">
        <p className="nav-score">Score: {score}</p>
        <p className="nav-score">Top Score: {topScore}</p>
      </div>
    )}
  </nav>
)

export default NavBar
