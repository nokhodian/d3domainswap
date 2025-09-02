import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Check, Info, Calendar, DollarSign, Settings, Eye } from 'lucide-react'

const CompetitionCreation = ({ walletConnected }) => {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    template: '',
    duration: 30,
    startDate: '',
    entryFee: 100,
    prizePool: 10000,
    maxParticipants: 100,
    allowedDomains: ['com', 'net', 'org'],
    minPortfolioValue: 1000,
    maxDomains: 50,
    transparencyLevel: 'high',
    cashStrategy: true,
    autoFinalize: true
  })

  const templates = [
    {
      id: 'high-yield',
      name: 'High-Yield Focus',
      description: 'Competition focused on maximizing portfolio returns',
      settings: {
        duration: 60,
        entryFee: 500,
        minPortfolioValue: 5000,
        maxDomains: 30
      }
    },
    {
      id: 'beginner',
      name: 'Beginner Friendly',
      description: 'Perfect for newcomers to domain trading',
      settings: {
        duration: 30,
        entryFee: 25,
        minPortfolioValue: 500,
        maxDomains: 20
      }
    },
    {
      id: 'premium',
      name: 'Premium Domains Only',
      description: 'Elite competition for premium domain investments',
      settings: {
        duration: 90,
        entryFee: 1000,
        minPortfolioValue: 10000,
        maxDomains: 15
      }
    },
    {
      id: 'custom',
      name: 'Custom Setup',
      description: 'Create your own rules and parameters',
      settings: {}
    }
  ]

  const steps = [
    { number: 1, title: 'Basic Details', icon: Info },
    { number: 2, title: 'Template & Rules', icon: Settings },
    { number: 3, title: 'Timing & Fees', icon: Calendar },
    { number: 4, title: 'Review & Deploy', icon: Eye }
  ]

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleTemplateSelect = (template) => {
    setFormData(prev => ({
      ...prev,
      template: template.id,
      ...template.settings
    }))
  }

  const nextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const handleSubmit = () => {
    // Simulate competition creation
    alert('Competition created successfully!')
    navigate('/dashboard/1')
  }

  if (!walletConnected) {
    return (
      <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', paddingTop: '80px' }}>
        <div className="container">
          <div className="card" style={{ textAlign: 'center', maxWidth: '500px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '16px', color: 'var(--text-primary)', textTransform: 'lowercase', fontFamily: 'Quantico, sans-serif' }}>wallet connection required</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
              you need to connect your wallet to create a competition.
            </p>
            <button className="btn btn-primary" style={{ textTransform: 'lowercase' }}>
              connect wallet
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', paddingTop: '40px' }}>
      <div className="container">
        <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
          {/* Progress Bar */}
          <div style={{ marginBottom: '40px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              {steps.map((step) => {
                const Icon = step.icon
                const isActive = currentStep === step.number
                const isCompleted = currentStep > step.number
                
                return (
                  <div key={step.number} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: isCompleted ? 'var(--accent-green)' : isActive ? 'var(--purple-primary)' : 'var(--border-primary)',
                      color: isCompleted || isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '8px'
                    }}>
                      {isCompleted ? <Check size={20} /> : <Icon size={20} />}
                    </div>
                    <span style={{ fontSize: '14px', textAlign: 'center', color: isActive ? 'var(--purple-primary)' : 'var(--text-muted)', textTransform: 'lowercase' }}>
                      {step.title}
                    </span>
                  </div>
                )
              })}
            </div>
            
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
              />
            </div>
          </div>

          {/* Step Content */}
          {currentStep === 1 && (
            <div>
              <h2 style={{ marginBottom: '24px', color: 'var(--text-primary)', textTransform: 'lowercase', fontFamily: 'Quantico, sans-serif' }}>basic competition details</h2>
              
              <div className="form-group" style={{ marginBottom: '24px' }}>
                <label style={{ textTransform: 'lowercase' }}>competition name *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter competition name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                />
              </div>
              
              <div className="form-group" style={{ marginBottom: '24px' }}>
                <label style={{ textTransform: 'lowercase' }}>description *</label>
                <textarea
                  className="form-control"
                  rows="4"
                  placeholder="Describe your competition..."
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  style={{ resize: 'vertical' }}
                />
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div>
              <h2 style={{ marginBottom: '24px', color: 'var(--text-primary)', textTransform: 'lowercase', fontFamily: 'Quantico, sans-serif' }}>choose template & rules</h2>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginBottom: '32px' }}>
                {templates.map((template) => (
                  <div
                    key={template.id}
                    onClick={() => handleTemplateSelect(template)}
                    style={{
                      padding: '24px',
                      border: `2px solid ${formData.template === template.id ? 'var(--purple-primary)' : 'var(--border-primary)'}`,
                      borderRadius: '12px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      background: formData.template === template.id ? 'rgba(124, 58, 237, 0.1)' : 'var(--bg-tertiary)'
                    }}
                  >
                    <h4 style={{ marginBottom: '8px', color: 'var(--text-primary)', textTransform: 'lowercase' }}>{template.name}</h4>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '0' }}>
                      {template.description}
                    </p>
                  </div>
                ))}
              </div>
              
              {formData.template && (
                <div>
                  <h3 style={{ marginBottom: '16px', color: 'var(--text-primary)', textTransform: 'lowercase', fontFamily: 'Quantico, sans-serif' }}>competition rules</h3>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                    <div className="form-group">
                      <label style={{ textTransform: 'lowercase' }}>allowed domain extensions</label>
                      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                        {['.com', '.net', '.org', '.io', '.co'].map((ext) => (
                          <label key={ext} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <input
                              type="checkbox"
                              checked={formData.allowedDomains.includes(ext.slice(1))}
                              onChange={(e) => {
                                const domain = ext.slice(1)
                                if (e.target.checked) {
                                  handleInputChange('allowedDomains', [...formData.allowedDomains, domain])
                                } else {
                                  handleInputChange('allowedDomains', formData.allowedDomains.filter(d => d !== domain))
                                }
                              }}
                            />
                            {ext}
                          </label>
                        ))}
                      </div>
                    </div>
                    
                    <div className="form-group">
                      <label style={{ textTransform: 'lowercase' }}>maximum domains per portfolio</label>
                      <input
                        type="number"
                        className="form-control"
                        value={formData.maxDomains}
                        onChange={(e) => handleInputChange('maxDomains', parseInt(e.target.value))}
                      />
                    </div>
                    
                    <div className="form-group">
                      <label style={{ textTransform: 'lowercase' }}>minimum portfolio value ($)</label>
                      <input
                        type="number"
                        className="form-control"
                        value={formData.minPortfolioValue}
                        onChange={(e) => handleInputChange('minPortfolioValue', parseInt(e.target.value))}
                      />
                    </div>
                    
                    <div className="form-group">
                      <label style={{ textTransform: 'lowercase' }}>transparency level</label>
                      <select
                        className="form-control"
                        value={formData.transparencyLevel}
                        onChange={(e) => handleInputChange('transparencyLevel', e.target.value)}
                      >
                        <option value="high">high - all trades visible</option>
                        <option value="medium">medium - portfolio values only</option>
                        <option value="low">low - rankings only</option>
                      </select>
                    </div>
                  </div>
                  
                  <div style={{ marginTop: '24px' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <input
                        type="checkbox"
                        checked={formData.cashStrategy}
                        onChange={(e) => handleInputChange('cashStrategy', e.target.checked)}
                      />
                      allow cash holding strategies
                    </label>
                  </div>
                </div>
              )}
            </div>
          )}

          {currentStep === 3 && (
            <div>
              <h2 style={{ marginBottom: '24px', color: 'var(--text-primary)', textTransform: 'lowercase', fontFamily: 'Quantico, sans-serif' }}>timing & financial settings</h2>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <div className="form-group">
                  <label style={{ textTransform: 'lowercase' }}>competition duration (days)</label>
                  <input
                    type="number"
                    className="form-control"
                    value={formData.duration}
                    onChange={(e) => handleInputChange('duration', parseInt(e.target.value))}
                  />
                </div>
                
                <div className="form-group">
                  <label style={{ textTransform: 'lowercase' }}>start date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={formData.startDate}
                    onChange={(e) => handleInputChange('startDate', e.target.value)}
                  />
                </div>
                
                <div className="form-group">
                  <label style={{ textTransform: 'lowercase' }}>entry fee ($)</label>
                  <input
                    type="number"
                    className="form-control"
                    value={formData.entryFee}
                    onChange={(e) => handleInputChange('entryFee', parseInt(e.target.value))}
                  />
                </div>
                
                <div className="form-group">
                  <label style={{ textTransform: 'lowercase' }}>prize pool ($)</label>
                  <input
                    type="number"
                    className="form-control"
                    value={formData.prizePool}
                    onChange={(e) => handleInputChange('prizePool', parseInt(e.target.value))}
                  />
                </div>
                
                <div className="form-group">
                  <label style={{ textTransform: 'lowercase' }}>maximum participants</label>
                  <input
                    type="number"
                    className="form-control"
                    value={formData.maxParticipants}
                    onChange={(e) => handleInputChange('maxParticipants', parseInt(e.target.value))}
                  />
                </div>
              </div>
              
              <div style={{ marginTop: '24px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input
                    type="checkbox"
                    checked={formData.autoFinalize}
                    onChange={(e) => handleInputChange('autoFinalize', e.target.checked)}
                  />
                  automatically finalize winners when competition ends
                </label>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div>
              <h2 style={{ marginBottom: '24px', color: 'var(--text-primary)', textTransform: 'lowercase', fontFamily: 'Quantico, sans-serif' }}>review & deploy</h2>
              
              <div style={{ background: 'var(--bg-tertiary)', padding: '24px', borderRadius: '12px', marginBottom: '24px', border: '1px solid var(--border-primary)' }}>
                <h3 style={{ marginBottom: '16px', color: 'var(--text-primary)', textTransform: 'lowercase', fontFamily: 'Quantico, sans-serif' }}>competition summary</h3>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <strong style={{ color: 'var(--text-secondary)', textTransform: 'lowercase' }}>name:</strong> <span style={{ color: 'var(--text-primary)' }}>{formData.name || 'untitled competition'}</span>
                  </div>
                  <div>
                    <strong style={{ color: 'var(--text-secondary)', textTransform: 'lowercase' }}>template:</strong> <span style={{ color: 'var(--text-primary)' }}>{templates.find(t => t.id === formData.template)?.name || 'none'}</span>
                  </div>
                  <div>
                    <strong style={{ color: 'var(--text-secondary)', textTransform: 'lowercase' }}>duration:</strong> <span style={{ color: 'var(--text-primary)' }}>{formData.duration} days</span>
                  </div>
                  <div>
                    <strong style={{ color: 'var(--text-secondary)', textTransform: 'lowercase' }}>entry fee:</strong> <span style={{ color: 'var(--text-primary)' }}>${formData.entryFee}</span>
                  </div>
                  <div>
                    <strong style={{ color: 'var(--text-secondary)', textTransform: 'lowercase' }}>prize pool:</strong> <span style={{ color: 'var(--purple-primary)', fontFamily: 'Quantico, sans-serif', fontWeight: '700' }}>${formData.prizePool.toLocaleString()}</span>
                  </div>
                  <div>
                    <strong style={{ color: 'var(--text-secondary)', textTransform: 'lowercase' }}>max participants:</strong> <span style={{ color: 'var(--text-primary)' }}>{formData.maxParticipants}</span>
                  </div>
                  <div>
                    <strong style={{ color: 'var(--text-secondary)', textTransform: 'lowercase' }}>allowed domains:</strong> <span style={{ color: 'var(--text-primary)' }}>{formData.allowedDomains.map(d => `.${d}`).join(', ')}</span>
                  </div>
                  <div>
                    <strong style={{ color: 'var(--text-secondary)', textTransform: 'lowercase' }}>min portfolio:</strong> <span style={{ color: 'var(--text-primary)' }}>${formData.minPortfolioValue.toLocaleString()}</span>
                  </div>
                </div>
                
                <div style={{ marginTop: '16px' }}>
                  <strong style={{ color: 'var(--text-secondary)', textTransform: 'lowercase' }}>description:</strong>
                  <p style={{ marginTop: '8px', color: 'var(--text-secondary)' }}>
                    {formData.description || 'no description provided'}
                  </p>
                </div>
              </div>
              
              <div style={{ background: 'rgba(245, 158, 11, 0.1)', padding: '20px', borderRadius: '12px', marginBottom: '24px', border: '1px solid var(--accent-yellow)' }}>
                <h4 style={{ color: 'var(--accent-yellow)', marginBottom: '12px', textTransform: 'lowercase', fontFamily: 'Quantico, sans-serif' }}>important notes</h4>
                <ul style={{ color: 'var(--text-secondary)', marginBottom: '0', paddingLeft: '20px' }}>
                  <li>competition settings cannot be changed after deployment</li>
                  <li>entry fees will be collected automatically when users join</li>
                  <li>prize distribution will occur based on final rankings</li>
                  <li>you will be charged a 5% platform fee from the prize pool</li>
                </ul>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px' }}>
            <button
              onClick={prevStep}
              className="btn btn-secondary"
              disabled={currentStep === 1}
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <ChevronLeft size={16} />
              previous
            </button>
            
            {currentStep < 4 ? (
              <button
                onClick={nextStep}
                className="btn btn-primary"
                style={{ display: 'flex', alignItems: 'center', gap: '8px', textTransform: 'lowercase' }}
              >
                next
                <ChevronRight size={16} />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="btn btn-success"
                style={{ display: 'flex', alignItems: 'center', gap: '8px', textTransform: 'lowercase' }}
              >
                <Check size={16} />
                deploy competition
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CompetitionCreation