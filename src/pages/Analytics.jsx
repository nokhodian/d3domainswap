import React, { useState } from 'react'
import { BarChart3, TrendingUp, Users, DollarSign, Globe, Trophy, Calendar, Filter, Download, RefreshCw } from 'lucide-react'

const Analytics = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('30d')
  const [selectedMetric, setSelectedMetric] = useState('revenue')
  const [selectedCategory, setSelectedCategory] = useState('all')

  // Mock analytics data
  const analyticsData = {
    overview: {
      totalRevenue: 125000,
      totalUsers: 2847,
      totalCompetitions: 45,
      totalDomains: 15847,
      avgYield: 67.3,
      platformGrowth: 23.5
    },
    timeSeriesData: {
      revenue: {
        '7d': [12000, 15000, 18000, 22000, 19000, 25000, 28000],
        '30d': [85000, 92000, 88000, 95000, 102000, 98000, 105000, 112000, 108000, 115000, 125000],
        '90d': [45000, 52000, 58000, 65000, 72000, 78000, 85000, 92000, 98000, 105000, 112000, 125000]
      },
      users: {
        '7d': [180, 220, 195, 240, 210, 280, 320],
        '30d': [1200, 1350, 1480, 1620, 1750, 1890, 2020, 2150, 2280, 2410, 2540, 2670, 2800, 2847],
        '90d': [800, 950, 1100, 1250, 1400, 1550, 1700, 1850, 2000, 2150, 2300, 2450, 2600, 2750, 2847]
      },
      competitions: {
        '7d': [2, 3, 1, 4, 2, 3, 2],
        '30d': [35, 37, 39, 41, 42, 43, 44, 45],
        '90d': [15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45]
      }
    },
    competitionTypes: {
      premium: { count: 15, revenue: 75000, avgParticipants: 320 },
      standard: { count: 20, revenue: 35000, avgParticipants: 180 },
      quick: { count: 10, revenue: 15000, avgParticipants: 95 }
    },
    domainCategories: {
      '.com': { count: 8500, avgValue: 3200, totalValue: 27200000 },
      '.org': { count: 2800, avgValue: 1800, totalValue: 5040000 },
      '.net': { count: 2200, avgValue: 2100, totalValue: 4620000 },
      '.io': { count: 1500, avgValue: 2800, totalValue: 4200000 },
      '.ai': { count: 847, avgValue: 4500, totalValue: 3811500 }
    },
    topPerformers: {
      users: [
        { rank: 1, address: '0x1234...5678', totalYield: 245.7, competitions: 8, winnings: 15000 },
        { rank: 2, address: '0x2345...6789', totalYield: 198.3, competitions: 6, winnings: 12500 },
        { rank: 3, address: '0x3456...7890', totalYield: 187.9, competitions: 7, winnings: 10000 },
        { rank: 4, address: '0x4567...8901', totalYield: 156.4, competitions: 5, winnings: 8500 },
        { rank: 5, address: '0x5678...9012', totalYield: 142.8, competitions: 4, winnings: 7000 }
      ],
      competitions: [
        { name: 'Premium .com Championship', participants: 456, prizePool: 100000, yield: 189.3 },
        { name: 'High-Yield Domain Challenge', participants: 234, prizePool: 50000, yield: 156.7 },
        { name: 'Winter Domain Sprint', participants: 178, prizePool: 75000, yield: 142.8 },
        { name: 'Quick Flip Challenge', participants: 89, prizePool: 25000, yield: 124.5 },
        { name: 'Beginner Trading Cup', participants: 67, prizePool: 15000, yield: 89.4 }
      ]
    },
    marketTrends: {
      domainPrices: {
        trending: ['+15.3%', '+12.7%', '+8.9%', '+6.2%', '+4.1%'],
        categories: ['AI/ML', 'Crypto', 'Tech', 'Finance', 'Health']
      },
      yieldTrends: {
        avgYield: 67.3,
        topYield: 245.7,
        medianYield: 45.2,
        volatility: 23.8
      }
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

  const formatPercentage = (value) => {
    return `${value >= 0 ? '+' : ''}${value}%`
  }

  const getTimeframeLabel = (timeframe) => {
    switch (timeframe) {
      case '7d': return 'Last 7 days'
      case '30d': return 'Last 30 days'
      case '90d': return 'Last 90 days'
      default: return 'Last 30 days'
    }
  }

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', paddingTop: '40px' }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <div>
            <h1 style={{ margin: '0 0 12px 0', fontSize: '2.5rem', fontFamily: 'Quantico, sans-serif', textTransform: 'lowercase', color: 'var(--text-primary)' }}>platform analytics</h1>
            <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '1.1rem' }}>comprehensive insights and performance metrics</p>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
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
              <option value="7d">last 7 days</option>
              <option value="30d">last 30 days</option>
              <option value="90d">last 90 days</option>
            </select>
            <button className="btn btn-secondary" style={{ textTransform: 'lowercase' }}>
              <Download size={16} style={{ marginRight: '8px' }} />
              export
            </button>
            <button className="btn btn-secondary" style={{ textTransform: 'lowercase' }}>
              <RefreshCw size={16} style={{ marginRight: '8px' }} />
              refresh
            </button>
          </div>
        </div>

        {/* Key Metrics Overview */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '32px' }}>
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
              <DollarSign size={20} color="var(--purple-primary)" style={{ marginRight: '8px' }} />
              <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-secondary)', textTransform: 'lowercase' }}>total revenue</span>
            </div>
            <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--purple-primary)', marginBottom: '4px', fontFamily: 'Quantico, sans-serif' }}>
              {formatCurrency(analyticsData.overview.totalRevenue)}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--accent-green)' }}>+{analyticsData.overview.platformGrowth}% growth</div>
          </div>

          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
              <Users size={20} color="var(--accent-green)" style={{ marginRight: '8px' }} />
              <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-secondary)', textTransform: 'lowercase' }}>total users</span>
            </div>
            <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--accent-green)', marginBottom: '4px', fontFamily: 'Quantico, sans-serif' }}>
              {analyticsData.overview.totalUsers.toLocaleString()}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--accent-green)' }}>+18% this month</div>
          </div>

          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
              <Trophy size={20} color="var(--accent-yellow)" style={{ marginRight: '8px' }} />
              <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-secondary)', textTransform: 'lowercase' }}>competitions</span>
            </div>
            <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--accent-yellow)', marginBottom: '4px', fontFamily: 'Quantico, sans-serif' }}>
              {analyticsData.overview.totalCompetitions}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--accent-green)' }}>+12% this month</div>
          </div>

          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
              <Globe size={20} color="var(--accent-red)" style={{ marginRight: '8px' }} />
              <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-secondary)', textTransform: 'lowercase' }}>total domains</span>
            </div>
            <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--accent-red)', marginBottom: '4px', fontFamily: 'Quantico, sans-serif' }}>
              {analyticsData.overview.totalDomains.toLocaleString()}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--accent-green)' }}>+8% this month</div>
          </div>

          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
              <TrendingUp size={20} color="var(--purple-secondary)" style={{ marginRight: '8px' }} />
              <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-secondary)', textTransform: 'lowercase' }}>avg yield</span>
            </div>
            <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--purple-secondary)', marginBottom: '4px', fontFamily: 'Quantico, sans-serif' }}>
              {analyticsData.overview.avgYield}%
            </div>
            <div style={{ fontSize: '12px', color: 'var(--accent-green)' }}>+5.2% this month</div>
          </div>
        </div>

        {/* Charts Section */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginBottom: '32px' }}>
          {/* Main Chart */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ color: 'var(--text-primary)', textTransform: 'lowercase', fontFamily: 'Quantico, sans-serif' }}>performance trends</h3>
              <div style={{ display: 'flex', gap: '12px' }}>
                <select 
                  value={selectedMetric}
                  onChange={(e) => setSelectedMetric(e.target.value)}
                  style={{ 
                    padding: '6px 10px', 
                    border: '1px solid #ddd', 
                    borderRadius: '4px',
                    background: 'white',
                    fontSize: '14px'
                  }}
                >
                  <option value="revenue">revenue</option>
                  <option value="users">users</option>
                  <option value="competitions">competitions</option>
                </select>
              </div>
            </div>
            
            {/* Mock Chart Visualization */}
            <div style={{ 
              height: '300px', 
              background: 'linear-gradient(135deg, var(--purple-primary) 0%, var(--purple-dark) 100%)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-primary)',
              fontSize: '18px',
              fontWeight: '600',
              fontFamily: 'Quantico, sans-serif',
              textTransform: 'lowercase'
            }}>
              📊 {selectedMetric.charAt(0).toUpperCase() + selectedMetric.slice(1)} Chart - {getTimeframeLabel(selectedTimeframe)}
            </div>
          </div>

          {/* Competition Types */}
          <div className="card">
            <h3 style={{ marginBottom: '20px', color: 'var(--text-primary)', textTransform: 'lowercase', fontFamily: 'Quantico, sans-serif' }}>competition types</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {Object.entries(analyticsData.competitionTypes).map(([type, data]) => (
                <div key={type} style={{ padding: '20px', background: 'var(--bg-tertiary)', borderRadius: '8px', border: '1px solid var(--border-primary)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontWeight: '600', textTransform: 'lowercase', color: 'var(--text-primary)' }}>{type}</span>
                    <span style={{ fontSize: '14px', color: 'var(--text-muted)', textTransform: 'lowercase' }}>{data.count} competitions</span>
                  </div>
                  <div style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--purple-primary)', marginBottom: '4px', fontFamily: 'Quantico, sans-serif' }}>
                    {formatCurrency(data.revenue)}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'lowercase' }}>
                    avg {data.avgParticipants} participants
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Domain Categories & Market Trends */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
          {/* Domain Categories */}
          <div className="card">
            <h3 style={{ marginBottom: '20px', color: 'var(--text-primary)', textTransform: 'lowercase', fontFamily: 'Quantico, sans-serif' }}>domain categories</h3>
            <table className="table">
              <thead>
                <tr>
                  <th style={{ textTransform: 'lowercase' }}>extension</th>
                  <th style={{ textTransform: 'lowercase' }}>count</th>
                  <th style={{ textTransform: 'lowercase' }}>avg value</th>
                  <th style={{ textTransform: 'lowercase' }}>total value</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(analyticsData.domainCategories).map(([extension, data]) => (
                  <tr key={extension}>
                    <td style={{ fontWeight: '600', color: 'var(--text-primary)', fontFamily: 'monospace' }}>{extension}</td>
                    <td style={{ color: 'var(--text-secondary)' }}>{data.count.toLocaleString()}</td>
                    <td style={{ color: 'var(--text-secondary)' }}>{formatCurrency(data.avgValue)}</td>
                    <td style={{ fontWeight: '700', color: 'var(--purple-primary)', fontFamily: 'Quantico, sans-serif' }}>{formatCurrency(data.totalValue)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Market Trends */}
          <div className="card">
            <h3 style={{ marginBottom: '20px', color: 'var(--text-primary)', textTransform: 'lowercase', fontFamily: 'Quantico, sans-serif' }}>market trends</h3>
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ fontSize: '16px', marginBottom: '12px', color: 'var(--purple-primary)', textTransform: 'lowercase' }}>trending categories</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {analyticsData.marketTrends.domainPrices.categories.map((category, index) => (
                  <div key={category} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: 'var(--bg-tertiary)', borderRadius: '6px', border: '1px solid var(--border-primary)' }}>
                    <span style={{ fontSize: '14px', color: 'var(--text-primary)', textTransform: 'lowercase' }}>{category}</span>
                    <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--accent-green)', fontFamily: 'Quantico, sans-serif' }}>
                      {analyticsData.marketTrends.domainPrices.trending[index]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 style={{ fontSize: '16px', marginBottom: '12px', color: 'var(--purple-primary)', textTransform: 'lowercase' }}>yield statistics</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div style={{ padding: '16px', background: 'var(--bg-tertiary)', borderRadius: '6px', textAlign: 'center', border: '1px solid var(--border-primary)' }}>
                  <div style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--accent-green)', fontFamily: 'Quantico, sans-serif' }}>
                    {analyticsData.marketTrends.yieldTrends.avgYield}%
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'lowercase' }}>average</div>
                </div>
                <div style={{ padding: '16px', background: 'var(--bg-tertiary)', borderRadius: '6px', textAlign: 'center', border: '1px solid var(--border-primary)' }}>
                  <div style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--purple-primary)', fontFamily: 'Quantico, sans-serif' }}>
                    {analyticsData.marketTrends.yieldTrends.topYield}%
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'lowercase' }}>top yield</div>
                </div>
                <div style={{ padding: '16px', background: 'var(--bg-tertiary)', borderRadius: '6px', textAlign: 'center', border: '1px solid var(--border-primary)' }}>
                  <div style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--accent-yellow)', fontFamily: 'Quantico, sans-serif' }}>
                    {analyticsData.marketTrends.yieldTrends.medianYield}%
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'lowercase' }}>median</div>
                </div>
                <div style={{ padding: '16px', background: 'var(--bg-tertiary)', borderRadius: '6px', textAlign: 'center', border: '1px solid var(--border-primary)' }}>
                  <div style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--accent-red)', fontFamily: 'Quantico, sans-serif' }}>
                    {analyticsData.marketTrends.yieldTrends.volatility}%
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'lowercase' }}>volatility</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Top Performers */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          {/* Top Users */}
          <div className="card">
            <h3 style={{ marginBottom: '20px', color: 'var(--text-primary)', textTransform: 'lowercase', fontFamily: 'Quantico, sans-serif' }}>top performing users</h3>
            <table className="table">
              <thead>
                <tr>
                  <th style={{ textTransform: 'lowercase' }}>rank</th>
                  <th style={{ textTransform: 'lowercase' }}>user</th>
                  <th style={{ textTransform: 'lowercase' }}>total yield</th>
                  <th style={{ textTransform: 'lowercase' }}>winnings</th>
                </tr>
              </thead>
              <tbody>
                {analyticsData.topPerformers.users.map((user) => (
                  <tr key={user.rank}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {user.rank <= 3 && (
                          <Trophy size={16} color={user.rank === 1 ? '#ffd700' : user.rank === 2 ? '#c0c0c0' : '#cd7f32'} />
                        )}
                        <span style={{ fontWeight: '600' }}>#{user.rank}</span>
                      </div>
                    </td>
                    <td style={{ fontFamily: 'monospace', fontSize: '14px', color: 'var(--text-secondary)' }}>{user.address}</td>
                    <td style={{ color: 'var(--accent-green)', fontWeight: '700', fontFamily: 'Quantico, sans-serif' }}>+{user.totalYield}%</td>
                    <td style={{ color: 'var(--purple-primary)', fontWeight: '700', fontFamily: 'Quantico, sans-serif' }}>{formatCurrency(user.winnings)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Top Competitions */}
          <div className="card">
            <h3 style={{ marginBottom: '20px', color: 'var(--text-primary)', textTransform: 'lowercase', fontFamily: 'Quantico, sans-serif' }}>top competitions</h3>
            <table className="table">
              <thead>
                <tr>
                  <th style={{ textTransform: 'lowercase' }}>competition</th>
                  <th style={{ textTransform: 'lowercase' }}>participants</th>
                  <th style={{ textTransform: 'lowercase' }}>prize pool</th>
                  <th style={{ textTransform: 'lowercase' }}>top yield</th>
                </tr>
              </thead>
              <tbody>
                {analyticsData.topPerformers.competitions.map((competition, index) => (
                  <tr key={index}>
                    <td style={{ fontWeight: '600', fontSize: '14px', color: 'var(--text-primary)' }}>{competition.name}</td>
                    <td style={{ color: 'var(--text-secondary)' }}>{competition.participants}</td>
                    <td style={{ fontWeight: '700', color: 'var(--purple-primary)', fontFamily: 'Quantico, sans-serif' }}>{formatCurrency(competition.prizePool)}</td>
                    <td style={{ color: 'var(--accent-green)', fontWeight: '700', fontFamily: 'Quantico, sans-serif' }}>+{competition.yield}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics