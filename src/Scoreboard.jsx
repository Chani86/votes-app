function Scoreboard({ candidates, onReset }) {
  const totalVotes = candidates.reduce(
    (sum, candidate) => sum + candidate.votes,
    0
  )

  const maxVotes = Math.max(
    ...candidates.map((candidate) => candidate.votes)
  )

  const leaders = candidates.filter(
    (candidate) => candidate.votes === maxVotes
  )

  return (
    <div>
      <h2>לוח תוצאות</h2>

      <p>סך כל הקולות: {totalVotes}</p>

      {totalVotes > 0 && (
        <p>
          מובילות: {leaders.map((candidate) => candidate.name).join(', ')}
        </p>
      )}

      <button onClick={onReset}>
        אפס את כל ההצבעות
      </button>
    </div>
  )
}

export default Scoreboard