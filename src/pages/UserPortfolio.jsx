import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Wallet, Globe, Trophy, TrendingUp, Bell, Settings, ExternalLink, Eye, EyeOff } from 'lucide-react'

const UserPortfolio = ({ walletConnected }) => {
  const [activeTab, setActiveTab] = useState('domains')
  const [notifications, setNotifications] = useState({
    yieldUpdates: true,
    competitionEnd: true,
    newCompetitions: false,
    weeklyReport: true
  })

  // Mock user data
  const userData = {
    walletAddress: '0x1234...5678',
    totalPortfolioValue: 125750,
    totalDomains: 23,
    activeCompetitions: 3,
    totalEarnings: 45230
  }

  // Mock domains data
  const domains = [
    {
      id: 1,
      name: 'techstartup.com',
      extension: 'com',
      purchasePrice: 2500,
      currentValue: 4200,
      yield: 68,
      eligible: true,
      lastUpdated: '2 hours ago',
      status: 'active'
    },
    {
      id: 2,
      name: 'aitools.org',
      extension: 'org',
      purchasePrice: 1800,
      currentValue: 3100,
      yield: 72.2,
      eligible: true,
      lastUpdated: '4 hours ago',
      status: 'active'
    },
    {
      id: 3,
      name: 'blockchain.net',
      extension: 'net',
      purchasePrice: 3200,
      currentValue: 2900,
      yield: -9.4,
      eligible: false,
      lastUpdated: '1 day ago',
      status: 'inactive'
    },
    {
      id: 4,
      name: 'cryptomarket.com',
      extension: 'com',
      purchasePrice: 5000,
      currentValue: 8500,
      yield: 70,
      eligible: true,
      lastUpdated: '30 min ago',
      status: 'active'
    },
    {
      id: 5,
      name: 'webdev.io',
      extension: 'io',
      purchasePrice: 1200,
      currentValue: 1950,
      yield: 62.5,
      eligible: false,
      lastUpdated: '6 hours ago',
      status: 'active'
    }
  ]

  // Mock active competitions
  const activeCompetitions = [
    {
      id: 1,
      name: 'High-Yield Domain Challenge',
      rank: 3,
      participants: 234,
      yield: 156.7,
      timeLeft: '8 days',
      prizePool: '$50,000',
      status: 'live'
    },
    {
      id: 2,
      name: 'Premium .com Championship',
      rank: 12,
      participants: 456,
      yield: 89.3,
      timeLeft: '25 days',
      prizePool: '$100,000',
      status: 'live'
    },
    {
      id: 3,
      name: 'Quick Flip Challenge',
      rank: 7,
      participants: 89,
      yield: 124.5,
      timeLeft: '3 days',
      prizePool: '$25,000',
      status: 'live'
    }
  ]

  // Mock past competitions
  const pastCompetitions = [
    {
      id: 4,
      name: 'Winter Domain Sprint',
      finalRank: 5,
      participants: 178,
      finalYield: 142.8,
      prize: '$2,500',
      endDate: '2023-12-31',
      status: 'completed'
    },
    {
      id: 5,
      name: 'Beginner Trading Cup',
      finalRank: 2,
      participants: 67,
      finalYield: 89.4,
      prize: '$1,200',
      endDate: '2023-11-30',
      status: 'completed'
    }
  ]

  const handleNotificationChange = (key) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  if (!walletConnected) {
    return (
      <div style={{ background: 'rgba(255, 255, 255, 0.05)', minHeight: '100vh', paddingTop: '80px' }}>
        <div className="container">
          <div className="card" style={{ textAlign: 'center', maxWidth: '500px', margin: '0 auto' }}>
            <Wallet size={48} color="#667eea" style={{ marginBottom: '16px' }} />
            <h2 style={{ marginBottom: '16px' }}>Connect Your Wallet</h2>
            <p style={{ color: '#6c757d', marginBottom: '24px' }}>
              Connect your wallet to view your domain portfolio and competition history.
            </p>
            <button className="btn btn-primary">
              <Wallet size={16} style={{ marginRight: '8px' }} />
              Connect Wallet
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ background: 'rgba(255, 255, 255, 0.05)', minHeight: '100vh', paddingTop: '40px' }}>
      <div className="container">
        {/* Header */}
        <div className="card" style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
            <div>
              <h1 style={{ margin: '0 0 8px 0', fontSize: '2.5rem' }}>My Portfolio</h1>
              <p style={{ color: '#6c757d', margin: 0, fontSize: '1.1rem' }}>Wallet: {userData.walletAddress}</p>
            </div>
            <button className="btn btn-secondary">
              <Settings size={16} style={{ marginRight: '8px' }} />
              Settings
            </button>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
            <div style={{ textAlign: 'center' }}>
              <TrendingUp size={24} color="#667eea" style={{ marginBottom: '8px' }} />
              <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#667eea' }}>
                ${userData.totalPortfolioValue.toLocaleString()}
              </div>
              <div style={{ fontSize: '14px', color: '#6c757d' }}>Total Portfolio Value</div>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <Globe size={24} color="#28a745" style={{ marginBottom: '8px' }} />
              <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#28a745' }}>{userData.totalDomains}</div>
              <div style={{ fontSize: '14px', color: '#6c757d' }}>Total Domains</div>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <Trophy size={24} color="#ffc107" style={{ marginBottom: '8px' }} />
              <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#ffc107' }}>{userData.activeCompetitions}</div>
              <div style={{ fontSize: '14px', color: '#6c757d' }}>Active Competitions</div>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <TrendingUp size={24} color="#dc3545" style={{ marginBottom: '8px' }} />
              <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#dc3545' }}>
                ${userData.totalEarnings.toLocaleString()}
              </div>
              <div style={{ fontSize: '14px', color: '#6c757d' }}>Total Earnings</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="card">
          <div className="tabs">
            <button 
              className={`tab ${activeTab === 'domains' ? 'active' : ''}`}
              onClick={() => setActiveTab('domains')}
            >
              <Globe size={16} style={{ marginRight: '8px' }} />
              My Domains
            </button>
            <button 
              className={`tab ${activeTab === 'active' ? 'active' : ''}`}
              onClick={() => setActiveTab('active')}
            >
              <Trophy size={16} style={{ marginRight: '8px' }} />
              Active Competitions
            </button>
            <button 
              className={`tab ${activeTab === 'past' ? 'active' : ''}`}
              onClick={() => setActiveTab('past')}
            >
              <TrendingUp size={16} style={{ marginRight: '8px' }} />
              Past Competitions
            </button>
            <button 
              className={`tab ${activeTab === 'notifications' ? 'active' : ''}`}
              onClick={() => setActiveTab('notifications')}
            >
              <Bell size={16} style={{ marginRight: '8px' }} />
              Notifications
            </button>
          </div>

          {/* Domains Tab */}
          {activeTab === 'domains' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h3>Domain Portfolio</h3>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <span style={{ fontSize: '14px', color: '#28a745' }}>● Eligible for competitions</span>
                  <span style={{ fontSize: '14px', color: '#dc3545' }}>● Not eligible</span>
                </div>
              </div>
              
              <table className="table">
                <thead>
                  <tr>
                    <th>Domain</th>
                    <th>Purchase Price</th>
                    <th>Current Value</th>
                    <th>Yield</th>
                    <th>Status</th>
                    <th>Last Updated</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {domains.map((domain) => (
                    <tr key={domain.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div style={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            background: domain.eligible ? '#28a745' : '#dc3545'
                          }} />
                          <span style={{ fontWeight: '600' }}>{domain.name}</span>
                        </div>
                      </td>
                      <td>${domain.purchasePrice.toLocaleString()}</td>
                      <td style={{ fontWeight: '600' }}>${domain.currentValue.toLocaleString()}</td>
                      <td>
                        <span style={{
                          color: domain.yield >= 0 ? '#28a745' : '#dc3545',
                          fontWeight: '600'
                        }}>
                          {domain.yield >= 0 ? '+' : ''}{domain.yield}%
                        </span>
                      </td>
                      <td>
                        <span className={`status-badge ${domain.status === 'active' ? 'status-live' : 'status-completed'}`}>
                          {domain.status}
                        </span>
                      </td>
                      <td style={{ fontSize: '14px', color: '#6c757d' }}>{domain.lastUpdated}</td>
                      <td>
                        <button className="btn btn-secondary" style={{ padding: '4px 12px', fontSize: '12px' }}>
                          <ExternalLink size={12} style={{ marginRight: '4px' }} />
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Active Competitions Tab */}
          {activeTab === 'active' && (
            <div>
              <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3>Active Competitions</h3>
                <Link to="/" className="btn btn-primary">
                  Join New Competition
                </Link>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {activeCompetitions.map((competition) => (
                  <div key={competition.id} style={{ padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                      <div>
                        <h4 style={{ margin: '0 0 8px 0' }}>{competition.name}</h4>
                        <span className="status-badge status-live">LIVE</span>
                      </div>
                      <Link 
                        to={`/competition/${competition.id}`} 
                        className="btn btn-secondary"
                        style={{ padding: '8px 16px', fontSize: '14px' }}
                      >
                        View Details
                      </Link>
                    </div>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px' }}>
                      <div>
                        <div style={{ fontSize: '12px', color: '#6c757d', marginBottom: '4px' }}>Current Rank</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: '600', color: '#667eea' }}>#{competition.rank}</div>
                      </div>
                      
                      <div>
                        <div style={{ fontSize: '12px', color: '#6c757d', marginBottom: '4px' }}>My Yield</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: '600', color: '#28a745' }}>+{competition.yield}%</div>
                      </div>
                      
                      <div>
                        <div style={{ fontSize: '12px', color: '#6c757d', marginBottom: '4px' }}>Time Left</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: '600', color: '#ffc107' }}>{competition.timeLeft}</div>
                      </div>
                      
                      <div>
                        <div style={{ fontSize: '12px', color: '#6c757d', marginBottom: '4px' }}>Prize Pool</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: '600', color: '#dc3545' }}>{competition.prizePool}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Past Competitions Tab */}
          {activeTab === 'past' && (
            <div>
              <h3 style={{ marginBottom: '16px' }}>Competition History</h3>
              
              <table className="table">
                <thead>
                  <tr>
                    <th>Competition</th>
                    <th>Final Rank</th>
                    <th>Participants</th>
                    <th>Final Yield</th>
                    <th>Prize Won</th>
                    <th>End Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {pastCompetitions.map((competition) => (
                    <tr key={competition.id}>
                      <td style={{ fontWeight: '600' }}>{competition.name}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          {competition.finalRank <= 3 && (
                            <Trophy size={16} color={competition.finalRank === 1 ? '#ffd700' : competition.finalRank === 2 ? '#c0c0c0' : '#cd7f32'} />
                          )}
                          <span style={{ fontWeight: '600' }}>#{competition.finalRank}</span>
                        </div>
                      </td>
                      <td>{competition.participants}</td>
                      <td style={{ color: '#28a745', fontWeight: '600' }}>+{competition.finalYield}%</td>
                      <td style={{ color: '#667eea', fontWeight: '600' }}>{competition.prize}</td>
                      <td style={{ fontSize: '14px', color: '#6c757d' }}>{competition.endDate}</td>
                      <td>
                        <Link 
                          to={`/competition/${competition.id}`} 
                          className="btn btn-secondary"
                          style={{ padding: '4px 12px', fontSize: '12px' }}
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div>
              <h3 style={{ marginBottom: '24px' }}>Notification Preferences</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: '#f8f9fa', borderRadius: '8px' }}>
                  <div>
                    <h4 style={{ margin: '0 0 4px 0' }}>Yield Updates</h4>
                    <p style={{ margin: 0, fontSize: '14px', color: '#6c757d' }}>Get notified when your portfolio yield changes significantly</p>
                  </div>
                  <button
                    onClick={() => handleNotificationChange('yieldUpdates')}
                    style={{
                      background: notifications.yieldUpdates ? '#28a745' : '#6c757d',
                      border: 'none',
                      borderRadius: '20px',
                      padding: '8px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {notifications.yieldUpdates ? <Eye size={16} color="white" /> : <EyeOff size={16} color="white" />}
                  </button>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: '#f8f9fa', borderRadius: '8px' }}>
                  <div>
                    <h4 style={{ margin: '0 0 4px 0' }}>Competition Endings</h4>
                    <p style={{ margin: 0, fontSize: '14px', color: '#6c757d' }}>Alerts when your competitions are about to end</p>
                  </div>
                  <button
                    onClick={() => handleNotificationChange('competitionEnd')}
                    style={{
                      background: notifications.competitionEnd ? '#28a745' : '#6c757d',
                      border: 'none',
                      borderRadius: '20px',
                      padding: '8px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {notifications.competitionEnd ? <Eye size={16} color="white" /> : <EyeOff size={16} color="white" />}
                  </button>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: '#f8f9fa', borderRadius: '8px' }}>
                  <div>
                    <h4 style={{ margin: '0 0 4px 0' }}>New Competitions</h4>
                    <p style={{ margin: 0, fontSize: '14px', color: '#6c757d' }}>Get notified about new competitions you might be interested in</p>
                  </div>
                  <button
                    onClick={() => handleNotificationChange('newCompetitions')}
                    style={{
                      background: notifications.newCompetitions ? '#28a745' : '#6c757d',
                      border: 'none',
                      borderRadius: '20px',
                      padding: '8px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {notifications.newCompetitions ? <Eye size={16} color="white" /> : <EyeOff size={16} color="white" />}
                  </button>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: '#f8f9fa', borderRadius: '8px' }}>
                  <div>
                    <h4 style={{ margin: '0 0 4px 0' }}>Weekly Reports</h4>
                    <p style={{ margin: 0, fontSize: '14px', color: '#6c757d' }}>Receive weekly summaries of your portfolio performance</p>
                  </div>
                  <button
                    onClick={() => handleNotificationChange('weeklyReport')}
                    style={{
                      background: notifications.weeklyReport ? '#28a745' : '#6c757d',
                      border: 'none',
                      borderRadius: '20px',
                      padding: '8px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {notifications.weeklyReport ? <Eye size={16} color="white" /> : <EyeOff size={16} color="white" />}
                  </button>
                </div>
              </div>
              
              <div style={{ marginTop: '24px', textAlign: 'center' }}>
                <button className="btn btn-primary">
                  Save Preferences
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default UserPortfolio