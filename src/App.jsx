import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Homepage from './pages/Homepage'
import CompetitionDetails from './pages/CompetitionDetails'
import CompetitionCreation from './pages/CompetitionCreation'
import UserPortfolio from './pages/UserPortfolio'
import Dashboard from './pages/Dashboard'
import Analytics from './pages/Analytics'

function App() {
  const [walletConnected, setWalletConnected] = useState(false)
  const [walletAddress, setWalletAddress] = useState('')

  const connectWallet = () => {
    // Simulate wallet connection
    setWalletConnected(true)
    setWalletAddress('0x1234...5678')
  }

  const disconnectWallet = () => {
    setWalletConnected(false)
    setWalletAddress('')
  }

  return (
    <Router>
      <div className="App">
        <Navbar 
          walletConnected={walletConnected}
          walletAddress={walletAddress}
          connectWallet={connectWallet}
          disconnectWallet={disconnectWallet}
        />
        <Routes>
          <Route path="/" element={<Homepage walletConnected={walletConnected} />} />
          <Route path="/competition/:id" element={<CompetitionDetails walletConnected={walletConnected} />} />
          <Route path="/create-competition" element={<CompetitionCreation walletConnected={walletConnected} />} />
          <Route path="/portfolio" element={<UserPortfolio walletConnected={walletConnected} />} />
          <Route path="/dashboard/:id" element={<Dashboard walletConnected={walletConnected} />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App