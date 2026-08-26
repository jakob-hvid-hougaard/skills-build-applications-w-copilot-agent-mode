import { useEffect, useState } from 'react'
import { fetchItems } from '../api.js'
import { Page } from './Users.jsx'

const activitiesEndpoint = `/api/activities/`
const codespaceActivitiesEndpoint = `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/activities/`

function Activities() {
  const [activities, setActivities] = useState([])
  const [error, setError] = useState('')
  useEffect(() => { fetchItems(activitiesEndpoint, codespaceActivitiesEndpoint).then(setActivities).catch((err) => setError(err.message)) }, [])
  return <Page title="Activities" eyebrow="Movement log" count={`${activities.length} records`} error={error}><div className="table-wrap"><table><thead><tr><th>Activity</th><th>Duration</th><th>Points</th><th>Recorded</th></tr></thead><tbody>{activities.map((activity) => <tr key={activity._id}><td className="strong">{activity.type}</td><td>{activity.durationMinutes} min</td><td><span className="points">+{activity.points}</span></td><td>{activity.recordedAt ? new Date(activity.recordedAt).toLocaleDateString() : 'Today'}</td></tr>)}</tbody></table></div></Page>
}
export default Activities