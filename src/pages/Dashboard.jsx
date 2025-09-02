import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { BarChart3, Users, Trophy, DollarSign, TrendingUp, Calendar, Settings, Plus, Eye, Edit, Trash2, AlertCircle } from 'lucide-react'

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedTimeframe, setSelectedTimeframe] = useState('7d')

  // Mock dashboard data
  const dashboardStats = {
    totalCompetitions: 45,
    activeCompetitions: 12,
    totalParticipants: 2847,
    totalPrizePool: 1250000,
    platformRevenue: 125000,
    avgParticipation: 63.2
  }

  // Mock recent competitions
  const recentCompetitions = [
    {
      id: 1,
      name: 'High-Yield Domain Challenge',
      status: 'live',
      participants: 234,
      prizePool: 50000,
      startDate: '2024-01-15',
      endDate: '2024-01-30',
      revenue: 5000,
      topYield: 156.7
    },
    {
      id: 2,
      name: 'Premium .com Championship',
      status: 'live',
      participants: 456,
      prizePool: 100000,
      startDate: '2024-01-10',
      endDate: '2024-02-10',
      revenue: 10000,
      topYield: 189.3
    },
    {
      id: 3,
      name: 'Quick Flip Challenge',
      status: 'upcoming',
      participants: 0,
      prizePool: 25000,
      startDate: '2024-02-01',
      endDate: '2024-02-07',
      revenue: 0,
      topYield: 0
    },
    {
      id: 4,
      name: 'Winter Domain Sprint',
      status: 'completed',
      participants: 178,
      prizePool: 75000,
      startDate: '2023-12-15',
      endDate: '2023-12-31',
      revenue: 7500,
      topYield: 142.8
    },
    {
      id: 5,
      name: 'Beginner Trading Cup',
      status: 'completed',
      participants: 67,
      prizePool: 15000,
      startDate: '2023-11-15',
      endDate: '2023-11-30',
      revenue: 1500,
      topYield: 89.4
    }
  ]

  // Mock user analytics
  const userAnalytics = {
    newUsers: {
      '7d': 145,
      '30d': 623,
      '90d': 1847
    },
    activeUsers: {
      '7d': 892,
      '30d': 2341,
      '90d': 4567
    },
    retention: {
      '7d': 78.5,
      '30d': 65.2,
      '90d': 52.8
    }
  }

  // Mock platform metrics
  const platformMetrics = {
    totalVolume: 15750000,
    avgTransactionSize: 3250,
    totalTransactions: 4847,
    successRate: 94.7
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'live': return '#28a745'
      case 'upcoming': return '#ffc107'
      case 'completed': return '#6c757d'
      default: return '#6c757d'
    }
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  return (
    <div style={{ background: 'rgba(255, 255, 255, 0.05)', minHeight: '100vh', paddingTop: '40px' }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <div>
            <h1 style={{ margin: '0 0 8px 0', fontSize: '2.5rem' }}>Admin Dashboard</h1>
            <p style={{ color: '#6c757d', margin: 0, fontSize: '1.1rem' }}>Platform management and analytics</p>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <Link to="/create" className="btn btn-primary">
              <Plus size={16} style={{ marginRight: '8px' }} />
              Create Competition
            </Link>
            <button className="btn btn-secondary">
              <Settings size={16} style={{ marginRight: '8px' }} />
              Settings
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="card" style={{ marginBottom: '32px' }}>
          <div className="tabs">
            <button 
              className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              <BarChart3 size={16} style={{ marginRight: '8px' }} />
              Overview
            </button>
            <button 
              className={`tab ${activeTab === 'competitions' ? 'active' : ''}`}
              onClick={() => setActiveTab('competitions')}
            >
              <Trophy size={16} style={{ marginRight: '8px' }} />
              Competitions
            </button>
            <button 
              className={`tab ${activeTab === 'users' ? 'active' : ''}`}
              onClick={() => setActiveTab('users')}
            >
              <Users size={16} style={{ marginRight: '8px' }} />
              Users
            </button>
            <button 
              className={`tab ${activeTab === 'analytics' ? 'active' : ''}`}
              onClick={() => setActiveTab('analytics')}
            >
              <TrendingUp size={16} style={{ marginRight: '8px' }} />
              Analytics
            </button>
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div>
            {/* Key Metrics */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '32px' }}>
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <Trophy size={24} color="#667eea" />
                  <span style={{ fontSize: '12px', color: '#28a745', fontWeight: '600' }}>+12% vs last month</span>
                </div>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#667eea', marginBottom: '4px' }}>
                  {dashboardStats.totalCompetitions}
                </div>
                <div style={{ fontSize: '14px', color: '#6c757d' }}>Total Competitions</div>
                <div style={{ fontSize: '12px', color: '#6c757d', marginTop: '8px' }}>
                  {dashboardStats.activeCompetitions} currently active
                </div>
              </div>

              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <Users size={24} color="#28a745" />
                  <span style={{ fontSize: '12px', color: '#28a745', fontWeight: '600' }}>+8% vs last month</span>
                </div>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#28a745', marginBottom: '4px' }}>
                  {dashboardStats.totalParticipants.toLocaleString()}
                </div>
                <div style={{ fontSize: '14px', color: '#6c757d' }}>Total Participants</div>
                <div style={{ fontSize: '12px', color: '#6c757d', marginTop: '8px' }}>
                  {dashboardStats.avgParticipation}% avg participation
                </div>
              </div>

              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <DollarSign size={24} color="#ffc107" />
                  <span style={{ fontSize: '12px', color: '#28a745', fontWeight: '600' }}>+15% vs last month</span>
                </div>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#ffc107', marginBottom: '4px' }}>
                  {formatCurrency(dashboardStats.totalPrizePool)}
                </div>
                <div style={{ fontSize: '14px', color: '#6c757d' }}>Total Prize Pool</div>
                <div style={{ fontSize: '12px', color: '#6c757d', marginTop: '8px' }}>
                  Across all competitions
                </div>
              </div>

              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <TrendingUp size={24} color="#dc3545" />
                  <span style={{ fontSize: '12px', color: '#28a745', fontWeight: '600' }}>+22% vs last month</span>
                </div>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#dc3545', marginBottom: '4px' }}>
                  {formatCurrency(dashboardStats.platformRevenue)}
                </div>
                <div style={{ fontSize: '14px', color: '#6c757d' }}>Platform Revenue</div>
                <div style={{ fontSize: '12px', color: '#6c757d', marginTop: '8px' }}>
                  10% of entry fees
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="card">
              <h3 style={{ marginBottom: '24px' }}>Recent Competitions</h3>
              <table className="table">
                <thead>
                  <tr>
                    <th>Competition</th>
                    <th>Status</th>
                    <th>Participants</th>
                    <th>Prize Pool</th>
                    <th>Revenue</th>
                    <th>Top Yield</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentCompetitions.slice(0, 5).map((competition) => (
                    <tr key={competition.id}>
                      <td style={{ fontWeight: '600' }}>{competition.name}</td>
                      <td>
                        <span 
                          className="status-badge"
                          style={{ 
                            background: getStatusColor(competition.status),
                            color: 'white',
                            textTransform: 'uppercase'
                          }}
                        >
                          {competition.status}
                        </span>
                      </td>
                      <td>{competition.participants}</td>
                      <td style={{ fontWeight: '600' }}>{formatCurrency(competition.prizePool)}</td>
                      <td style={{ color: '#28a745', fontWeight: '600' }}>{formatCurrency(competition.revenue)}</td>
                      <td style={{ color: '#667eea', fontWeight: '600' }}>
                        {competition.topYield > 0 ? `+${competition.topYield}%` : '-'}
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <Link 
                            to={`/competition/${competition.id}`}
                            className="btn btn-secondary"
                            style={{ padding: '4px 8px', fontSize: '12px' }}
                          >
                            <Eye size={12} />
                          </Link>
                          <button 
                            className="btn btn-secondary"
                            style={{ padding: '4px 8px', fontSize: '12px' }}
                          >
                            <Edit size={12} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Competitions Tab */}
        {activeTab === 'competitions' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3>All Competitions</h3>
              <div style={{ display: 'flex', gap: '12px' }}>
                <select 
                  style={{ 
                    padding: '8px 12px', 
                    border: '1px solid #ddd', 
                    borderRadius: '4px',
                    background: 'white'
                  }}
                >
                  <option value="all">All Status</option>
                  <option value="live">Live</option>
                  <option value="upcoming">Upcoming</option>
                  <option value="completed">Completed</option>
                </select>
                <Link to="/create" className="btn btn-primary">
                  <Plus size={16} style={{ marginRight: '8px' }} />
                  New Competition
                </Link>
              </div>
            </div>

            <div className="card">
              <table className="table">
                <thead>
                  <tr>
                    <th>Competition</th>
                    <th>Status</th>
                    <th>Participants</th>
                    <th>Prize Pool</th>
                    <th>Start Date</th>
                    <th>End Date</th>
                    <th>Revenue</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentCompetitions.map((competition) => (
                    <tr key={competition.id}>
                      <td style={{ fontWeight: '600' }}>{competition.name}</td>
                      <td>
                        <span 
                          className="status-badge"
                          style={{ 
                            background: getStatusColor(competition.status),
                            color: 'white',
                            textTransform: 'uppercase'
                          }}
                        >
                          {competition.status}
                        </span>
                      </td>
                      <td>{competition.participants}</td>
                      <td style={{ fontWeight: '600' }}>{formatCurrency(competition.prizePool)}</td>
                      <td style={{ fontSize: '14px', color: '#6c757d' }}>{competition.startDate}</td>
                      <td style={{ fontSize: '14px', color: '#6c757d' }}>{competition.endDate}</td>
                      <td style={{ color: '#28a745', fontWeight: '600' }}>{formatCurrency(competition.revenue)}</td>
                      <td>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <Link 
                            to={`/competition/${competition.id}`}
                            className="btn btn-secondary"
                            style={{ padding: '4px 8px', fontSize: '12px' }}
                          >
                            <Eye size={12} />
                          </Link>
                          <button 
                            className="btn btn-secondary"
                            style={{ padding: '4px 8px', fontSize: '12px' }}
                          >
                            <Edit size={12} />
                          </button>
                          {competition.status === 'upcoming' && (
                            <button 
                              className="btn"
                              style={{ 
                                padding: '4px 8px', 
                                fontSize: '12px',
                                background: '#dc3545',
                                color: 'white',
                                border: 'none'
                              }}
                            >
                              <Trash2 size={12} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3>User Analytics</h3>
              <select 
                value={selectedTimeframe}
                onChange={(e) => setSelectedTimeframe(e.target.value)}
                style={{ 
                  padding: '8px 12px', 
                  border: '1px solid #ddd', 
                  borderRadius: '4px',
                  background: 'white'
                }}
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '32px' }}>
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                  <Users size={24} color="#667eea" style={{ marginRight: '12px' }} />
                  <h4 style={{ margin: 0 }}>New Users</h4>
                </div>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#667eea', marginBottom: '8px' }}>
                  {userAnalytics.newUsers[selectedTimeframe].toLocaleString()}
                </div>
                <div style={{ fontSize: '14px', color: '#6c757d' }}>Users registered in selected period</div>
              </div>

              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                  <TrendingUp size={24} color="#28a745" style={{ marginRight: '12px' }} />
                  <h4 style={{ margin: 0 }}>Active Users</h4>
                </div>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#28a745', marginBottom: '8px' }}>
                  {userAnalytics.activeUsers[selectedTimeframe].toLocaleString()}
                </div>
                <div style={{ fontSize: '14px', color: '#6c757d' }}>Users active in selected period</div>
              </div>

              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                  <BarChart3 size={24} color="#ffc107" style={{ marginRight: '12px' }} />
                  <h4 style={{ margin: 0 }}>Retention Rate</h4>
                </div>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#ffc107', marginBottom: '8px' }}>
                  {userAnalytics.retention[selectedTimeframe]}%
                </div>
                <div style={{ fontSize: '14px', color: '#6c757d' }}>User retention for selected period</div>
              </div>
            </div>

            <div className="card">
              <h4 style={{ marginBottom: '16px' }}>User Engagement Insights</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                <div style={{ padding: '16px', background: '#f8f9fa', borderRadius: '8px' }}>
                  <div style={{ fontSize: '1.25rem', fontWeight: '600', color: '#667eea' }}>2.3</div>
                  <div style={{ fontSize: '14px', color: '#6c757d' }}>Avg competitions per user</div>
                </div>
                <div style={{ padding: '16px', background: '#f8f9fa', borderRadius: '8px' }}>
                  <div style={{ fontSize: '1.25rem', fontWeight: '600', color: '#28a745' }}>$1,250</div>
                  <div style={{ fontSize: '14px', color: '#6c757d' }}>Avg portfolio value</div>
                </div>
                <div style={{ padding: '16px', background: '#f8f9fa', borderRadius: '8px' }}>
                  <div style={{ fontSize: '1.25rem', fontWeight: '600', color: '#ffc107' }}>15.7</div>
                  <div style={{ fontSize: '14px', color: '#6c757d' }}>Avg domains per user</div>
                </div>
                <div style={{ padding: '16px', background: '#f8f9fa', borderRadius: '8px' }}>
                  <div style={{ fontSize: '1.25rem', fontWeight: '600', color: '#dc3545' }}>72%</div>
                  <div style={{ fontSize: '14px', color: '#6c757d' }}>Competition completion rate</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div>
            <h3 style={{ marginBottom: '24px' }}>Platform Analytics</h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '32px' }}>
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                  <DollarSign size={24} color="#667eea" style={{ marginRight: '12px' }} />
                  <h4 style={{ margin: 0 }}>Total Volume</h4>
                </div>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#667eea', marginBottom: '8px' }}>
                  {formatCurrency(platformMetrics.totalVolume)}
                </div>
                <div style={{ fontSize: '14px', color: '#6c757d' }}>Total trading volume</div>
              </div>

              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                  <TrendingUp size={24} color="#28a745" style={{ marginRight: '12px' }} />
                  <h4 style={{ margin: 0 }}>Avg Transaction</h4>
                </div>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#28a745', marginBottom: '8px' }}>
                  {formatCurrency(platformMetrics.avgTransactionSize)}
                </div>
                <div style={{ fontSize: '14px', color: '#6c757d' }}>Average transaction size</div>
              </div>

              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                  <BarChart3 size={24} color="#ffc107" style={{ marginRight: '12px' }} />
                  <h4 style={{ margin: 0 }}>Total Transactions</h4>
                </div>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#ffc107', marginBottom: '8px' }}>
                  {platformMetrics.totalTransactions.toLocaleString()}
                </div>
                <div style={{ fontSize: '14px', color: '#6c757d' }}>Completed transactions</div>
              </div>

              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                  <AlertCircle size={24} color="#dc3545" style={{ marginRight: '12px' }} />
                  <h4 style={{ margin: 0 }}>Success Rate</h4>
                </div>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#dc3545', marginBottom: '8px' }}>
                  {platformMetrics.successRate}%
                </div>
                <div style={{ fontSize: '14px', color: '#6c757d' }}>Transaction success rate</div>
              </div>
            </div>

            <div className="card">
              <h4 style={{ marginBottom: '16px' }}>Performance Insights</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                <div>
                  <h5 style={{ marginBottom: '12px', color: '#667eea' }}>Top Performing Competitions</h5>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: '#f8f9fa', borderRadius: '4px' }}>
                      <span style={{ fontSize: '14px' }}>Premium .com Championship</span>
                      <span style={{ fontSize: '14px', fontWeight: '600', color: '#28a745' }}>456 participants</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: '#f8f9fa', borderRadius: '4px' }}>
                      <span style={{ fontSize: '14px' }}>High-Yield Domain Challenge</span>
                      <span style={{ fontSize: '14px', fontWeight: '600', color: '#28a745' }}>234 participants</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: '#f8f9fa', borderRadius: '4px' }}>
                      <span style={{ fontSize: '14px' }}>Winter Domain Sprint</span>
                      <span style={{ fontSize: '14px', fontWeight: '600', color: '#28a745' }}>178 participants</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h5 style={{ marginBottom: '12px', color: '#ffc107' }}>Revenue by Competition Type</h5>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: '#f8f9fa', borderRadius: '4px' }}>
                      <span style={{ fontSize: '14px' }}>Premium Competitions</span>
                      <span style={{ fontSize: '14px', fontWeight: '600', color: '#ffc107' }}>$75,000</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: '#f8f9fa', borderRadius: '4px' }}>
                      <span style={{ fontSize: '14px' }}>Standard Competitions</span>
                      <span style={{ fontSize: '14px', fontWeight: '600', color: '#ffc107' }}>$35,000</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: '#f8f9fa', borderRadius: '4px' }}>
                      <span style={{ fontSize: '14px' }}>Quick Challenges</span>
                      <span style={{ fontSize: '14px', fontWeight: '600', color: '#ffc107' }}>$15,000</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard