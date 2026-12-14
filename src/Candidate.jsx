function Candidate({ candidate, isLeader, onVote, onUndo }) {
  return (
    <div
      style={{
        border: isLeader ? '3px solid green' : '1px solid gray',
        backgroundColor: isLeader ? '#e8ffe8' : 'white',
        padding: '15px',
        margin: '10px',
        borderRadius: '10px'
      }}
    >
      <h2>{candidate.image} {candidate.name}</h2>
      <p>מספר קולות: {candidate.votes}</p>

      <button onClick={() => onVote(candidate.id)}>
        הצבע
      </button>

      <button onClick={() => onUndo(candidate.id)}>
        בטל קול
      </button>
    </div>
  )
}

export default Candidate