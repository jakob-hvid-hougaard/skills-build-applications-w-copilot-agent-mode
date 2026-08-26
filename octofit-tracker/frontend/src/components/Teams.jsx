import { useEffect, useState } from 'react'
import { fetchItems } from '../api.js'
import { Page } from './Users.jsx'

function Teams() {
  const [teams, setTeams] = useState([])
  const [error, setError] = useState('')
  useEffect(() => { fetchItems('/api/teams/').then(setTeams).catch((err) => setError(err.message)) }, [])
  return <Page eyebrow="Find your crew" title="Teams" count={`${teams.length} teams`} error={error}><div className="team-grid">{teams.map((team) => <article className="team-card" key={team._id}><span className="team-number">{String(team.memberIds?.length || 0).padStart(2, '0')}</span><h2>{team.name}</h2><p>{team.description}</p><footer>{team.memberIds?.length || 0} members <span>→</span></footer></article>)}</div></Page>
}
export default Teams