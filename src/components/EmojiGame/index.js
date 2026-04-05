import {Component} from 'react'
import NavBar from '../NavBar'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'
import './index.css'

class EmojiGame extends Component {
  state = {
    clickedEmojiIds: [],
    topScore: 0,
    isGameOver: false,
    isWon: false,
  }

  onClickEmoji = id => {
    const {clickedEmojiIds, topScore} = this.state
    const {emojisList} = this.props
    const isAlreadyClicked = clickedEmojiIds.includes(id)

    if (isAlreadyClicked) {
      const currentScore = clickedEmojiIds.length
      this.setState({
        isGameOver: true,
        isWon: false,
        topScore: currentScore > topScore ? currentScore : topScore,
      })
    } else {
      const newClickedEmojiIds = [...clickedEmojiIds, id]
      const isWon = newClickedEmojiIds.length === emojisList.length
      const currentScore = newClickedEmojiIds.length

      if (isWon) {
        this.setState({
          clickedEmojiIds: newClickedEmojiIds,
          isGameOver: true,
          isWon: true,
          topScore: currentScore > topScore ? currentScore : topScore,
        })
      } else {
        this.setState({clickedEmojiIds: newClickedEmojiIds})
      }
    }
  }

  onPlayAgain = () => {
    this.setState({
      clickedEmojiIds: [],
      isGameOver: false,
      isWon: false,
    })
  }

  getShuffledEmojis = () => {
    const {emojisList} = this.props
    return [...emojisList].sort(() => Math.random() - 0.5)
  }

  render() {
    const {clickedEmojiIds, topScore, isGameOver, isWon} = this.state
    const score = clickedEmojiIds.length

    return (
      <div className="game-container">
        <NavBar score={score} topScore={topScore} isGameOver={isGameOver} />
        {isGameOver ? (
          <WinOrLoseCard
            isWon={isWon}
            score={score}
            topScore={topScore}
            onPlayAgain={this.onPlayAgain}
          />
        ) : (
          <ul className="emoji-list">
            {this.getShuffledEmojis().map(emoji => (
              <EmojiCard
                key={emoji.id}
                emojiDetails={emoji}
                onClickEmoji={this.onClickEmoji}
              />
            ))}
          </ul>
        )}
      </div>
    )
  }
}

export default EmojiGame
