import Head from 'next/head'
import Link from 'next/link'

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
    arrow: (
      <>
        <line x1="5" x2="19" y1="12" y2="12" />
        <polyline points="12 5 19 12 12 19" />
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
// MAIN PAGE
// ============================================================================
export default function Testbed() {


  return (
    <>
      <Head>
        <title>ThinkMindLabs — Sandbox Portal</title>
        <meta name="description" content="ThinkMindLabs MVP test environment. Access and evaluate AI agents, voice platforms, and intelligent applications." />
      </Head>

      <div className="grid-bg" />
      <div className="hero-glow" />

      {/* HEADER NAV (Sticky, 80px, White) */}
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
          {/* Logo */}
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
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 1 }}>
        
        {/* COMPACT HERO SECTION */}
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          textAlign: 'center',
          position: 'relative',
          paddingTop: 80,
          paddingBottom: 80,
        }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', width: '100%' }}>
            {/* Header Badge */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '6px 14px',
              borderRadius: 'var(--radius-full)',
              color: 'var(--accent-orange)',
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: 16,
            }}>
              <span>THINKMINDLABS SANDBOX</span>
            </div>

            {/* Typography */}
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(32px, 5.5vw, 56px)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              color: '#111827',
              margin: '0 0 16px',
              lineHeight: 1.15,
            }}>
              Enterprise AI Demo Platform
            </h1>

            {/* Subtitle */}
            <p style={{
              fontSize: 16,
              color: 'var(--color-text-secondary)',
              maxWidth: 720,
              margin: '0 auto 32px',
              lineHeight: 1.7,
              fontWeight: 500,
            }}>
              Access enterprise AI solutions, voice agents, clinical AI, finance automation, and recruitment platforms in one secure environment.
            </p>

            {/* Primary / Secondary CTAs */}
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', marginBottom: 50 }}>
              <Link href="/demos" passHref legacyBehavior>
                <a 
                  style={{
                    padding: '12px 24px',
                    background: 'var(--accent-orange)',
                    color: '#fff',
                    borderRadius: 'var(--radius-md)',
                    fontSize: 14,
                    fontWeight: 600,
                    transition: 'var(--transition-smooth)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    height: 46,
                    boxShadow: 'var(--shadow-sm)',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'scale(1.02)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'scale(1)'
                  }}
                >
                  Explore AI Platforms
                  <Icon name="arrow" size={16} />
                </a>
              </Link>
              <a 
                href="mailto:support@thinkmindlabs.com"
                style={{
                  padding: '12px 24px',
                  border: '1px solid var(--color-border)',
                  background: '#ffffff',
                  color: '#4b5563',
                  borderRadius: 'var(--radius-md)',
                  fontSize: 14,
                  fontWeight: 600,
                  transition: 'var(--transition-smooth)',
                  cursor: 'pointer',
                  height: 46,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'var(--shadow-sm)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = '#f9fafb'
                  e.currentTarget.style.borderColor = 'var(--color-border-hover)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = '#ffffff'
                  e.currentTarget.style.borderColor = 'var(--color-border)'
                }}
              >
                Request Access
              </a>
            </div>



          </div>
        </div>



        {/* FOOTER */}
        {/* COMPACT FOOTER */}
        <footer style={{
          borderTop: '1px solid var(--color-border)',
          padding: '16px 24px',
          background: '#ffffff',
          position: 'relative',
          zIndex: 5,
          marginTop: 'auto',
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

      </div>


    </>
  )
}
