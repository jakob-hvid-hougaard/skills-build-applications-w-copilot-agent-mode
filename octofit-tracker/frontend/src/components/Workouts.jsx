import { useEffect, useState } from 'react'
import { fetchItems } from '../api.js'
import { Page } from './Users.jsx'

const workoutsEndpoint = `/api/workouts/`
const codespaceWorkoutsEndpoint = `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/workouts/`

function Workouts() {
  const [workouts, setWorkouts] = useState([])
  const [error, setError] = useState('')
  useEffect(() => { fetchItems(workoutsEndpoint, codespaceWorkoutsEndpoint).then(setWorkouts).catch((err) => setError(err.message)) }, [])
  return <Page eyebrow="Suggested for you" title="Workouts" count={`${workouts.length} plans`} error={error}><div className="workout-list">{workouts.map((workout) => <article className="workout-card" key={workout._id}><div><span className={`difficulty ${workout.difficulty}`}>{workout.difficulty}</span><h2>{workout.title}</h2><p>{workout.description}</p></div><strong>{workout.durationMinutes}<small> min</small></strong></article>)}</div></Page>
}
export default Workouts