import './index.css'

const Emojicard = ({emojiDetails, onClickEmoji}) => {
  const {id, emojiName, emojiUrl} = emojiDetails

  const handleClick = () => {
    onClickEmoji(id)
  }
  return (
    <li className="emoji-card" onClick={handleClick}>
      <button className="emoji-btn" onClick={handleClick} type="button">
        <img src={emojiUrl} alt={emojiName} className="emoji" />
      </button>
    </li>
  )
}

export default Emojicard
