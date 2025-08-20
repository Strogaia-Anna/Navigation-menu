import { useState } from 'react'
import './App.css'
import { TimeAttackPage } from './components/TimeAttackPage'
import { ForzaPage } from './components/ForzaPage'
import { DriftPage } from './components/DriftPage'
import { HomePage } from './components/HomePage'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import { Menu } from './components/Menu'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Router>
      <div>
        <Menu />
        <div className="page">
          <Routes>
            <Route path="/" exact component={HomePage} />
            <Route path="/drift" component={DriftPage} />
            <Route path="/timeattack" component={TimeAttackPage} />
            <Route path="/forza" component={ForzaPage} />
          </Routes>
        </div>
      </div>
    </Router>
    </>
  )
}

export default App
  