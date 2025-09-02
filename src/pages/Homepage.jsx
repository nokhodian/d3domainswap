import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Users, Trophy, Clock, Search, Filter } from 'lucide-react'

const Homepage = ({ walletConnected }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sortBy, setSortBy] = useState('startDate')

  // Mock competition data
  const competitions = [
    {
      id: 1,
      name: "High-Yield Domain Challenge",
      status: "live",
      prizePool: "$50,000",
      participants: 234,
      startDate: "2024-01-15",
      endDate: "2024-02-15",
      entryFee: "$100",
      description: "Compete for the highest yield on premium domain portfolios"
    },
    {
      id: 2,
      name: "Beginner's Domain Trading",
      status: "upcoming",
      prizePool: "$10,000",
      participants: 89,
      startDate: "2024-02-01",
      endDate: "2024-03-01",
      entryFee: "$25",
      description: "Perfect for newcomers to domain trading"
    },
    {
      id: 3,
      name: "Premium .com Championship",
      status: "live",
      prizePool: "$100,000",
      participants: 456,
      startDate: "2024-01-10",
      endDate: "2024-03-10",
      entryFee: "$500",
      description: "Elite competition for premium .com domains only"
    },
    {
      id: 4,
      name: "Quick Flip Challenge",
      status: "completed",
      prizePool: "$25,000",
      participants: 178,
      startDate: "2023-12-01",
      endDate: "2023-12-31",
      entryFee: "$50",
      description: "Fast-paced 30-day domain flipping competition"
    }
  ]

  const filteredCompetitions = competitions
    .filter(comp => 
      (statusFilter === 'all' || comp.status === statusFilter) &&
      comp.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'startDate') return new Date(b.startDate) - new Date(a.startDate)
      if (sortBy === 'participants') return b.participants - a.participants
      if (sortBy === 'prizePool') return parseInt(b.prizePool.replace(/[^0-9]/g, '')) - parseInt(a.prizePool.replace(/[^0-9]/g, ''))
      return 0
    })

  const getStatusBadge = (status) => {
    const statusClasses = {
      live: 'status-badge status-live',
      upcoming: 'status-badge status-upcoming',
      completed: 'status-badge status-completed'
    }
    return <span className={statusClasses[status]}>{status}</span>
  }

  const getTimeRemaining = (endDate) => {
    const now = new Date()
    const end = new Date(endDate)
    const diff = end - now
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    return days > 0 ? `${days} days left` : 'Ended'
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>DomainSwap</h1>
          <p>Buy, Sell and Trade Top Properties</p>
          <Link to="/create-competition" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '16px 32px' }}>
            <Plus size={20} style={{ marginRight: '8px' }} />
           Start a Trading Competition
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ background: 'var(--bg-secondary)', padding: '80px 0' }}>
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">$2.5M</div>
              <div className="stat-label">Total Prize Pool</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">1,247</div>
              <div className="stat-label">Active Traders</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">89</div>
              <div className="stat-label">Live Competitions</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">156%</div>
              <div className="stat-label">Avg. ROI</div>
            </div>
          </div>
        </div>
      </section>

      {/* Competitions Section */}
      <section style={{ padding: '80px 0', background: 'var(--bg-primary)' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '50px', color: 'var(--text-primary)', fontSize: '2.5rem', fontFamily: 'Quantico, sans-serif', textTransform: 'lowercase' }}>active competitions</h2>
          
          {/* Filters */}
          <div className="filter-section">
            <div className="filter-row">
              <div className="form-group">
                <label>Search Competitions</label>
                <div style={{ position: 'relative' }}>
                  <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#6c757d' }} />
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search by name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ paddingLeft: '40px' }}
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label>Status</label>
                <select 
                  className="form-control" 
                  value={statusFilter} 
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Status</option>
                  <option value="live">Live</option>
                  <option value="upcoming">Upcoming</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>Sort By</label>
                <select 
                  className="form-control" 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="startDate">Start Date</option>
                  <option value="participants">Participants</option>
                  <option value="prizePool">Prize Pool</option>
                </select>
              </div>
            </div>
          </div>

          {/* Competition Grid */}
          <div className="grid grid-3">
            {filteredCompetitions.map(competition => (
              <Link 
                key={competition.id} 
                to={`/competition/${competition.id}`} 
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                    <h3 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--text-primary)', fontWeight: '600' }}>{competition.name}</h3>
                    {getStatusBadge(competition.status)}
                  </div>
                  
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '14px', lineHeight: '1.6' }}>
                    {competition.description}
                  </p>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                        <Trophy size={16} color="var(--purple-primary)" />
                        <span style={{ fontSize: '14px', color: 'var(--text-muted)', textTransform: 'lowercase' }}>prize pool</span>
                      </div>
                      <div style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--purple-primary)', fontFamily: 'Quantico, sans-serif' }}>
                        {competition.prizePool}
                      </div>
                    </div>
                    
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                        <Users size={16} color="var(--accent-green)" />
                        <span style={{ fontSize: '14px', color: 'var(--text-muted)', textTransform: 'lowercase' }}>participants</span>
                      </div>
                      <div style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--accent-green)', fontFamily: 'Quantico, sans-serif' }}>
                        {competition.participants}
                      </div>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '20px', borderTop: '1px solid var(--border-primary)' }}>
                    <div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'lowercase' }}>entry fee</div>
                      <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{competition.entryFee}</div>
                    </div>
                    
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--text-muted)' }}>
                        <Clock size={12} />
                        {competition.status === 'live' ? getTimeRemaining(competition.endDate) : 
                         competition.status === 'upcoming' ? `Starts ${new Date(competition.startDate).toLocaleDateString()}` :
                         'Completed'}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          {filteredCompetitions.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
              <h3 style={{ color: 'var(--text-primary)', marginBottom: '12px' }}>no competitions found</h3>
              <p>try adjusting your search criteria or create a new competition.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Homepage