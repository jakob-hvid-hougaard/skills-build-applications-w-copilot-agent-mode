import { BrowserRouter, NavLink, Navigate, Route, Routes } from 'react-router-dom'
import logo from '../../../docs/octofitapp-small.png'
import Activities from './components/Activities.jsx'
import Leaderboard from './components/Leaderboard.jsx'
import Teams from './components/Teams.jsx'
import Users from './components/Users.jsx'
import Workouts from './components/Workouts.jsx'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="topbar">
          <NavLink className="brand" to="/users"><img className="brand-logo" src={logo} alt="" /><span>OctoFit <small>TRACKER</small></span></NavLink>
          <nav className="main-nav" aria-label="Main navigation">
            <NavLink to="/users">People</NavLink><NavLink to="/activities">Activities</NavLink><NavLink to="/teams">Teams</NavLink><NavLink to="/leaderboard">Leaderboard</NavLink><NavLink to="/workouts">Workouts</NavLink>
          </nav>
        </header>
        <main className="content"><Routes>
          <Route path="/users" element={<Users />} /><Route path="/activities" element={<Activities />} /><Route path="/teams" element={<Teams />} /><Route path="/leaderboard" element={<Leaderboard />} /><Route path="/workouts" element={<Workouts />} /><Route path="*" element={<Navigate replace to="/users" />} />
        </Routes></main>
      </div>
    </BrowserRouter>
  )
}

export default App
