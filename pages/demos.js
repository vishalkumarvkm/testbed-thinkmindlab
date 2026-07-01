import Head from 'next/head'
import Link from 'next/link'
import { useState, useEffect } from 'react'

// ============================================================================
// MVP DEMOS DATABASE
// ============================================================================
const MVP_DEMOS = [
  {
    id: 'montefiore-home',
    name: 'Montefiore Medical Center (Home)',
    description: 'Official landing page and dashboard portal for Montefiore Medical Center. Access partner integrations and healthcare resources.',
    category: 'Healthcare',
    status: 'active',
    statusBadge: 'LIVE',
    statusBadgeColor: '#10b981',
    statusBadgeBg: '#ecfdf5',
    icon: 'health',
    url: 'https://testbed.thinkmindlabs.com/mtra-home',
    username: 'demo',
    password: 'Montefiore@2026',
    features: ['Dashboard Portal', 'Clinical Resources', 'Partner Integration'],
  },
  {
    id: 'montefiore-mtra',
    name: 'Montefiore Resident Assistant (MTRA)',
    description: 'Clinical AI virtual assistant for doctor-patient interactions, clinical note taking, and healthcare documentation.',
    category: 'Healthcare',
    status: 'active',
    statusBadge: 'LIVE',
    statusBadgeColor: '#10b981',
    statusBadgeBg: '#ecfdf5',
    icon: 'health',
    url: 'https://testbed.thinkmindlabs.com/mtra',
    username: 'demo',
    password: 'Montefiore@2026',
    features: ['EHR Integration', 'Dictation System', 'HIPAA Secured'],
  },
  {
    id: 'talentgum',
    name: 'TalentGum AI Evaluation Coach',
    description: 'AI-powered recruitment and talent evaluation platform. Assess candidates through intelligent conversation and skill analysis.',
    category: 'Recruitment',
    status: 'active',
    statusBadge: 'LIVE',
    statusBadgeColor: '#10b981',
    statusBadgeBg: '#ecfdf5',
    icon: 'recruitment',
    url: 'https://testbed.thinkmindlabs.com/Talentgum',
    username: 'demo',
    password: 'TalentGum@2026',
    features: ['Candidate Assessment', 'Skill Analysis', 'Interview Simulation'],
  },
  {
    id: 'pravakta',
    name: 'Pravakta.ai Voice Agent',
    description: "World's first AI Stack as a Service. 100+ pre-trained voice agents for enterprise communication.",
    category: 'Voice AI',
    status: 'active',
    statusBadge: 'LIVE',
    statusBadgeColor: '#10b981',
    statusBadgeBg: '#ecfdf5',
    icon: 'voice',
    url: 'https://pravakta-demo.thinkmindlabs.com',
    username: 'demo',
    password: 'Pravakta@2026',
    features: ['Voice Agents', 'Multi-language', 'Real-time Analytics'],
  },
  {
    id: 'openvoce',
    name: 'OpenVoce.ai Concierge',
    description: 'Lightning-fast AI concierge agent. Deploy in under 5 minutes. Perfect for customer support and sales assistance.',
    category: 'Conversational AI',
    status: 'active',
    statusBadge: 'BETA',
    statusBadgeColor: '#d97706',
    statusBadgeBg: '#fffbeb',
    icon: 'chat',
    url: 'https://openvoce-demo.thinkmindlabs.com',
    username: 'demo',
    password: 'OpenVoce@2026',
    features: ['Fast Deployment', 'Multi-channel', 'Context Awareness'],
  },
  {
    id: 'talkbuy',
    name: 'TalkBuy.ai Retail Commerce',
    description: 'Conversational commerce platform for retail and eCommerce. Transform customer conversations into transactions.',
    category: 'eCommerce',
    status: 'active',
    statusBadge: 'BETA',
    statusBadgeColor: '#d97706',
    statusBadgeBg: '#fffbeb',
    icon: 'cart',
    url: 'https://talkbuy-demo.thinkmindlabs.com',
    username: 'demo',
    password: 'TalkBuy@2026',
    features: ['In-conversation Purchase', 'Inventory Integration', 'Order Tracking'],
  },
  {
    id: 'agentfordoc',
    name: 'AgentForDoc Clinical AI',
    description: 'Clinical AI agent for healthcare. Listens to doctor-patient interactions and generates intelligent clinical notes.',
    category: 'Healthcare',
    status: 'active',
    statusBadge: 'PRIVATE',
    statusBadgeColor: '#2563eb',
    statusBadgeBg: '#eff6ff',
    icon: 'health',
    url: 'https://agentfordoc-demo.thinkmindlabs.com',
    username: 'demo',
    password: 'AgentForDoc@2026',
    features: ['Clinical Notes', 'Patient Records', 'HIS Integration'],
  },
  {
    id: 'tallyagent',
    name: 'TallyAgent FinOps',
    description: 'Financial operations automation through conversational AI. Streamline accounting and financial reporting.',
    category: 'Finance',
    status: 'coming-soon',
    statusBadge: 'COMING SOON',
    statusBadgeColor: '#4b5563',
    statusBadgeBg: '#f3f4f6',
    icon: 'finance',
    url: '#',
    username: 'demo',
    password: 'TallyAgent@2026',
    features: ['Invoice Processing', 'Expense Management', 'Financial Reporting'],
  },
  {
    id: 'logistics',
    name: 'SupplyChain Logistics AI',
    description: 'Logistics and freight distribution AI. Optimize routes, schedule fleets, and track analytics in real-time.',
    category: 'Logistics',
    status: 'coming-soon',
    statusBadge: 'COMING SOON',
    statusBadgeColor: '#4b5563',
    statusBadgeBg: '#f3f4f6',
    icon: 'logistics',
    url: '#',
    username: 'demo',
    password: 'Logistics@2026',
    features: ['Route Optimization', 'Fleet Scheduling', 'Supply Analytics'],
  },
  {
    id: 'hragent',
    name: 'RecruitScout HR Agent',
    description: 'Autonomous corporate scouting and human resource agent. Automatically source candidates and screen references.',
    category: 'Recruitment',
    status: 'coming-soon',
    statusBadge: 'COMING SOON',
    statusBadgeColor: '#4b5563',
    statusBadgeBg: '#f3f4f6',
    icon: 'hr',
    url: '#',
    username: 'demo',
    password: 'RecruitScout@2026',
    features: ['Candidate Sourcing', 'Background Screening', 'Onboarding'],
  },
  {
    id: 'clinicaldocs',
    name: 'DentalDoc Clinical AI',
    description: 'Dental healthcare diagnostic assistant. Generate charting references and treatment plans from x-rays.',
    category: 'Healthcare',
    status: 'coming-soon',
    statusBadge: 'COMING SOON',
    statusBadgeColor: '#4b5563',
    statusBadgeBg: '#f3f4f6',
    icon: 'health',
    url: '#',
    username: 'demo',
    password: 'DentalDoc@2026',
    features: ['Image Diagnostics', 'Chart Generation', 'Treatment Planning'],
  },
]

// ============================================================================
// DYNAMIC SVG ICONS
// ============================================================================
function Icon({ name, size = 24, className = '', style = {} }) {
  const paths = {
    recruitment: (
      <>
        <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
        <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
      </>
    ),
    voice: (
      <>
        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <line x1="12" x2="12" y1="19" y2="22" />
      </>
    ),
    chat: (
      <>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <path d="M10 8l-3 3 3 3" />
        <path d="M14 8l3 3-3 3" />
      </>
    ),
    cart: (
      <>
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" x2="21" y1="6" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </>
    ),
    health: (
      <>
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </>
    ),
    finance: (
      <>
        <line x1="12" x2="12" y1="2" y2="22" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </>
    ),
    logistics: (
      <>
        <rect x="1" y="3" width="15" height="13" rx="2" ry="2" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </>
    ),
    hr: (
      <>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    arrow: (
      <>
        <line x1="5" x2="19" y1="12" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </>
    ),
    lock: (
      <>
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </>
    ),
    link: (
      <>
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </>
    ),
    github: (
      <>
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </>
    )
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
    >
      {paths[name] || null}
    </svg>
  )
}

// ============================================================================
// EMBEDDED CSS MOCK SCREENSHOTS
// ============================================================================
function CardPreview({ icon }) {
  // Renders a high-end SaaS skeleton screen with dynamic mockup states
  return (
    <div style={{
      height: 110,
      background: '#f8fafc',
      borderBottom: '1px solid #e5e7eb',
      borderTopLeftRadius: 'var(--radius-xl)',
      borderTopRightRadius: 'var(--radius-xl)',
      padding: '12px 16px',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
    }}>
      {/* OS Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 4 }}>
          <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#f87171' }} />
          <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#fbbf24' }} />
          <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#34d399' }} />
        </div>
        <div style={{ width: 44, height: 6, borderRadius: 3, background: '#e5e7eb' }} />
      </div>

      {/* Mock Graphs & Dashboard details */}
      <div style={{ display: 'flex', gap: 8, flex: 1, marginTop: 8 }}>
        <div style={{ flex: 1.5, background: '#ffffff', borderRadius: 5, border: '1px solid #e5e7eb', padding: 6, display: 'flex', flexDirection: 'column', justifyContext: 'space-between' }}>
          <div style={{ width: '70%', height: 4, borderRadius: 2, background: '#e5e7eb', marginBottom: 6 }} />
          {/* Charts representation */}
          <div style={{ display: 'flex', gap: 3, alignItems: 'flex-end', height: 32, width: '100%', overflow: 'hidden' }}>
            <div style={{ width: '20%', height: '35%', background: '#ff6b00', borderRadius: '1px 1px 0 0' }} />
            <div style={{ width: '20%', height: '60%', background: '#ff6b00', opacity: 0.6, borderRadius: '1px 1px 0 0' }} />
            <div style={{ width: '20%', height: '80%', background: '#ff6b00', borderRadius: '1px 1px 0 0' }} />
            <div style={{ width: '20%', height: '50%', background: '#ff6b00', opacity: 0.8, borderRadius: '1px 1px 0 0' }} />
            <div style={{ width: '20%', height: '95%', background: '#ff6b00', borderRadius: '1px 1px 0 0' }} />
          </div>
        </div>
        
        <div style={{ flex: 1, background: '#ffffff', borderRadius: 5, border: '1px solid #e5e7eb', padding: 6, display: 'flex', flexDirection: 'column', justifyContext: 'space-between' }}>
          <div style={{ width: '50%', height: 4, borderRadius: 2, background: '#e5e7eb', marginBottom: 4 }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <div style={{ width: '100%', height: 3, borderRadius: 1.5, background: '#10b981', opacity: 0.2 }} />
            <div style={{ width: '80%', height: 3, borderRadius: 1.5, background: '#10b981', opacity: 0.2 }} />
            <div style={{ width: '60%', height: 3, borderRadius: 1.5, background: '#10b981', opacity: 0.2 }} />
          </div>
        </div>
      </div>
    </div>
  )
}

// ============================================================================
// SECURE AUTH MODAL
// ============================================================================
function AuthModal({ demo, onClose, onSuccess }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [capsLockActive, setCapsLockActive] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    // Simulate secure auth delay
    await new Promise(r => setTimeout(r, 900))

    if (username === demo.username && password === demo.password) {
      setIsLoading(false)
      onSuccess()
    } else {
      setError('Please check your username and password.')
      setIsLoading(false)
      setPassword('')
    }
  }

  const handlePasswordKeyDown = (e) => {
    if (e.getModifierState && e.getModifierState('CapsLock')) {
      setCapsLockActive(true)
    } else {
      setCapsLockActive(false)
    }
  }

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(17, 24, 39, 0.45)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
    }}>
      <div 
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        style={{
          background: 'var(--color-bg-elevated)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-xl)',
          padding: '32px',
          maxWidth: 400,
          width: '90%',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
          position: 'relative',
        }}
      >
        {/* Company Branding & Logo */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="24" height="24" rx="6" fill="#ff6b00"/>
              <path d="M7 17V7H9.5L12 11L14.5 7H17V17H14.5V11.5L12 15L9.5 11.5V17H7Z" fill="white"/>
            </svg>
            <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#111827' }}>
              ThinkMindLabs
            </span>
          </div>

          <h2 id="modal-title" style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-text-primary)', margin: '0 0 6px', letterSpacing: '-0.02em' }}>
            Sign In to Demo Environment
          </h2>

          <p style={{ fontSize: 13, color: '#4b5563', margin: 0, lineHeight: 1.4 }}>
            Please sign in with your authorized partner account to access the <strong>{demo.name}</strong> sandbox.
          </p>


        </div>

        <form onSubmit={handleSubmit}>
          {/* Username/Email input */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 6 }}>
              Username
            </label>
            <input
              type="text"
              name="username"
              autoComplete="username"
              required
              placeholder="demo"
              value={username}
              onChange={e => setUsername(e.target.value)}
              disabled={isLoading}
              style={{
                width: '100%',
                padding: '10px 14px',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
                background: 'var(--color-bg)',
                color: 'var(--color-text-primary)',
                fontSize: 14,
                fontFamily: 'var(--font-body)',
                outline: 'none',
                transition: 'var(--transition-smooth)',
                boxSizing: 'border-box',
                height: 40,
              }}
              onFocus={e => {
                e.target.style.borderColor = 'var(--accent-orange)'
                e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 0, 0.15)'
                e.target.style.background = '#ffffff'
              }}
              onBlur={e => {
                e.target.style.borderColor = 'var(--color-border)'
                e.target.style.boxShadow = 'none'
                e.target.style.background = 'var(--color-bg)'
              }}
            />
          </div>

          {/* Password Input */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 6 }}>
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="current-password"
                required
                placeholder="Enter partner password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={handlePasswordKeyDown}
                disabled={isLoading}
                style={{
                  width: '100%',
                  padding: '10px 40px 10px 14px',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--color-bg)',
                  color: 'var(--color-text-primary)',
                  fontSize: 14,
                  fontFamily: 'var(--font-body)',
                  outline: 'none',
                  transition: 'var(--transition-smooth)',
                  boxSizing: 'border-box',
                  height: 40,
                }}
                onFocus={e => {
                  e.target.style.borderColor = 'var(--accent-orange)'
                  e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 0, 0.15)'
                  e.target.style.background = '#ffffff'
                }}
                onBlur={e => {
                  e.target.style.borderColor = 'var(--color-border)'
                  e.target.style.boxShadow = 'none'
                  e.target.style.background = 'var(--color-bg)'
                }}
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: 10,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  color: '#9ca3af',
                  cursor: 'pointer',
                  padding: 4,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {showPassword ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                )}
              </button>
            </div>
            {capsLockActive && (
              <div style={{ color: 'var(--accent-orange)', fontSize: 12, marginTop: 4, display: 'flex', alignItems: 'center', gap: 4, fontWeight: 500 }}>
                <span>⚠️</span> Caps Lock is ON
              </div>
            )}
          </div>

          {/* Remember me & Forgot Password */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', userSelect: 'none', fontSize: 13, color: 'var(--color-text-secondary)' }}>
              <input 
                type="checkbox" 
                checked={rememberMe}
                onChange={e => setRememberMe(e.target.checked)}
                style={{
                  width: 16,
                  height: 16,
                  accentColor: 'var(--accent-orange)',
                  cursor: 'pointer',
                }}
              />
              Remember me
            </label>
            
            <a 
              href="#" 
              onClick={(e) => {
                e.preventDefault();
                alert(`Password values can be configured per application. Check the DEMO_CREDENTIALS.md file or consult your system administrator.`);
              }}
              style={{ fontSize: 13, color: 'var(--color-text-secondary)', fontWeight: 500 }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-orange)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--color-text-secondary)'}
            >
              Forgot Password?
            </a>
          </div>

          {/* Error Message Handler */}
          {error && (
            <div style={{
              background: '#fef2f2',
              border: '1px solid #fee2e2',
              borderRadius: 'var(--radius-md)',
              padding: '12px 14px',
              marginBottom: 16,
              fontSize: 13,
              color: '#991b1b',
              lineHeight: 1.4
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, marginBottom: 4, color: '#991b1b' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                <span>Authentication Failed</span>
              </div>
              <div style={{ fontSize: 12, color: '#b91c1c' }}>
                {error}
              </div>
            </div>
          )}

          {/* Buttons Layout */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button
              type="submit"
              disabled={isLoading}
              style={{
                width: '100%',
                padding: '10px',
                background: 'var(--accent-orange)',
                color: '#fff',
                border: 'none',
                borderRadius: 'var(--radius-md)',
                fontSize: 14,
                fontWeight: 600,
                cursor: isLoading ? 'wait' : 'pointer',
                transition: 'var(--transition-smooth)',
                opacity: isLoading ? 0.8 : 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                height: 40,
                boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
              }}
              onMouseEnter={e => {
                if (!isLoading) e.currentTarget.style.background = '#ea580c'
              }}
              onMouseLeave={e => {
                if (!isLoading) e.currentTarget.style.background = 'var(--accent-orange)'
              }}
            >
              {isLoading ? (
                <>
                  <span style={{ width: 14, height: 14, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', display: 'inline-block', animation: 'testbedSpin 0.7s linear infinite' }} />
                  Verifying Credentials…
                </>
              ) : (
                <>
                  Continue to Demo
                  <Icon name="arrow" size={16} />
                </>
              )}
            </button>
            
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--color-text-secondary)',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
                padding: '8px 0',
                outline: 'none'
              }}
              onMouseEnter={e => e.currentTarget.style.color = '#111827'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--color-text-secondary)'}
            >
              Cancel
            </button>
          </div>
        </form>

        {/* Security / SSL reassure indicator */}
        <div style={{
          marginTop: 20,
          borderTop: '1px solid var(--color-border)',
          paddingTop: 14,
          textAlign: 'center',
          fontSize: 11,
          color: 'var(--color-text-muted)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6
        }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          Authorized partners only. All access is encrypted.
        </div>
      </div>
    </div>
  )
}

// ============================================================================
// MVP DEMO CARD
// ============================================================================
function MVPCard({ demo, onAccess }) {
  const isActive = demo.status === 'active'

  const categoryStyles = {
    'Recruitment': { bg: '#eff6ff', color: '#2563eb' },
    'Healthcare': { bg: '#f5f3ff', color: '#7c3aed' },
    'Finance': { bg: '#ecfdf5', color: '#059669' },
    'Voice AI': { bg: '#fef2f2', color: '#dc2626' },
    'Conversational AI': { bg: '#f0fdfa', color: '#0d9488' },
    'eCommerce': { bg: '#fffbeb', color: '#d97706' },
    'Logistics': { bg: '#f0fdf4', color: '#16a34a' }
  }

  const catStyle = categoryStyles[demo.category] || { bg: '#f3f4f6', color: '#4b5563' }

  return (
    <div
      onClick={() => isActive && onAccess(demo)}
      style={{
        background: 'var(--color-bg-elevated)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-xl)',
        cursor: isActive ? 'pointer' : 'default',
        transition: 'var(--transition-smooth)',
        opacity: isActive ? 1 : 0.6,
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        boxSizing: 'border-box',
        boxShadow: 'var(--shadow-sm)',
      }}
      onMouseEnter={e => {
        if (isActive) {
          e.currentTarget.style.borderColor = 'var(--accent-orange)'
          e.currentTarget.style.transform = 'translateY(-4px)'
          e.currentTarget.style.boxShadow = 'var(--shadow-md)'
        }
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--color-border)'
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'var(--shadow-sm)'
      }}
    >
      {/* Embedded CSS Mock Screenshot Preview */}
      <CardPreview icon={demo.icon} />

      {/* Content wrapper padding */}
      <div style={{ padding: '18px 22px 22px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        
        {/* Card Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
          <div 
            className="icon-box"
            style={{
              width: 38,
              height: 38,
              borderRadius: 'var(--radius-md)',
              background: '#fff7ed',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent-orange)',
              flexShrink: 0,
            }}
          >
            <Icon name={demo.icon} size={18} />
          </div>
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 4, alignItems: 'center' }}>
              <span style={{
                fontSize: 9,
                fontWeight: 800,
                padding: '2px 5px',
                borderRadius: 'var(--radius-sm)',
                background: catStyle.bg,
                color: catStyle.color,
              }}>
                {demo.category}
              </span>
              {/* Product status badge color coded */}
              <span style={{
                fontSize: 9,
                fontWeight: 900,
                padding: '2px 5px',
                borderRadius: 'var(--radius-full)',
                background: demo.statusBadgeBg,
                color: demo.statusBadgeColor,
                border: `1px solid ${demo.statusBadgeColor}22`
              }}>
                {demo.statusBadge === 'LIVE' ? '🟢 ' : demo.statusBadge === 'BETA' ? '🟡 ' : demo.statusBadge === 'PRIVATE' ? '🔵 ' : '⚪ '}
                {demo.statusBadge}
              </span>
            </div>
            <h3 style={{ fontSize: 16, fontWeight: 600, color: 'var(--color-text-primary)', margin: 0, letterSpacing: '-0.02em', lineHeight: 1.3 }}>
              {demo.name}
            </h3>
          </div>
        </div>

        {/* Description */}
        <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.5, marginBottom: 12 }}>
          {demo.description}
        </p>

        {/* Divider */}
        <div style={{ height: 1, background: 'var(--color-border)', marginBottom: 12 }} />

        {/* Feature Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 16 }}>
          {demo.features.map(feat => (
            <span 
              key={feat} 
              style={{
                fontSize: 10,
                padding: '2px 8px',
                borderRadius: 'var(--radius-full)',
                background: '#f3f4f6',
                color: '#4b5563',
                fontWeight: 500,
                height: 22,
                display: 'inline-flex',
                alignItems: 'center',
              }}
            >
              {feat}
            </span>
          ))}
        </div>

        {/* CTA Button Slot (Bottom Pinned) */}
        <div style={{ marginTop: 'auto', paddingTop: 6 }}>
          {isActive ? (
            <div style={{
              width: '100%',
              padding: '10px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--accent-orange)',
              background: '#ffffff',
              color: 'var(--accent-orange)',
              fontSize: 12,
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              transition: 'var(--transition-smooth)',
              height: 38,
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'var(--accent-orange)'
              e.currentTarget.style.color = '#ffffff'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = '#ffffff'
              e.currentTarget.style.color = 'var(--accent-orange)'
            }}
            >
              <span>Access Demo</span>
              <Icon name="arrow" size={14} />
            </div>
          ) : (
            <div style={{
              width: '100%',
              padding: '10px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-border)',
              background: 'transparent',
              color: 'var(--color-text-muted)',
              fontSize: 12,
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              height: 38,
            }}>
              <Icon name="lock" size={14} />
              <span>Locked</span>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

// ============================================================================
// MAIN PAGE
// ============================================================================
export default function Demos() {
  const [selectedDemo, setSelectedDemo] = useState(null)
  const [showAuth, setShowAuth] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = [
    'All',
    'Voice AI',
    'Conversational AI',
    'Recruitment',
    'eCommerce',
    'Healthcare',
    'Finance',
    'Logistics'
  ]

  const handleAccess = (demo) => {
    setSelectedDemo(demo)
    setShowAuth(true)
  }

  const handleAuthSuccess = () => {
    window.open(selectedDemo.url, '_blank')
    setShowAuth(false)
    setSelectedDemo(null)
  }

  const filteredDemos = MVP_DEMOS.filter(demo => {
    const matchesSearch = demo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          demo.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          demo.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesCategory = selectedCategory === 'All' || demo.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const activeDemos = filteredDemos.filter(d => d.status === 'active')
  const comingSoonDemos = filteredDemos.filter(d => d.status === 'coming-soon')

  return (
    <>
      <Head>
        <title>ThinkMindLabs — AI Demos</title>
        <meta name="description" content="ThinkMindLabs AI Catalog. Review and verify voice agents, clinical platforms, recruitment, and logistics automation." />
      </Head>

      <div className="grid-bg" />

      {/* HEADER NAV */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 80,
        background: 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--color-border)',
        zIndex: 40,
        display: 'flex',
        alignItems: 'center',
      }}>
        <div style={{
          width: '100%',
          maxWidth: 1200,
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <Link href="/" passHref legacyBehavior>
            <a style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, fontSize: 18, color: '#111827', letterSpacing: '-0.03em' }}>
              <div style={{
                width: 32,
                height: 32,
                borderRadius: 'var(--radius-sm)',
                background: 'var(--accent-orange)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: 16,
                color: '#fff',
              }}>
                T
              </div>
              <span>ThinkMindLabs</span>
            </a>
          </Link>

          {/* Right Side Nav Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <a 
              href="https://thinkmindlabs.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              style={{
                fontSize: 14,
                color: 'var(--color-text-secondary)',
                fontWeight: 500,
                transition: 'var(--transition-smooth)',
              }}
              onMouseEnter={e => e.currentTarget.style.color = '#111827'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--color-text-secondary)'}
            >
              thinkmindlabs.com
            </a>
            
            <a 
              href="mailto:contact@thinkmindlabs.com"
              style={{
                padding: '8px 16px',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
                fontSize: 13,
                fontWeight: 600,
                color: '#111827',
                background: '#ffffff',
                transition: 'var(--transition-smooth)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                boxShadow: 'var(--shadow-sm)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--color-border-hover)';
                e.currentTarget.style.background = '#f9fafb';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--color-border)';
                e.currentTarget.style.background = '#ffffff';
              }}
            >
              Contact Sales
            </a>
          </div>
        </div>
      </nav>

      {/* CORE PORTAL LAYOUT */}
      <div style={{ minHeight: '100vh', paddingBottom: 100, paddingTop: 120, position: 'relative', zIndex: 1 }}>
        
        {/* SECTION DIVIDER & SEARCH TOOLBAR (Aligned side-by-side) */}
        <div id="demos-section" style={{ 
          maxWidth: 1200, 
          margin: '0 auto', 
          padding: '0 24px',
        }}>
          
          <div style={{ marginBottom: 32 }}>
            <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: 'var(--accent-orange)', letterSpacing: '0.08em' }}>
              Solutions Directory
            </span>
            <h2 style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--color-text-primary)', margin: '4px 0 0' }}>
              Browse Platforms
            </h2>
          </div>

          {/* Integrated search and filters aligned bar */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 20,
            marginBottom: 40,
            borderBottom: '1px solid var(--color-border)',
            paddingBottom: 24,
          }}>
            {/* Filter pills */}
            <div style={{
              display: 'flex',
              gap: 8,
              overflowX: 'auto',
              scrollbarWidth: 'none',
            }}>
              {categories.map(cat => {
                const isSelected = selectedCategory === cat
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: 'var(--radius-full)',
                      background: isSelected ? 'var(--accent-orange)' : '#ffffff',
                      border: isSelected ? '1px solid var(--accent-orange)' : '1px solid var(--color-border)',
                      color: isSelected ? '#ffffff' : 'var(--color-text-secondary)',
                      fontSize: 13,
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: 'var(--transition-smooth)',
                      whiteSpace: 'nowrap',
                      height: 36,
                      boxShadow: 'var(--shadow-sm)',
                    }}
                    onMouseEnter={e => {
                      if (!isSelected) {
                        e.currentTarget.style.borderColor = 'var(--color-border-hover)'
                        e.currentTarget.style.background = '#f9fafb'
                      }
                    }}
                    onMouseLeave={e => {
                      if (!isSelected) {
                        e.currentTarget.style.borderColor = 'var(--color-border)'
                        e.currentTarget.style.background = '#ffffff'
                      }
                    }}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>

            {/* Inline Search Bar */}
            <div style={{ position: 'relative', width: 280 }}>
              <div style={{
                position: 'absolute',
                top: '50%',
                left: 14,
                transform: 'translateY(-50%)',
                color: 'var(--color-text-muted)',
                display: 'flex',
                alignItems: 'center',
              }}>
                🔍
              </div>
              <input
                type="text"
                placeholder="Search platforms..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 14px 12px 42px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)',
                  background: '#ffffff',
                  color: 'var(--color-text-primary)',
                  fontSize: 13,
                  fontFamily: 'var(--font-body)',
                  outline: 'none',
                  transition: 'var(--transition-smooth)',
                  height: 42,
                  boxShadow: 'var(--shadow-sm)',
                }}
                onFocus={e => {
                  e.target.style.borderColor = 'var(--accent-orange)'
                  e.target.style.boxShadow = '0 0 0 3px rgba(var(--accent-orange-rgb), 0.15)'
                }}
                onBlur={e => {
                  e.target.style.borderColor = 'var(--color-border)'
                  e.target.style.boxShadow = 'none'
                }}
              />
            </div>
          </div>

          {/* ACTIVE DEMOS GRID */}
          <div style={{ marginBottom: 60 }}>
            <h3 style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 24 }}>
              Active Demonstrations ({activeDemos.length})
            </h3>
            
            {activeDemos.length > 0 ? (
              <div 
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
                  gap: 28,
                }}
                className="demos-grid"
              >
                {activeDemos.map(demo => (
                  <MVPCard
                    key={demo.id}
                    demo={demo}
                    onAccess={handleAccess}
                  />
                ))}
              </div>
            ) : (
              <div style={{
                padding: '60px 24px',
                textAlign: 'center',
                border: '1px dashed var(--color-border)',
                borderRadius: 'var(--radius-xl)',
                color: 'var(--color-text-muted)',
              }}>
                No active demos matches your filters.
              </div>
            )}
          </div>

          {/* IN DEVELOPMENT / COMING SOON GRID */}
          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 50 }}>
            <h3 style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 24 }}>
              In Development & Coming Soon ({comingSoonDemos.length})
            </h3>

            {comingSoonDemos.length > 0 ? (
              <div 
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
                  gap: 28,
                }}
                className="coming-grid"
              >
                {comingSoonDemos.map(demo => (
                  <MVPCard
                    key={demo.id}
                    demo={demo}
                    onAccess={handleAccess}
                  />
                ))}
              </div>
            ) : (
              <div style={{
                padding: '60px 24px',
                textAlign: 'center',
                border: '1px dashed var(--color-border)',
                borderRadius: 'var(--radius-xl)',
                color: 'var(--color-text-muted)',
              }}>
                No pending releases match your filters.
              </div>
            )}
          </div>

        </div>
      </div>

      {/* COMPACT FOOTER */}
      <footer style={{
        borderTop: '1px solid var(--color-border)',
        padding: '16px 24px',
        background: '#ffffff',
        position: 'relative',
        zIndex: 5,
      }}>
        <div style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
          fontSize: 13,
          color: 'var(--color-text-secondary)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 600, color: '#111827' }}>ThinkMindLabs</span>
            <span>© 2026</span>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              background: '#ecfdf5',
              border: '1px solid #d1fae5',
              padding: '2px 8px',
              borderRadius: 'var(--radius-full)',
              color: '#047857',
              fontSize: 10,
              fontWeight: 600,
            }}>
              <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#047857', display: 'inline-block' }} />
              All Systems Operational
            </div>
          </div>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <Link href="#" passHref legacyBehavior><a style={{ color: 'var(--color-text-secondary)', fontWeight: 500 }}>Privacy</a></Link>
            <Link href="#" passHref legacyBehavior><a style={{ color: 'var(--color-text-secondary)', fontWeight: 500 }}>Terms</a></Link>
            <Link href="#" passHref legacyBehavior><a style={{ color: 'var(--color-text-secondary)', fontWeight: 500 }}>Support</a></Link>
            <a href="#" style={{ color: 'var(--color-text-secondary)', fontWeight: 500 }}>LinkedIn</a>
            <a href="#" style={{ color: 'var(--color-text-secondary)', fontWeight: 500 }}>GitHub</a>
          </div>
        </div>
      </footer>

      {/* AUTH MODAL SYSTEM */}
      {showAuth && selectedDemo && (
        <AuthModal
          demo={selectedDemo}
          onClose={() => setShowAuth(false)}
          onSuccess={handleAuthSuccess}
        />
      )}

      {/* LOCAL STYLES FOR RESPONSIVENESS AND OVERRIDES */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 768px) {
          .demos-grid, .coming-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (min-width: 769px) and (max-width: 1024px) {
          .demos-grid, .coming-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}} />
    </>
  )
}
