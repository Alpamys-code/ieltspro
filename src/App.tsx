import { useState } from 'react'

type IconName =
  | 'grid'
  | 'book'
  | 'headphones'
  | 'pen'
  | 'mic'
  | 'chart'
  | 'calendar'
  | 'settings'
  | 'search'
  | 'bell'
  | 'arrow'
  | 'target'
  | 'clock'
  | 'fire'

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></>,
    headphones: <><path d="M4 14a8 8 0 0 1 16 0"/><path d="M18 19c0 1.1-.9 2-2 2h-2v-7h4v5zM6 19c0 1.1.9 2 2 2h2v-7H6v5z"/></>,
    pen: <><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></>,
    mic: <><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5M8 22h8"/></>,
    chart: <><path d="M3 3v18h18"/><path d="m7 16 4-5 4 3 5-7"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2H12.3V20a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L7.5 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H6v-2.6h.3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L7.5 8l1.8-1.8.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6v-.2H15V5a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 8l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v2.6H21a1.7 1.7 0 0 0-1.6 1z"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    target: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    fire: <><path d="M12 22c4.4 0 8-3.1 8-7.5 0-3.1-1.7-5.8-4.5-7.5.2 2.5-1.1 4-2.5 4.5.5-4-2-7-5-9 .5 4-3 7-3 12 0 4.4 3.6 7.5 7 7.5z"/><path d="M9 18c0-2 1-3 3-5 0 2 3 3 3 5a3 3 0 0 1-6 0z"/></>,
  }

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

const sections = [
  { name: 'Reading', icon: 'book' as IconName, score: 7.5, progress: 76, color: '#eea13a', lessons: 18, completed: 14 },
  { name: 'Listening', icon: 'headphones' as IconName, score: 7.0, progress: 68, color: '#8c72df', lessons: 16, completed: 11 },
  { name: 'Writing', icon: 'pen' as IconName, score: 6.5, progress: 54, color: '#55a98b', lessons: 12, completed: 6 },
  { name: 'Speaking', icon: 'mic' as IconName, score: 6.5, progress: 62, color: '#e46f75', lessons: 10, completed: 7 },
]

const recentScores = [
  { date: 'Jun 12', type: 'Reading', score: 7.5, change: '+0.5' },
  { date: 'Jun 10', type: 'Listening', score: 7.0, change: '+0.5' },
  { date: 'Jun 08', type: 'Writing', score: 6.5, change: '0.0' },
  { date: 'Jun 05', type: 'Speaking', score: 6.5, change: '+0.5' },
]

function ScoreRing({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 54
  const progress = (score / 9) * circumference
  return (
    <div className="score-ring">
      <svg viewBox="0 0 128 128">
        <circle cx="64" cy="64" r="54" className="ring-track" />
        <circle cx="64" cy="64" r="54" className="ring-progress" strokeDasharray={`${progress} ${circumference}`} />
      </svg>
      <div className="score-ring-value">
        <strong>{score.toFixed(1)}</strong>
        <span>Band score</span>
      </div>
    </div>
  )
}

export default function App() {
  const [activeNav, setActiveNav] = useState('Overview')
  const [activeRange, setActiveRange] = useState('6 months')

  const navItems: { label: string; icon: IconName }[] = [
    { label: 'Overview', icon: 'grid' },
    { label: 'Reading', icon: 'book' },
    { label: 'Listening', icon: 'headphones' },
    { label: 'Writing', icon: 'pen' },
    { label: 'Speaking', icon: 'mic' },
  ]

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">I</div>
          <span>IELTS<span>Pro</span></span>
        </div>

        <nav className="main-nav" aria-label="Main navigation">
          <p className="nav-label">LEARN</p>
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`nav-item ${activeNav === item.label ? 'active' : ''}`}
              onClick={() => setActiveNav(item.label)}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </button>
          ))}
          <p className="nav-label nav-label-second">TOOLS</p>
          <button className="nav-item"><Icon name="chart" /><span>Progress</span></button>
          <button className="nav-item"><Icon name="calendar" /><span>Study plan</span></button>
        </nav>

        <div className="sidebar-footer">
          <button className="nav-item"><Icon name="settings" /><span>Settings</span></button>
          <div className="profile">
            <div className="avatar">AK</div>
            <div>
              <strong>Amina Khan</strong>
              <span>Premium plan</span>
            </div>
            <button className="profile-more" aria-label="More profile options">•••</button>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <label className="search-box">
            <Icon name="search" size={18} />
            <input aria-label="Search" placeholder="Search lessons, exercises..." />
            <kbd>⌘ K</kbd>
          </label>
          <button className="icon-button" aria-label="Notifications">
            <Icon name="bell" size={19} />
            <span className="notification-dot" />
          </button>
        </header>

        <div className="page">
          <div className="welcome-row">
            <div>
              <p className="eyebrow">MONDAY, 16 JUNE</p>
              <h1>Good morning, Amina</h1>
              <p className="subtitle">You’re making great progress. Keep up the momentum!</p>
            </div>
            <button className="continue-button">
              Continue learning
              <Icon name="arrow" size={17} />
            </button>
          </div>

          <section className="stats-grid">
            <article className="card score-card">
              <div className="card-heading">
                <div>
                  <p className="card-label">OVERALL SCORE</p>
                  <h2>Target band 7.5</h2>
                </div>
                <span className="trend">+0.5 this month</span>
              </div>
              <div className="score-content">
                <ScoreRing score={7.0} />
                <div className="target-progress">
                  <div className="target-label"><span>Progress to target</span><strong>93%</strong></div>
                  <div className="progress-track"><div style={{ width: '93%' }} /></div>
                  <p><Icon name="target" size={15} /> 0.5 points to go</p>
                </div>
              </div>
            </article>

            <article className="card study-card">
              <div className="card-heading">
                <div>
                  <p className="card-label">THIS WEEK</p>
                  <h2>Study activity</h2>
                </div>
                <button className="more-button" aria-label="More activity options">•••</button>
              </div>
              <div className="study-stats">
                <div><span className="study-icon green"><Icon name="clock" size={18}/></span><strong>8h 24m</strong><p>Study time</p></div>
                <div><span className="study-icon orange"><Icon name="fire" size={18}/></span><strong>12 days</strong><p>Current streak</p></div>
              </div>
              <div className="week-bars">
                {[
                  ['M', 55], ['T', 76], ['W', 48], ['T', 86], ['F', 64], ['S', 92], ['S', 38],
                ].map(([day, height], index) => (
                  <div className="bar-column" key={`${day}-${index}`}>
                    <span className="bar-height" style={{ height: `${height}%` }} />
                    <small>{day}</small>
                  </div>
                ))}
              </div>
            </article>
          </section>

          <section className="section-block">
            <div className="section-heading">
              <div>
                <h2>Practice areas</h2>
                <p>Your performance across all IELTS sections</p>
              </div>
              <button className="text-button">View all <Icon name="arrow" size={15}/></button>
            </div>
            <div className="practice-grid">
              {sections.map((section) => (
                <article className="practice-card" key={section.name}>
                  <div className="practice-top">
                    <span className="practice-icon" style={{ background: `${section.color}18`, color: section.color }}>
                      <Icon name={section.icon} size={19}/>
                    </span>
                    <span className="section-score">{section.score.toFixed(1)}</span>
                  </div>
                  <h3>{section.name}</h3>
                  <p>{section.completed}/{section.lessons} lessons completed</p>
                  <div className="practice-progress">
                    <span style={{ width: `${section.progress}%`, background: section.color }} />
                  </div>
                  <div className="practice-bottom">
                    <strong>{section.progress}%</strong>
                    <button aria-label={`Continue ${section.name}`}><Icon name="arrow" size={16}/></button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="bottom-grid">
            <article className="card recent-card">
              <div className="section-heading compact">
                <div><h2>Recent scores</h2></div>
                <button className="text-button">View history <Icon name="arrow" size={15}/></button>
              </div>
              <div className="score-table">
                <div className="table-head"><span>DATE</span><span>SECTION</span><span>SCORE</span><span>CHANGE</span></div>
                {recentScores.map((item) => (
                  <div className="table-row" key={item.type}>
                    <span>{item.date}</span>
                    <strong>{item.type}</strong>
                    <span className="table-score">{item.score.toFixed(1)}</span>
                    <span className={item.change === '0.0' ? 'change neutral' : 'change'}>{item.change}</span>
                  </div>
                ))}
              </div>
            </article>

            <article className="card progress-card">
              <div className="card-heading">
                <div><p className="card-label">PERFORMANCE</p><h2>Score progress</h2></div>
                <select value={activeRange} onChange={(event) => setActiveRange(event.target.value)} aria-label="Chart range">
                  <option>6 months</option>
                  <option>3 months</option>
                  <option>1 month</option>
                </select>
              </div>
              <div className="chart">
                <div className="chart-axis"><span>8.0</span><span>7.0</span><span>6.0</span><span>5.0</span></div>
                <div className="chart-area">
                  <div className="grid-lines"><i/><i/><i/><i/></div>
                  <svg viewBox="0 0 500 150" preserveAspectRatio="none" aria-label="Score progress chart">
                    <defs>
                      <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#df9c50" stopOpacity=".22"/>
                        <stop offset="100%" stopColor="#df9c50" stopOpacity="0"/>
                      </linearGradient>
                    </defs>
                    <path className="chart-fill" d="M0 123 C55 120,65 108,105 104 S165 94,205 89 S265 78,305 70 S375 54,410 49 S465 35,500 31 L500 150 L0 150 Z"/>
                    <path className="chart-line" d="M0 123 C55 120,65 108,105 104 S165 94,205 89 S265 78,305 70 S375 54,410 49 S465 35,500 31"/>
                    {[0, 105, 205, 305, 410, 500].map((cx, index) => (
                      <circle key={cx} cx={cx} cy={[123,104,89,70,49,31][index]} r="5" className="chart-dot"/>
                    ))}
                  </svg>
                  <div className="chart-months"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span></div>
                </div>
              </div>
            </article>
          </section>
        </div>
      </main>
    </div>
  )
}
