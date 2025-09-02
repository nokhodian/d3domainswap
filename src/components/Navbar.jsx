import React from 'react'
import { Link } from 'react-router-dom'
import { Wallet } from 'lucide-react'
import logoImage from '../img/d3-logo-light.881a301d.png'

const Navbar = ({ walletConnected, walletAddress, connectWallet, disconnectWallet }) => {
  return (
    <nav className="nav">
      <div className="container">
        <div className="nav-content">
          <Link to="/" className="logo" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'var(--text-primary)' }}>
            <img src={logoImage} alt="DomainSwap Logo" style={{ height: '32px', width: 'auto' }} />
          </Link>
          
          <ul className="nav-links">
            <li><Link to="/">Competitions</Link></li>
            <li><Link to="/analytics">Analytics</Link></li>
            {walletConnected && <li><Link to="/portfolio">Portfolio</Link></li>}
          </ul>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {walletConnected ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '14px', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>{walletAddress}</span>
                <button 
                  onClick={disconnectWallet}
                  className="btn btn-secondary"
                  style={{ padding: '8px 16px', fontSize: '14px', textTransform: 'lowercase' }}
                >
                  disconnect
                </button>
              </div>
            ) : (
              <button 
                onClick={connectWallet}
                className="btn btn-primary"
                style={{ display: 'flex', alignItems: 'center', gap: '8px', textTransform: 'lowercase' }}
              >
                <Wallet size={16} />
                connect wallet
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar