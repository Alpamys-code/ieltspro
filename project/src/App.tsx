import { useEffect, useMemo, useState } from 'react'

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

type Skill = 'Reading' | 'Listening' | 'Writing' | 'Speaking'
type Question = { prompt: string; options: string[]; answer: number; explanation: string }
type Rubric = { label: string; description: string }
type Attempt = {
  id: string
  skill: Skill
  createdAt: string
  percent: number
  correct?: number
  total?: number
  answers?: number[]
  band?: number
  rubricScores?: number[]
}

const skillInfo: { name: Skill; icon: IconName; color: string; description: string }[] = [
  { name: 'Reading', icon: 'book', color: '#eea13a', description: 'Read a short passage and answer comprehension questions.' },
  { name: 'Listening', icon: 'headphones', color: '#8c72df', description: 'Listen to a short recording and answer comprehension questions.' },
  { name: 'Writing', icon: 'pen', color: '#55a98b', description: 'Respond to an IELTS-style prompt and assess your work with a rubric.' },
  { name: 'Speaking', icon: 'mic', color: '#e46f75', description: 'Practise speaking aloud, then self-assess with IELTS speaking criteria.' },
]

const objectiveTests: Record<'Reading' | 'Listening', { passage: string; questions: Question[] }> = {
  Reading: {
    passage: 'The Riverside Garden Project began in 2018, when residents of Brookdale converted an unused railway lot into a shared green space. The garden now has 42 plots, most of which are rented by local families. Volunteers meet on the first Saturday of every month to maintain the paths and compost area. A small greenhouse was added in 2022 after a community fundraiser. Although the garden is open to visitors, only members may harvest vegetables.',
    questions: [
      { prompt: 'When did the garden project begin?', options: ['2016', '2018', '2020', '2022'], answer: 1, explanation: 'The passage says the project began in 2018.' },
      { prompt: 'How many plots are in the garden?', options: ['24', '32', '42', '52'], answer: 2, explanation: 'The garden has 42 plots.' },
      { prompt: 'When do volunteers meet?', options: ['Every Saturday', 'The first Saturday each month', 'The last Sunday each month', 'Twice a year'], answer: 1, explanation: 'Volunteers meet on the first Saturday of every month.' },
      { prompt: 'What was funded by a community fundraiser?', options: ['A tool shed', 'A café', 'A greenhouse', 'A new path'], answer: 2, explanation: 'A greenhouse was added in 2022 after a fundraiser.' },
      { prompt: 'Who is allowed to harvest vegetables?', options: ['Any visitor', 'Only members', 'Only volunteers', 'Nearby shop owners'], answer: 1, explanation: 'Only members may harvest vegetables.' },
    ],
  },
  Listening: {
    passage: 'Good morning, everyone. This is a reminder about the city museum visit. The coach will leave from the college entrance at 9:15, so please arrive by 9 o’clock. The journey usually takes about 40 minutes. Our guided tour starts at 10:00 in the main hall. After the tour, you will have an hour for lunch. Please bring a notebook, but you do not need to bring your student card because entry has already been arranged.',
    questions: [
      { prompt: 'Where will the coach leave from?', options: ['The city library', 'The college entrance', 'The museum car park', 'The main hall'], answer: 1, explanation: 'The coach leaves from the college entrance.' },
      { prompt: 'What time should students arrive?', options: ['8:40', '9:00', '9:15', '10:00'], answer: 1, explanation: 'Students should arrive by 9 o’clock.' },
      { prompt: 'How long does the journey usually take?', options: ['About 25 minutes', 'About 30 minutes', 'About 40 minutes', 'About an hour'], answer: 2, explanation: 'The journey usually takes about 40 minutes.' },
      { prompt: 'What should students bring?', options: ['A notebook', 'A student card', 'A packed lunch', 'A camera'], answer: 0, explanation: 'Students are asked to bring a notebook.' },
      { prompt: 'How long is the lunch break?', options: ['30 minutes', '45 minutes', 'One hour', 'Two hours'], answer: 2, explanation: 'Students have an hour for lunch.' },
    ],
  },
}

const rubrics: Record<'Writing' | 'Speaking', Rubric[]> = {
  Writing: [
    { label: 'Task response', description: 'Addresses the prompt and develops relevant ideas.' },
    { label: 'Coherence and cohesion', description: 'Organises ideas clearly and links them logically.' },
    { label: 'Lexical resource', description: 'Uses a range of appropriate vocabulary accurately.' },
    { label: 'Grammar range and accuracy', description: 'Uses varied sentence structures with good control.' },
  ],
  Speaking: [
    { label: 'Fluency and coherence', description: 'Speaks at length with a clear, logical flow.' },
    { label: 'Lexical resource', description: 'Uses a range of vocabulary appropriately.' },
    { label: 'Grammar range and accuracy', description: 'Uses varied structures with good control.' },
    { label: 'Pronunciation', description: 'Speaks clearly with intelligible pronunciation.' },
  ],
}

const writingPrompt = 'Some people believe that cities should invest more in public transport than in building new roads. To what extent do you agree or disagree? Give reasons and examples.'
const speakingPrompt = 'Describe a skill you would like to learn. You should say what the skill is, why you want to learn it, how you would learn it, and explain how it could help you.'
const storageKey = 'ielts-prep-attempts-v1'
const allSkills: Skill[] = ['Reading', 'Listening', 'Writing', 'Speaking']

function isAttempt(value: unknown): value is Attempt {
  if (!value || typeof value !== 'object') return false
  const attempt = value as Partial<Attempt>
  return typeof attempt.id === 'string'
    && allSkills.includes(attempt.skill as Skill)
    && typeof attempt.createdAt === 'string'
    && Number.isFinite(attempt.percent)
    && (attempt.percent ?? -1) >= 0
    && (attempt.percent ?? 101) <= 100
}

function readAttempts(): { attempts: Attempt[]; error: string } {
  try {
    const saved = localStorage.getItem(storageKey)
    if (!saved) return { attempts: [], error: '' }
    const parsed: unknown = JSON.parse(saved)
    if (!Array.isArray(parsed) || !parsed.every(isAttempt)) {
      throw new Error('Saved practice results have an unexpected format.')
    }
    return { attempts: parsed, error: '' }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Browser storage is unavailable.'
    return { attempts: [], error: `Could not load saved results: ${message}` }
  }
}

function bandFromRubric(scores: number[]) {
  return Math.round((scores.reduce((sum, score) => sum + score, 0) / scores.length) * 2) / 2
}

function createAttemptId() {
  return typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function ScoreRing({ score }: { score: number | null }) {
  const circumference = 2 * Math.PI * 54
  const progress = ((score ?? 0) / 100) * circumference
  return (
    <div className="score-ring">
      <svg viewBox="0 0 128 128">
        <circle cx="64" cy="64" r="54" className="ring-track" />
        <circle cx="64" cy="64" r="54" className="ring-progress" strokeDasharray={`${progress} ${circumference}`} />
      </svg>
      <div className="score-ring-value">
        <strong>{score === null ? '—' : `${score}%`}</strong>
        <span>Practice score</span>
      </div>
    </div>
  )
}

function RecentScores({ attempts, onViewAll, scoreLabel }: {
  attempts: Attempt[]
  onViewAll: () => void
  scoreLabel: (attempt: Attempt) => string
}) {
  return (
    <article className="card recent-card">
      <div className="section-heading compact"><div><h2>Recent scores</h2></div><button className="text-button" onClick={onViewAll}>View history <Icon name="arrow" size={15}/></button></div>
      {attempts.length ? <div className="score-table">
        <div className="table-head"><span>DATE</span><span>SECTION</span><span>RESULT</span><span>SCORE</span></div>
        {attempts.map((attempt) => <div className="table-row" key={attempt.id}>
          <span>{new Date(attempt.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
          <strong>{attempt.skill}</strong><span>{scoreLabel(attempt)}</span><span className="table-score">{attempt.percent}%</span>
        </div>)}
      </div> : <p className="empty-state">No scores yet. Complete a mock test and your results will appear here.</p>}
    </article>
  )
}

function ProgressChart({ attempts, range, onRangeChange }: {
  attempts: Attempt[]
  range: string
  onRangeChange: (range: string) => void
}) {
  const points = attempts.map((attempt, index) => {
    const x = attempts.length === 1 ? 250 : (index / (attempts.length - 1)) * 500
    const y = 130 - (attempt.percent / 100) * 112
    return { x, y, attempt }
  })
  const line = points.map((point, index) => `${index ? 'L' : 'M'} ${point.x} ${point.y}`).join(' ')
  const fill = points.length ? `${line} L 500 140 L 0 140 Z` : ''

  return (
    <article className="card progress-card">
      <div className="card-heading"><div><p className="card-label">SAVED ATTEMPTS</p><h2>Score progress</h2></div>
        <select value={range} onChange={(event) => onRangeChange(event.target.value)} aria-label="Chart range">
          <option value="all">All attempts</option><option value="10">Last 10</option><option value="month">This month</option>
        </select>
      </div>
      {points.length ? <div className="chart">
        <div className="chart-axis"><span>100%</span><span>75%</span><span>50%</span><span>25%</span><span>0%</span></div>
        <div className="chart-area">
          <div className="grid-lines"><i/><i/><i/><i/><i/></div>
          <svg viewBox="0 0 500 150" preserveAspectRatio="none" aria-label="Practice score history">
            <defs><linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#df9c50" stopOpacity=".22"/><stop offset="100%" stopColor="#df9c50" stopOpacity="0"/></linearGradient></defs>
            <path className="chart-fill" d={fill}/><path className="chart-line" d={line}/>
            {points.map(({ x, y, attempt }) => <circle key={attempt.id} cx={x} cy={y} r="5" className="chart-dot"><title>{attempt.skill}: {attempt.percent}%</title></circle>)}
          </svg>
          <div className="chart-months">{points.length < 2 ? <span>{points[0]?.attempt.skill ?? ''}</span> : <><span>{new Date(points[0].attempt.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span><span>{new Date(points[points.length - 1].attempt.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span></>}</div>
        </div>
      </div> : <p className="empty-state">Complete a mock test to start your score chart.</p>}
    </article>
  )
}

function SkillPage({ skill, latest, attemptCount, onStart, onBack, scoreLabel }: {
  skill: Skill
  latest?: Attempt
  attemptCount: number
  onStart: () => void
  onBack: () => void
  scoreLabel: (attempt: Attempt) => string
}) {
  const info = skillInfo.find((item) => item.name === skill)!
  return (
    <section className="card skill-page">
      <button className="back-button" onClick={onBack}>← Back to overview</button>
      <span className="practice-icon large-icon" style={{ background: `${info.color}18`, color: info.color }}><Icon name={info.icon} size={24}/></span>
      <p className="eyebrow">{attemptCount} MOCK TEST{attemptCount === 1 ? '' : 'S'} COMPLETED</p>
      <h1>{skill} practice</h1><p className="subtitle">{info.description}</p>
      <div className="skill-details">
        <div><span>Latest result</span><strong>{latest ? scoreLabel(latest) : 'No attempts yet'}</strong></div>
        <div><span>Latest practice score</span><strong>{latest ? `${latest.percent}%` : '—'}</strong></div>
      </div>
      {skill === 'Reading' || skill === 'Listening'
        ? <p className="audio-note">This short sample test is scored automatically against its answer key. The result is a practice score, not an official IELTS band.</p>
        : <p className="audio-note">Writing and speaking are self-assessed against four IELTS criteria. This app does not claim to grade your answer like a certified examiner.</p>}
      <button className="continue-button" onClick={onStart}>Start {skill} mock <Icon name="arrow" size={17}/></button>
    </section>
  )
}

function ResultPage({ attempt, onRetake, onOverview }: {
  attempt: Attempt
  onRetake: () => void
  onOverview: () => void
}) {
  const questions = attempt.skill === 'Reading' || attempt.skill === 'Listening' ? objectiveTests[attempt.skill].questions : []
  return (
    <section className="card result-panel">
      <p className="eyebrow">MOCK TEST COMPLETE</p>
      <h1>Your {attempt.skill.toLowerCase()} result</h1>
      <div className="result-score"><strong>{attempt.band !== undefined ? attempt.band.toFixed(1) : `${attempt.percent}%`}</strong><span>{attempt.band !== undefined ? 'Self-assessed band · 0–9' : `${attempt.correct} correct out of ${attempt.total}`}</span></div>
      <p className="audio-note">{attempt.band !== undefined ? 'This band estimate is based on your own rubric ratings. It is not an official IELTS score.' : 'This is your raw score for a short practice quiz, not an official IELTS band.'}</p>
      {attempt.rubricScores && <div className="result-rubric">{rubrics[attempt.skill as 'Writing' | 'Speaking'].map((rubric, index) => <div key={rubric.label}><span>{rubric.label}</span><strong>{attempt.rubricScores?.[index]?.toFixed(1)}</strong></div>)}</div>}
      {questions.length > 0 && <div className="review-list"><h2>Answer review</h2>{questions.map((question, index) => {
        const correct = attempt.answers?.[index] === question.answer
        return <div className={`review-item ${correct ? 'correct' : 'incorrect'}`} key={question.prompt}>
          <strong>{index + 1}. {question.prompt}</strong>
          <span>Your answer: {question.options[attempt.answers?.[index] ?? -1] ?? 'No answer'}</span>
          {!correct && <span>Correct answer: {question.options[question.answer]}</span>}
          <small>{question.explanation}</small>
        </div>
      })}</div>}
      <div className="result-actions"><button className="continue-button" onClick={onRetake}>Try another test <Icon name="arrow" size={17}/></button><button className="secondary-button" onClick={onOverview}>Back to overview</button></div>
    </section>
  )
}

function ProgressPage({ attempts, range, onRangeChange, scoreLabel, onStart }: {
  attempts: Attempt[]
  range: string
  onRangeChange: (range: string) => void
  scoreLabel: (attempt: Attempt) => string
  onStart: (skill: Skill) => void
}) {
  const average = attempts.length ? Math.round(attempts.reduce((sum, attempt) => sum + attempt.percent, 0) / attempts.length) : null
  return (
    <>
      <div className="welcome-row"><div><p className="eyebrow">YOUR PRACTICE DATA</p><h1>Your progress</h1><p className="subtitle">Scores update from your completed mock tests and self-assessments.</p></div></div>
      <section className="stats-grid progress-summary">
        <article className="card summary-card"><span>Average practice score</span><strong>{average === null ? '—' : `${average}%`}</strong><small>Across {attempts.length} saved attempt{attempts.length === 1 ? '' : 's'}</small></article>
        <article className="card summary-card"><span>Tests completed</span><strong>{attempts.length}</strong><small>Saved in this browser</small></article>
        <article className="card summary-card"><span>Skills practised</span><strong>{new Set(attempts.map((attempt) => attempt.skill)).size} / 4</strong><small>Reading, listening, writing, speaking</small></article>
      </section>
      <ProgressChart attempts={[...attempts].reverse().filter((attempt) => {
        if (range === '10') return true
        if (range === 'month') {
          const date = new Date(attempt.createdAt)
          const now = new Date()
          return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
        }
        return true
      }).slice(range === '10' ? -10 : undefined)} range={range} onRangeChange={onRangeChange}/>
      <section className="card history-panel"><div className="section-heading"><div><h2>All mock test results</h2><p>Newest results first</p></div></div>
        {attempts.length ? <div className="score-table"><div className="table-head"><span>DATE</span><span>SECTION</span><span>RESULT</span><span>SCORE</span></div>
          {attempts.map((attempt) => <div className="table-row" key={attempt.id}><span>{new Date(attempt.createdAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}</span><strong>{attempt.skill}</strong><span>{scoreLabel(attempt)}</span><span className="table-score">{attempt.percent}%</span></div>)}
        </div> : <div className="empty-state">Your score history will show here after your first mock test. <div>{allSkills.map((skill) => <button className="secondary-button" key={skill} onClick={() => onStart(skill)}>Start {skill}</button>)}</div></div>}
      </section>
    </>
  )
}

function StudyPlan({ attempts, onStart, onViewProgress }: { attempts: Attempt[]; onStart: (skill: Skill) => void; onViewProgress: () => void }) {
  const latest = allSkills.map((skill) => attempts.find((attempt) => attempt.skill === skill))
  const nextSkill = latest.findIndex((attempt) => !attempt)
  const focusSkill = nextSkill >= 0 ? allSkills[nextSkill] : [...latest].filter((attempt): attempt is Attempt => Boolean(attempt)).sort((a, b) => a.percent - b.percent)[0]?.skill ?? 'Reading'
  return (
    <section className="card plan-panel"><p className="eyebrow">A SIMPLE PLAN BASED ON YOUR RESULTS</p><h1>Study plan</h1><p className="subtitle">Start with one short practice session, review your answers, then revisit the skill that needs the most work.</p>
      <div className="plan-steps">
        <article><span>01</span><div><h2>{latest.some((attempt) => !attempt) ? `Try ${focusSkill}` : `Review ${focusSkill}`}</h2><p>{latest.some((attempt) => !attempt) ? 'Complete a test in a skill you have not practised yet.' : 'Your lowest recent practice score is in this skill.'}</p></div><button className="secondary-button" onClick={() => onStart(focusSkill)}>Start test</button></article>
        <article><span>02</span><div><h2>Check your feedback</h2><p>Review correct answers or compare your self-ratings across the four criteria.</p></div><button className="secondary-button" disabled={!attempts.length} onClick={onViewProgress}>View progress</button></article>
        <article><span>03</span><div><h2>Practise another skill</h2><p>Rotate through Reading, Listening, Writing, and Speaking to build balanced preparation.</p></div><button className="secondary-button" onClick={() => onStart(allSkills.find((skill) => skill !== focusSkill) ?? 'Listening')}>Choose skill</button></article>
      </div>
    </section>
  )
}

export default function App() {
  const initialStorage = useMemo(() => readAttempts(), [])
  const [attempts, setAttempts] = useState<Attempt[]>(initialStorage.attempts)
  const [storageError, setStorageError] = useState(initialStorage.error)
  const [view, setView] = useState<'overview' | 'progress' | 'plan' | 'settings' | 'skill' | 'test' | 'result'>('overview')
  const [activeSkill, setActiveSkill] = useState<Skill>('Reading')
  const [search, setSearch] = useState('')
  const [range, setRange] = useState('all')
  const [answers, setAnswers] = useState<number[]>([])
  const [rubricScores, setRubricScores] = useState<number[]>([])
  const [writingResponse, setWritingResponse] = useState('')
  const [activeResult, setActiveResult] = useState<Attempt | null>(null)
  const [showTranscript, setShowTranscript] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [confirmClear, setConfirmClear] = useState(false)
  const [testError, setTestError] = useState('')

  useEffect(() => {
    if (storageError) return
    try {
      localStorage.setItem(storageKey, JSON.stringify(attempts))
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Browser storage is unavailable.'
      setStorageError(`Could not save your results: ${message}`)
    }
  }, [attempts, storageError])

  const attemptsByDate = [...attempts].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  const latestBySkill = allSkills.map((skill) => attemptsByDate.find((attempt) => attempt.skill === skill))
  const attemptedSkills = latestBySkill.filter(Boolean).length
  const overallScore = attempts.length
    ? Math.round(attempts.reduce((sum, attempt) => sum + attempt.percent, 0) / attempts.length)
    : null
  const thisWeekCount = attempts.filter((attempt) => {
    const age = Date.now() - new Date(attempt.createdAt).getTime()
    return age >= 0 && age < 7 * 24 * 60 * 60 * 1000
  }).length
  const visibleSkills = skillInfo.filter((skill) => skill.name.toLowerCase().includes(search.trim().toLowerCase()))
  const chartAttempts = [...attempts].sort((a, b) => a.createdAt.localeCompare(b.createdAt)).filter((attempt) => {
    if (range === '10') return true
    if (range === 'month') {
      const date = new Date(attempt.createdAt)
      const now = new Date()
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
    }
    return true
  }).slice(range === '10' ? -10 : undefined)
  const testQuestions = activeSkill === 'Reading' || activeSkill === 'Listening'
    ? objectiveTests[activeSkill].questions
    : []
  const subjectiveRubrics = activeSkill === 'Writing' || activeSkill === 'Speaking' ? rubrics[activeSkill] : []

  function navigateToSkill(skill: Skill) {
    setActiveSkill(skill)
    setView('skill')
    setTestError('')
  }

  function startMock(skill: Skill) {
    setActiveSkill(skill)
    setAnswers(Array(skill === 'Reading' || skill === 'Listening' ? objectiveTests[skill].questions.length : 0).fill(-1))
    setRubricScores(Array(skill === 'Writing' || skill === 'Speaking' ? rubrics[skill].length : 0).fill(-1))
    setWritingResponse('')
    setShowTranscript(false)
    setTestError('')
    setView('test')
  }

  function submitMock() {
    let result: Attempt
    if (activeSkill === 'Reading' || activeSkill === 'Listening') {
      const questions = objectiveTests[activeSkill].questions
      if (answers.length !== questions.length || answers.some((answer) => answer < 0)) {
        setTestError('Answer every question before submitting.')
        return
      }
      const correct = questions.reduce((total, question, index) => total + Number(answers[index] === question.answer), 0)
      result = {
        id: createAttemptId(),
        skill: activeSkill,
        createdAt: new Date().toISOString(),
        percent: Math.round((correct / questions.length) * 100),
        correct,
        total: questions.length,
        answers,
      }
    } else {
      if (rubricScores.length !== subjectiveRubrics.length || rubricScores.some((score) => score < 0 || !Number.isFinite(score))) {
        setTestError('Choose a band score for every rubric criterion before submitting.')
        return
      }
      if (activeSkill === 'Writing' && writingResponse.trim().split(/\s+/).filter(Boolean).length < 30) {
        setTestError('Write at least 30 words before submitting your writing self-assessment.')
        return
      }
      const band = bandFromRubric(rubricScores)
      result = {
        id: createAttemptId(),
        skill: activeSkill,
        createdAt: new Date().toISOString(),
        percent: Math.round((band / 9) * 100),
        band,
        rubricScores,
      }
    }
    setAttempts((current) => [result, ...current])
    setActiveResult(result)
    setView('result')
    setTestError('')
  }

  function clearProgress() {
    try {
      localStorage.removeItem(storageKey)
      setAttempts([])
      setStorageError('')
      setConfirmClear(false)
      setView('overview')
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Browser storage is unavailable.'
      setStorageError(`Could not clear saved results: ${message}`)
    }
  }

  function playListeningPassage() {
    if (!('speechSynthesis' in window)) {
      setTestError('Audio playback is not supported in this browser. Use “Show transcript” to complete this practice test.')
      return
    }
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(objectiveTests.Listening.passage)
    utterance.rate = 0.88
    window.speechSynthesis.speak(utterance)
  }

  function scoreLabel(attempt: Attempt) {
    if (attempt.band !== undefined) return `${attempt.band.toFixed(1)} / 9`
    return `${attempt.correct ?? 0} / ${attempt.total ?? 0} (${attempt.percent}%)`
  }

  const activeSectionAttempt = attemptsByDate.find((attempt) => attempt.skill === activeSkill)
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand brand-button" onClick={() => setView('overview')} aria-label="Go to overview">
          <span className="brand-mark">I</span>
          <span>IELTS<span>Pro</span></span>
        </button>

        <nav className="main-nav" aria-label="Main navigation">
          <p className="nav-label">LEARN</p>
          <button className={`nav-item ${view === 'overview' ? 'active' : ''}`} onClick={() => setView('overview')}><Icon name="grid"/><span>Overview</span></button>
          {skillInfo.map((skill) => (
            <button key={skill.name} className={`nav-item ${activeSkill === skill.name && ['skill', 'test', 'result'].includes(view) ? 'active' : ''}`} onClick={() => navigateToSkill(skill.name)}>
              <Icon name={skill.icon}/><span>{skill.name}</span>
            </button>
          ))}
          <p className="nav-label nav-label-second">TOOLS</p>
          <button className={`nav-item ${view === 'progress' ? 'active' : ''}`} onClick={() => setView('progress')}><Icon name="chart"/><span>Progress</span></button>
          <button className={`nav-item ${view === 'plan' ? 'active' : ''}`} onClick={() => setView('plan')}><Icon name="calendar"/><span>Study plan</span></button>
        </nav>

        <div className="sidebar-footer">
          <button className={`nav-item ${view === 'settings' ? 'active' : ''}`} onClick={() => setView('settings')}><Icon name="settings"/><span>Settings</span></button>
          <div className="profile">
            <div className="avatar">AK</div>
            <div><strong>Amina Khan</strong><span>IELTS learner</span></div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <label className="search-box">
            <Icon name="search" size={18}/>
            <input aria-label="Search practice skills" placeholder="Search practice skills..." value={search} onChange={(event) => setSearch(event.target.value)} onKeyDown={(event) => {
              if (event.key === 'Enter' && visibleSkills[0]) navigateToSkill(visibleSkills[0].name)
            }}/>
            <kbd>Enter</kbd>
          </label>
          <div className="notification-wrap">
            <button className="icon-button" aria-label="Notifications" aria-expanded={showNotifications} onClick={() => setShowNotifications((show) => !show)}>
              <Icon name="bell" size={19}/>
              {thisWeekCount > 0 && <span className="notification-dot"/>}
            </button>
            {showNotifications && <div className="notification-popover">{thisWeekCount ? `${thisWeekCount} mock test${thisWeekCount === 1 ? '' : 's'} completed in the last 7 days.` : 'No new activity yet. Complete a mock test to see updates here.'}</div>}
          </div>
        </header>

        <div className="page">
          {storageError && <p className="storage-warning" role="alert">{storageError} Scores from this session are still available until you leave this page.</p>}

          {view === 'overview' && (
            <>
              <div className="welcome-row">
                <div>
                  <p className="eyebrow">{new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }).toUpperCase()}</p>
                  <h1>Welcome back, Amina</h1>
                  <p className="subtitle">{attempts.length ? 'Your results below update every time you complete a practice test.' : 'Take a short mock test to get your first score and start tracking progress.'}</p>
                </div>
                <button className="continue-button" onClick={() => {
                  const unpractised = latestBySkill.findIndex((item) => !item)
                  const weakest = [...latestBySkill].filter((item): item is Attempt => Boolean(item)).sort((a, b) => a.percent - b.percent)[0]
                  const nextSkill = unpractised >= 0 ? allSkills[unpractised] : weakest?.skill ?? 'Reading'
                  startMock(nextSkill ?? 'Reading')
                }}>Start a mock test <Icon name="arrow" size={17}/></button>
              </div>

              <section className="stats-grid">
                <article className="card score-card">
                  <div className="card-heading">
                    <div><p className="card-label">YOUR RESULTS</p><h2>Overall practice score</h2></div>
                    <span className="trend">{attempts.length} attempt{attempts.length === 1 ? '' : 's'}</span>
                  </div>
                  <div className="score-content">
                    <ScoreRing score={overallScore}/>
                    <div className="target-progress">
                      <div className="target-label"><span>Skills practised</span><strong>{attemptedSkills} / 4</strong></div>
                      <div className="progress-track"><div style={{ width: `${attemptedSkills * 25}%` }}/></div>
                      <p><Icon name="target" size={15}/> Average of your saved mock results</p>
                    </div>
                  </div>
                </article>

                <article className="card study-card">
                  <div className="card-heading"><div><p className="card-label">RECENT ACTIVITY</p><h2>Practice sessions</h2></div><button className="text-button" onClick={() => setView('progress')}>View history <Icon name="arrow" size={15}/></button></div>
                  <div className="activity-summary">
                    <div><span className="study-icon green"><Icon name="chart" size={18}/></span><strong>{attempts.length}</strong><p>Total attempts</p></div>
                    <div><span className="study-icon orange"><Icon name="calendar" size={18}/></span><strong>{thisWeekCount}</strong><p>Last 7 days</p></div>
                  </div>
                  <div className="activity-skills">
                    {skillInfo.map((skill) => {
                      const count = attempts.filter((attempt) => attempt.skill === skill.name).length
                      const maxCount = Math.max(1, ...skillInfo.map((item) => attempts.filter((attempt) => attempt.skill === item.name).length))
                      return <div key={skill.name} title={`${skill.name}: ${count} test${count === 1 ? '' : 's'}`}><span style={{ height: `${Math.max(count ? 15 : 4, (count / maxCount) * 100)}%`, background: skill.color }}/><small>{skill.name.slice(0, 1)}</small></div>
                    })}
                  </div>
                </article>
              </section>

              <section className="section-block">
                <div className="section-heading"><div><h2>Practice areas</h2><p>Choose a section to start a mock test</p></div><button className="text-button" onClick={() => setView('progress')}>View progress <Icon name="arrow" size={15}/></button></div>
                <div className="practice-grid">
                  {visibleSkills.map((skill) => {
                    const latest = attemptsByDate.find((attempt) => attempt.skill === skill.name)
                    const count = attempts.filter((attempt) => attempt.skill === skill.name).length
                    return <article className="practice-card" key={skill.name}>
                      <button className="practice-card-open" onClick={() => navigateToSkill(skill.name)} aria-label={`Open ${skill.name} practice`}>
                        <div className="practice-top"><span className="practice-icon" style={{ background: `${skill.color}18`, color: skill.color }}><Icon name={skill.icon} size={19}/></span><span className="section-score">{latest ? `${latest.percent}%` : '—'}</span></div>
                        <h3>{skill.name}</h3><p>{count ? `${count} mock test${count === 1 ? '' : 's'} · Latest ${scoreLabel(latest!)}` : skill.description}</p>
                        <div className="practice-progress"><span style={{ width: `${latest?.percent ?? 0}%`, background: skill.color }}/></div>
                        <div className="practice-bottom"><strong>{latest ? 'Latest score' : 'Not practised yet'}</strong><span><Icon name="arrow" size={16}/></span></div>
                      </button>
                      <button className="practice-start" onClick={() => startMock(skill.name)}>Start test</button>
                    </article>
                  })}
                  {!visibleSkills.length && <p className="empty-state">No practice skill matches “{search}”. Try Reading, Listening, Writing, or Speaking.</p>}
                </div>
              </section>

              <section className="bottom-grid">
                <RecentScores attempts={attemptsByDate.slice(0, 5)} onViewAll={() => setView('progress')} scoreLabel={scoreLabel}/>
                <ProgressChart attempts={chartAttempts} range={range} onRangeChange={setRange}/>
              </section>
            </>
          )}

          {view === 'skill' && <SkillPage skill={activeSkill} latest={activeSectionAttempt} attemptCount={attempts.filter((attempt) => attempt.skill === activeSkill).length} onStart={() => startMock(activeSkill)} onBack={() => setView('overview')} scoreLabel={scoreLabel}/>}

          {view === 'test' && (
            <section className="card test-panel">
              <button className="back-button" onClick={() => setView('skill')}>← Back to {activeSkill}</button>
              <p className="eyebrow">{activeSkill === 'Reading' || activeSkill === 'Listening' ? '5 QUESTIONS · OBJECTIVELY SCORED' : 'IELTS-STYLE TASK · SELF-ASSESSMENT'}</p>
              <h1>{activeSkill} mock test</h1>
              <p className="subtitle">{activeSkill === 'Reading' || activeSkill === 'Listening' ? 'Choose one answer for every question, then submit to see your score and explanations.' : 'Complete the task, then rate each criterion using the IELTS public band scale. This is your self-assessment, not an official examiner score.'}</p>

              {(activeSkill === 'Reading' || activeSkill === 'Listening') && (
                <>
                  <div className="passage-card">
                    <div className="passage-heading"><h2>{activeSkill === 'Reading' ? 'Read the passage' : 'Listen to the announcement'}</h2>
                      {activeSkill === 'Listening' && <button className="secondary-button" onClick={playListeningPassage}>▶ Play recording</button>}
                    </div>
                    {activeSkill === 'Listening' && <button className="transcript-toggle" onClick={() => setShowTranscript((show) => !show)}>{showTranscript ? 'Hide transcript' : 'Show transcript'}</button>}
                    {(activeSkill === 'Reading' || showTranscript) && <p>{objectiveTests[activeSkill].passage}</p>}
                    {activeSkill === 'Listening' && <p className="audio-note">Listen to the recording before answering. You can replay it. Audio is generated by your browser.</p>}
                  </div>
                  <div className="question-list">
                    {testQuestions.map((question, index) => <fieldset className="question-card" key={question.prompt}>
                      <legend><span>Question {index + 1}</span>{question.prompt}</legend>
                      {question.options.map((option, optionIndex) => <label className={`answer-option ${answers[index] === optionIndex ? 'selected' : ''}`} key={option}>
                        <input type="radio" name={`question-${index}`} value={optionIndex} checked={answers[index] === optionIndex} onChange={() => setAnswers((current) => current.map((answer, answerIndex) => answerIndex === index ? optionIndex : answer))}/>
                        <span>{option}</span>
                      </label>)}
                    </fieldset>)}
                  </div>
                </>
              )}

              {(activeSkill === 'Writing' || activeSkill === 'Speaking') && (
                <>
                  <div className="passage-card subjective-task">
                    <h2>{activeSkill === 'Writing' ? 'Writing prompt' : 'Speaking Part 2 cue card'}</h2>
                    <p>{activeSkill === 'Writing' ? writingPrompt : speakingPrompt}</p>
                    {activeSkill === 'Writing'
                      ? <label className="response-label">Your response <textarea value={writingResponse} onChange={(event) => setWritingResponse(event.target.value)} rows={8} placeholder="Write at least 30 words to submit your self-assessment."/></label>
                      : <p className="audio-note">Speak for 1–2 minutes, then score yourself honestly. Your spoken response is not recorded or uploaded.</p>}
                  </div>
                  <div className="rubric-list"><h2>Self-assessment rubric</h2><p>Choose a band from 0 to 9 in half-band steps for each criterion.</p>
                    {subjectiveRubrics.map((rubric, index) => <label className="rubric-row" key={rubric.label}>
                      <span><strong>{rubric.label}</strong><small>{rubric.description}</small></span>
                      <select aria-label={`${rubric.label} band score`} value={rubricScores[index] !== undefined && rubricScores[index] >= 0 ? rubricScores[index] : ''} onChange={(event) => setRubricScores((current) => {
                        const next = [...current]
                        next[index] = Number(event.target.value)
                        return next
                      })}>
                        <option value="" disabled>Band</option>
                        {Array.from({ length: 19 }, (_, optionIndex) => optionIndex * 0.5).map((score) => <option value={score} key={score}>{score.toFixed(1)}</option>)}
                      </select>
                    </label>)}
                  </div>
                </>
              )}

              {testError && <p className="form-error" role="alert">{testError}</p>}
              <button className="continue-button submit-button" onClick={submitMock}>{activeSkill === 'Writing' || activeSkill === 'Speaking' ? 'Save self-assessment' : 'Submit answers'} <Icon name="arrow" size={17}/></button>
            </section>
          )}

          {view === 'result' && activeResult && <ResultPage attempt={activeResult} onRetake={() => startMock(activeResult.skill)} onOverview={() => setView('overview')}/>}

          {view === 'progress' && <ProgressPage attempts={attemptsByDate} range={range} onRangeChange={setRange} scoreLabel={scoreLabel} onStart={startMock}/>}

          {view === 'plan' && <StudyPlan attempts={attemptsByDate} onStart={startMock} onViewProgress={() => setView('progress')}/>}

          {view === 'settings' && <section className="card settings-panel"><p className="eyebrow">YOUR DATA</p><h1>Settings</h1><p className="subtitle">Your mock-test scores are saved in this browser on this device. They are not sent to a server.</p>
            <div className="settings-row"><div><strong>Practice history</strong><p>{attempts.length} saved test result{attempts.length === 1 ? '' : 's'}</p></div>
              {!confirmClear ? <button className="secondary-button danger-button" disabled={!attempts.length} onClick={() => setConfirmClear(true)}>Clear all results</button> : <div className="confirm-actions"><span>Delete all saved scores?</span><button className="secondary-button" onClick={() => setConfirmClear(false)}>Cancel</button><button className="secondary-button danger-button" onClick={clearProgress}>Delete</button></div>}
            </div>
          </section>}

          {(view === 'overview' || view === 'progress') && storageError && <p className="storage-note">Progress saving is disabled until browser storage is available and the page is reloaded.</p>}
          <p className="score-disclaimer">Practice results are estimates from these short sample tests. They are not official IELTS scores.</p>
        </div>
      </main>
    </div>
  )
}
