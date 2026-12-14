import { useState } from 'react'
import Candidate from './Candidate'
import Scoreboard from './Scoreboard'

function App() {
  const [candidates, setCandidates] = useState([
    { id: 1, name: 'שרה', image: '🌸', votes: 0 },
    { id: 2, name: 'רבקה', image: '⭐', votes: 0 },
    { id: 3, name: 'רחל', image: '🦋', votes: 0 },
    { id: 4, name: 'לאה', image: '💗', votes: 0 }
  ])

  const handleVote = (id) => {
    setCandidates(candidates.map((candidate) =>
      candidate.id === id
        ? { ...candidate, votes: candidate.votes + 1 }
        : candidate
    ))
  }

  const handleUndo = (id) => {
    setCandidates(candidates.map((candidate) =>
      candidate.id === id
        ? { ...candidate, votes: Math.max(0, candidate.votes - 1) }
        : candidate
    ))
  }

  const handleReset = () => {
    setCandidates(candidates.map((candidate) => ({
      ...candidate,
      votes: 0
    })))
  }

  const maxVotes = Math.max(
    ...candidates.map((candidate) => candidate.votes)
  )

  return (
    <div>
      <h1>אפליקציית הצבעות</h1>

      <Scoreboard
        candidates={candidates}
        onReset={handleReset}
      />

      {candidates.map((candidate) => (
        <Candidate
          key={candidate.id}
          candidate={candidate}
          isLeader={maxVotes > 0 && candidate.votes === maxVotes}
          onVote={handleVote}
          onUndo={handleUndo}
        />
      ))}
    </div>
  )
}

export default App