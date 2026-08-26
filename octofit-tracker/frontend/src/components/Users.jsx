import { useEffect, useState } from 'react'
import { fetchItems } from '../api.js'

const usersEndpoint = `/api/users/`
const codespaceUsersEndpoint = `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/users/`

function Users() {
  const [users, setUsers] = useState([])
  const [error, setError] = useState('')
  useEffect(() => { fetchItems(usersEndpoint, codespaceUsersEndpoint).then(setUsers).catch((err) => setError(err.message)) }, [])
  return <Page eyebrow="Community" title="People" count={`${users.length} records`} error={error}><div className="people-grid">{users.map((user) => <article className="person-card" key={user._id}><span className="avatar">{user.displayName?.charAt(0) || '?'}</span><div><h2>{user.displayName}</h2><p>@{user.username}</p><small>{user.email}</small></div></article>)}</div></Page>
}

export function Page({ eyebrow, title, count, error, children }) { return <><div className="page-heading"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1></div><span className="count">{count}</span></div>{error ? <p className="error">{error}</p> : children}</> }
export default Users