import { useEffect, useState } from 'react'
import { fetchItems } from '../api.js'
import { Page } from './Users.jsx'

const leaderboardEndpoint = `/api/leaderboard/`
const codespaceLeaderboardEndpoint = `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/leaderboard/`

function Leaderboard() {
  const [entries, setEntries] = useState([])
  const [error, setError] = useState('')
  useEffect(() => { fetchItems(leaderboardEndpoint, codespaceLeaderboardEndpoint).then(setEntries).catch((err) => setError(err.message)) }, [])
  return <Page eyebrow="Monthly challenge" title="Leaderboard" count={`${entries.length} athletes`} error={error}><div className="leaderboard">{entries.sort((a, b) => a.rank - b.rank).map((entry) => <div className="leader-row" key={entry._id}><span className="rank">{String(entry.rank).padStart(2, '0')}</span><span className="leader-name">Athlete {entry.userId?.slice?.(-4) || entry.userId}</span><strong>{entry.points} pts</strong></div>)}</div></Page>
}
export default Leaderboard