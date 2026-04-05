import './index.css'

const WinOrLoseCard = ({isWon, score, topScore, onPlayAgain}) => {
  const imageUrl = isWon
    ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'
  const resultText = isWon ? 'You Won' : 'You Lose'
  const scoreLabel = isWon ? 'Best Score' : 'Score'

  return (
    <div className="win-lose-container">
      <img src={imageUrl} alt="win or lose" className="result-img" />
      <div className="result-details">
        <h1 className="result-text">{resultText}</h1>
        <p className="score-text">{scoreLabel}</p>
        <p className="score-value">{score}/12</p>
        <button className="play-again-btn" onClick={onPlayAgain} type="button">
          Play Again
        </button>
      </div>
    </div>
  )
}

export default WinOrLoseCard
