import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Trophy, Users, Clock, TrendingUp, Activity, Info, ExternalLink } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

const CompetitionDetails = ({ walletConnected }) => {
  const { id } = useParams()
  const [activeTab, setActiveTab] = useState('details')

  // Mock competition data
  const competition = {
    id: parseInt(id),
    name: "High-Yield Domain Challenge",
    status: "live",
    prizePool: "$50,000",
    participants: 234,
    startDate: "2024-01-15",
    endDate: "2024-02-15",
    entryFee: "$100",
    description: "Compete for the highest yield on premium domain portfolios. This competition focuses on maximizing returns through strategic domain investments and trading.",
    rules: [
      "Minimum portfolio value of $1,000 required",
      "Only .com, .net, and .org domains allowed",
      "Maximum 50 domains per portfolio",
      "No adult or gambling related domains",
      "All trades must be completed within the platform"
    ],
    prizeStructure: [
      { place: "1st", prize: "$25,000", percentage: "50%" },
      { place: "2nd", prize: "$12,500", percentage: "25%" },
      { place: "3rd", prize: "$7,500", percentage: "15%" },
      { place: "4th-10th", prize: "$714 each", percentage: "10%" }
    ]
  }

  // Mock leaderboard data
  const leaderboard = [
    { rank: 1, trader: "CryptoDomainer", portfolio: "$45,230", yield: "+156.7%", domains: 23, lastActive: "2 hours ago" },
    { rank: 2, trader: "DomainKing", portfolio: "$38,950", yield: "+142.3%", domains: 31, lastActive: "1 hour ago" },
    { rank: 3, trader: "WebAssetPro", portfolio: "$35,670", yield: "+128.9%", domains: 18, lastActive: "30 min ago" },
    { rank: 4, trader: "DigitalGold", portfolio: "$32,100", yield: "+115.4%", domains: 27, lastActive: "45 min ago" },
    { rank: 5, trader: "DomainHunter", portfolio: "$29,800", yield: "+108.2%", domains: 22, lastActive: "1 hour ago" },
    { rank: 6, trader: "NetInvestor", portfolio: "$27,450", yield: "+98.7%", domains: 19, lastActive: "3 hours ago" },
    { rank: 7, trader: "WebTrader", portfolio: "$25,900", yield: "+89.3%", domains: 25, lastActive: "2 hours ago" },
    { rank: 8, trader: "DomainMaster", portfolio: "$24,200", yield: "+82.1%", domains: 20, lastActive: "4 hours ago" }
  ]

  // Mock activity data
  const activities = [
    { time: "2 hours ago", trader: "CryptoDomainer", action: "Purchased", domain: "techstartup.com", amount: "$2,500" },
    { time: "3 hours ago", trader: "DomainKing", action: "Sold", domain: "oldsite.net", amount: "$1,800" },
    { time: "4 hours ago", trader: "WebAssetPro", action: "Purchased", domain: "aitools.org", amount: "$3,200" },
    { time: "5 hours ago", trader: "DigitalGold", action: "Sold", domain: "vintage.com", amount: "$4,100" },
    { time: "6 hours ago", trader: "DomainHunter", action: "Purchased", domain: "blockchain.net", amount: "$2,900" }
  ]

  // Mock chart data
  const performanceData = [
    { date: 'Jan 15', yield: 0 },
    { date: 'Jan 18', yield: 12.5 },
    { date: 'Jan 21', yield: 28.3 },
    { date: 'Jan 24', yield: 45.7 },
    { date: 'Jan 27', yield: 62.1 },
    { date: 'Jan 30', yield: 89.4 },
    { date: 'Feb 02', yield: 118.6 },
    { date: 'Feb 05', yield: 142.8 }
  ]

  const getTimeRemaining = () => {
    const now = new Date()
    const end = new Date(competition.endDate)
    const diff = end - now
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    return `${days}d ${hours}h remaining`
  }

  const canJoin = walletConnected && competition.status === 'live'

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', paddingTop: '40px' }}>
      <div className="container">
        {/* Header */}
        <div className="card" style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
            <div>
              <h1 style={{ margin: '0 0 12px 0', fontSize: '2.5rem', fontFamily: 'Quantico, sans-serif', textTransform: 'lowercase', color: 'var(--text-primary)' }}>{competition.name}</h1>
              <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '1.1rem' }}>{competition.description}</p>
            </div>
            <span className="status-badge status-live">LIVE</span>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '24px' }}>
            <div style={{ textAlign: 'center' }}>
              <Trophy size={24} color="var(--purple-primary)" style={{ marginBottom: '8px' }} />
              <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--purple-primary)', fontFamily: 'Quantico, sans-serif' }}>{competition.prizePool}</div>
              <div style={{ fontSize: '14px', color: 'var(--text-muted)', textTransform: 'lowercase' }}>total prize pool</div>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <Users size={24} color="var(--accent-green)" style={{ marginBottom: '8px' }} />
              <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--accent-green)', fontFamily: 'Quantico, sans-serif' }}>{competition.participants}</div>
              <div style={{ fontSize: '14px', color: 'var(--text-muted)', textTransform: 'lowercase' }}>participants</div>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <Clock size={24} color="var(--accent-yellow)" style={{ marginBottom: '8px' }} />
              <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--accent-yellow)', fontFamily: 'Quantico, sans-serif' }}>{getTimeRemaining()}</div>
              <div style={{ fontSize: '14px', color: 'var(--text-muted)', textTransform: 'lowercase' }}>time remaining</div>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <TrendingUp size={24} color="var(--accent-red)" style={{ marginBottom: '8px' }} />
              <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--accent-red)', fontFamily: 'Quantico, sans-serif' }}>+156.7%</div>
              <div style={{ fontSize: '14px', color: 'var(--text-muted)', textTransform: 'lowercase' }}>top yield</div>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            {canJoin ? (
              <button className="btn btn-success" style={{ fontSize: '1.1rem', padding: '16px 40px', textTransform: 'lowercase' }}>
                join competition - {competition.entryFee}
              </button>
            ) : (
              <button 
                className="btn btn-disabled" 
                style={{ fontSize: '1.1rem', padding: '16px 40px', textTransform: 'lowercase' }}
                title={!walletConnected ? "Connect wallet to join" : "Competition not available"}
              >
                {!walletConnected ? "connect wallet to join" : "competition closed"}
              </button>
            )}
            
            {walletConnected && (
              <Link to="/portfolio" className="btn btn-secondary" style={{ fontSize: '1.1rem', padding: '16px 40px', textTransform: 'lowercase' }}>
                check my portfolio
              </Link>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="card">
          <div className="tabs">
            <button 
              className={`tab ${activeTab === 'details' ? 'active' : ''}`}
              onClick={() => setActiveTab('details')}
            >
              <Info size={16} style={{ marginRight: '8px' }} />
              details
            </button>
            <button 
              className={`tab ${activeTab === 'leaderboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('leaderboard')}
            >
              <Trophy size={16} style={{ marginRight: '8px' }} />
              leaderboard
            </button>
            <button 
              className={`tab ${activeTab === 'activity' ? 'active' : ''}`}
              onClick={() => setActiveTab('activity')}
            >
              <Activity size={16} style={{ marginRight: '8px' }} />
              activity
            </button>
          </div>

          {/* Details Tab */}
          {activeTab === 'details' && (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginBottom: '32px' }}>
                <div>
                  <h3 style={{ marginBottom: '16px', color: 'var(--text-primary)', textTransform: 'lowercase', fontFamily: 'Quantico, sans-serif' }}>competition rules</h3>
                  <ul style={{ paddingLeft: '20px' }}>
                    {competition.rules.map((rule, index) => (
                      <li key={index} style={{ marginBottom: '8px', color: 'var(--text-secondary)' }}>{rule}</li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h3 style={{ marginBottom: '16px', color: 'var(--text-primary)', textTransform: 'lowercase', fontFamily: 'Quantico, sans-serif' }}>prize structure</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {competition.prizeStructure.map((prize, index) => (
                      <div key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: 'var(--bg-tertiary)', borderRadius: '8px', border: '1px solid var(--border-primary)' }}>
                        <span style={{ fontWeight: '600', color: 'var(--text-primary)', textTransform: 'lowercase' }}>{prize.place}</span>
                        <span style={{ color: 'var(--purple-primary)', fontWeight: '700', fontFamily: 'Quantico, sans-serif' }}>{prize.prize}</span>
                        <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{prize.percentage}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div>
                <h3 style={{ marginBottom: '16px', color: 'var(--text-primary)', textTransform: 'lowercase', fontFamily: 'Quantico, sans-serif' }}>performance analytics</h3>
                <div style={{ height: '300px' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`${value}%`, 'Average Yield']} />
                      <Line type="monotone" dataKey="yield" stroke="#667eea" strokeWidth={3} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Leaderboard Tab */}
          {activeTab === 'leaderboard' && (
            <div>
              <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ color: 'var(--text-primary)', textTransform: 'lowercase', fontFamily: 'Quantico, sans-serif' }}>live leaderboard</h3>
                <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>updates every 5 minutes</span>
              </div>
              
              <table className="table">
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Trader</th>
                    <th>Portfolio Value</th>
                    <th>Yield</th>
                    <th>Domains</th>
                    <th>Last Active</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboard.map((trader) => (
                    <tr key={trader.rank}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          {trader.rank <= 3 && <Trophy size={16} color={trader.rank === 1 ? '#ffd700' : trader.rank === 2 ? '#c0c0c0' : '#cd7f32'} />}
                          <span style={{ fontWeight: '600' }}>#{trader.rank}</span>
                        </div>
                      </td>
                      <td style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{trader.trader}</td>
                      <td style={{ color: 'var(--purple-primary)', fontWeight: '700', fontFamily: 'Quantico, sans-serif' }}>{trader.portfolio}</td>
                      <td style={{ color: 'var(--accent-green)', fontWeight: '700', fontFamily: 'Quantico, sans-serif' }}>{trader.yield}</td>
                      <td style={{ color: 'var(--text-secondary)' }}>{trader.domains}</td>
                      <td style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{trader.lastActive}</td>
                      <td>
                        <button className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '12px', textTransform: 'lowercase' }}>
                          view profile
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Activity Tab */}
          {activeTab === 'activity' && (
            <div>
              <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ color: 'var(--text-primary)', textTransform: 'lowercase', fontFamily: 'Quantico, sans-serif' }}>recent trading activity</h3>
                <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>live updates</span>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {activities.map((activity, index) => (
                  <div key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', background: 'var(--bg-tertiary)', borderRadius: '8px', border: '1px solid var(--border-primary)' }}>
                    <div>
                      <div style={{ fontWeight: '600', marginBottom: '4px', color: 'var(--text-primary)' }}>
                        {activity.trader} {activity.action.toLowerCase()} {activity.domain}
                      </div>
                      <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{activity.time}</div>
                    </div>
                    
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: '700', color: activity.action === 'Purchased' ? 'var(--accent-red)' : 'var(--accent-green)', fontFamily: 'Quantico, sans-serif' }}>
                        {activity.action === 'Purchased' ? '-' : '+'}{activity.amount}
                      </div>
                      <button className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '12px', marginTop: '4px', textTransform: 'lowercase' }}>
                        <ExternalLink size={12} style={{ marginRight: '4px' }} />
                        view
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CompetitionDetails