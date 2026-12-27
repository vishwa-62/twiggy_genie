import { useMemo, useState } from 'react'
import { BrowserRouter, NavLink, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import {
  Activity, ArrowDownRight, ArrowUpRight, BarChart3, Bell, BookOpen, CalendarDays,
  Check, ChevronDown, CircleHelp, ClipboardCheck, Download, FileText, GraduationCap,
  LayoutDashboard, LogOut, Menu, MessageCircle, Search, ShieldCheck, SlidersHorizontal,
  TrendingUp, TriangleAlert, Users, X,
} from 'lucide-react'
import './App.css'

const initialStudents = [
  { id: 'STU-2024-001', name: 'Aarav Sharma', email: 'aarav.sharma@campus.edu', course: 'B.Tech CSE', year: '3rd Year', attendance: 88, marks: 82, risk: 'Low', color: '#7658d6' },
  { id: 'STU-2024-014', name: 'Ishita Patel', email: 'ishita.patel@campus.edu', course: 'B.Tech CSE', year: '2nd Year', attendance: 72, marks: 68, risk: 'Medium', color: '#dc5790' },
  { id: 'STU-2024-022', name: 'Rohan Mehta', email: 'rohan.mehta@campus.edu', course: 'BBA', year: '2nd Year', attendance: 58, marks: 54, risk: 'High', color: '#d88734' },
  { id: 'STU-2024-037', name: 'Saanvi Reddy', email: 'saanvi.reddy@campus.edu', course: 'B.Sc IT', year: '1st Year', attendance: 91, marks: 89, risk: 'Low', color: '#329ba0' },
  { id: 'STU-2024-041', name: 'Kabir Singh', email: 'kabir.singh@campus.edu', course: 'B.Tech ME', year: '3rd Year', attendance: 64, marks: 61, risk: 'High', color: '#d15d5d' },
  { id: 'STU-2024-053', name: 'Diya Nair', email: 'diya.nair@campus.edu', course: 'BCA', year: '2nd Year', attendance: 76, marks: 74, risk: 'Medium', color: '#5170cc' },
  { id: 'STU-2024-068', name: 'Arjun Das', email: 'arjun.das@campus.edu', course: 'B.Com', year: '1st Year', attendance: 84, marks: 79, risk: 'Low', color: '#3b9b72' },
]

const initialSessions = [
  { name: 'Rohan Mehta', id: 'STU-2024-022', reason: 'Low attendance & marks', counselor: 'Dr. N. Iyer', status: 'Scheduled', follow: 'Dec 04, 2026', recommendation: 'Discuss attendance barriers and agree on a weekly study plan.' },
  { name: 'Kabir Singh', id: 'STU-2024-041', reason: 'Multiple arrears', counselor: 'Ms. P. Kapoor', status: 'In progress', follow: 'Dec 06, 2026', recommendation: 'Connect with subject faculty and arrange remedial support.' },
  { name: 'Ishita Patel', id: 'STU-2024-014', reason: 'Declining performance', counselor: 'Dr. N. Iyer', status: 'Pending', follow: 'Dec 09, 2026', recommendation: 'Explore academic support and a peer study group.' },
]

const navItems = [
  ['/dashboard', 'Overview', LayoutDashboard],
  ['/students', 'Students', Users],
  ['/academics', 'Attendance & marks', ClipboardCheck],
  ['/risk', 'Dropout risk', Activity],
  ['/counseling', 'Counseling', MessageCircle],
  ['/reports', 'Reports & analytics', BarChart3],
]

function Login() {
  const [role, setRole] = useState('Admin')
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()
  return <div className="login-page">
    <aside className="login-aside">
      <div className="brand login-brand"><div className="brand-mark"><GraduationCap size={23} /></div><div><b>EduSight</b><span>Student success, in focus</span></div></div>
      <div className="login-art" aria-hidden="true"><div className="orb orb-one" /><div className="orb orb-two" />
        <div className="illustration-card"><div className="mini-chart"><span /><span /><span /><span /><span /></div><div className="illustration-copy"><b>91%</b><small>Student success<br />intervention rate</small></div></div>
        <div className="insight-pill"><ShieldCheck size={18} /><div><b>Early support matters</b><small>Turn insights into action</small></div></div>
      </div>
      <div className="login-message"><h1>Every student<br />deserves to thrive.</h1><p>Bring academic insights and timely student support together in one campus workspace.</p></div>
    </aside>
    <main className="login-main">
      <form className="login-box" onSubmit={(event) => { event.preventDefault(); navigate('/dashboard') }}>
        <div className="mobile-brand"><GraduationCap size={24} /> EduSight</div>
        <div className="eyebrow">CAMPUS SUPPORT PORTAL</div><h2>Welcome back</h2><p className="subtitle">Sign in to your account to continue</p>
        <label className="field-label" htmlFor="login-email">Email address</label><div className="input-wrap"><Users /><input id="login-email" type="email" defaultValue="admin@edusight.edu" required /></div>
        <label className="field-label" htmlFor="login-password">Password</label><div className="input-wrap"><ShieldCheck /><input id="login-password" type={showPassword ? 'text' : 'password'} defaultValue="demo1234" required /><button type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? 'Hide' : 'Show'}</button></div>
        <span className="field-label">Select your role</span><div className="roles">{['Admin', 'Faculty', 'Counselor', 'Student'].map(item => <button type="button" key={item} className={role === item ? 'active' : ''} onClick={() => setRole(item)}>{item}</button>)}</div>
        <div className="login-options"><label><input type="checkbox" /> Remember me</label><span>Demo access · no password check</span></div>
        <button className="signin" type="submit">Sign in <span>→</span></button>
        <p className="login-demo-note">Frontend demo only. Any valid email and password will continue.</p>
      </form>
    </main>
  </div>
}

function Sidebar({ open, setOpen }) {
  return <>
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      <div className="brand"><div className="brand-mark"><GraduationCap size={22} /></div><div><b>EduSight</b><span>Campus intelligence</span></div><button className="close-menu" aria-label="Close navigation" onClick={() => setOpen(false)}><X /></button></div>
      <div className="nav-caption">WORKSPACE</div>
      <nav>{navItems.map(([to, label, Icon]) => <NavLink key={to} to={to} onClick={() => setOpen(false)}><Icon /><span>{label}</span>{label === 'Dropout risk' && <i className="nav-count">12</i>}</NavLink>)}</nav>
      <div className="sidebar-bottom"><div className="support-card"><div className="support-icon"><CircleHelp size={17} /></div><div><b>Need a hand?</b><span>Visit help center</span></div></div><NavLink to="/"><LogOut /><span>Sign out</span></NavLink></div>
      <div className="sidebar-foot">© 2026 EduSight <span>v1.0 demo</span></div>
    </aside>
    {open && <button className="backdrop" aria-label="Close navigation" onClick={() => setOpen(false)} />}
  </>
}

function Header({ setOpen }) {
  return <header className="topbar"><button className="menu-btn" aria-label="Open navigation" onClick={() => setOpen(true)}><Menu /></button>
    <div className="global-search"><Search /><input placeholder="Search students, courses..." aria-label="Search" /></div>
    <div className="header-actions"><span className="semester-label"><span /> Fall semester 2026</span><button className="notification" aria-label="Notifications"><Bell /><i /></button>
      <div className="profile"><div className="avatar">AM</div><div><b>Alex Morgan</b><small>Administrator</small></div><ChevronDown size={15} /></div>
    </div>
  </header>
}

function Shell({ students, setStudents, sessions, setSessions }) {
  const [open, setOpen] = useState(false)
  return <div className="app-shell"><Sidebar open={open} setOpen={setOpen} /><div className="main-area"><Header setOpen={setOpen} /><main className="content"><Routes>
    <Route path="dashboard" element={<Dashboard students={students} />} />
    <Route path="students" element={<Students students={students} setStudents={setStudents} />} />
    <Route path="academics" element={<Academics students={students} setStudents={setStudents} />} />
    <Route path="risk" element={<Risk students={students} />} />
    <Route path="counseling" element={<Counseling sessions={sessions} setSessions={setSessions} />} />
    <Route path="reports" element={<Reports students={students} />} />
    <Route path="*" element={<Navigate to="/dashboard" replace />} />
  </Routes></main></div></div>
}

function PageTitle({ title, sub, action }) {
  return <div className="page-title"><div><div className="eyebrow">EDUSIGHT / CAMPUS</div><h1>{title}</h1><p>{sub}</p></div>{action}</div>
}

function StatCard({ icon: Icon, label, value, change, tone, direction = 'up' }) {
  const ChangeIcon = direction === 'up' ? ArrowUpRight : ArrowDownRight
  return <article className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={20} /></div><div className="stat-copy"><p>{label}</p><h3>{value}</h3><small className={direction === 'up' ? 'positive' : 'positive'}><ChangeIcon size={13} />{change}</small></div></article>
}

function PanelHeading({ title, sub, action }) {
  return <div className="panel-head"><div><h3>{title}</h3>{sub && <p>{sub}</p>}</div>{action}</div>
}

function RiskBadge({ risk }) {
  return <span className={`risk-badge ${risk.toLowerCase()}`}><i />{risk}</span>
}

function Dashboard({ students }) {
  const bars = [63, 72, 66, 79, 74, 84, 76, 88, 81, 92, 85, 90]
  const riskCount = students.filter(student => student.risk === 'High').length
  return <>
    <PageTitle title="Good morning, Alex" sub="Here’s what’s happening across your campus today." action={<button className="outline-btn"><CalendarDays size={16} /> Last 30 days <ChevronDown size={15} /></button>} />
    <div className="demo-banner"><span><Activity size={16} /> Demo workspace</span> Sample student records and illustrative risk estimates — not real AI predictions.</div>
    <section className="stats-grid">
      <StatCard icon={Users} label="Enrolled students" value="1,248" change="8.2% vs last month" tone="blue" />
      <StatCard icon={TriangleAlert} label="High-risk students" value={String(Math.max(riskCount, 86)).padStart(2, '0')} change="3.1% vs last month" tone="orange" direction="down" />
      <StatCard icon={MessageCircle} label="Need counseling" value="42" change="12.5% vs last month" tone="purple" />
      <StatCard icon={TrendingUp} label="Average performance" value="76.4%" change="4.6% vs last month" tone="green" />
    </section>
    <section className="dashboard-grid">
      <article className="panel performance"><PanelHeading title="Student performance" sub="Average score across all departments" action={<NavLink className="text-link" to="/reports">View analytics <span>→</span></NavLink>} />
        <div className="chart-wrap"><div className="y-labels"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div><div className="bar-chart">{bars.map((bar, index) => <div className="bar-col" key={index}><div className={`bar ${index === 9 ? 'highlight' : ''}`} style={{ height: `${bar}%` }} title={`${bar}%`} /><span>{['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][index]}</span></div>)}</div></div>
      </article>
      <article className="panel risk-panel"><PanelHeading title="Risk distribution" sub="Current semester" action={<span className="chart-period">This term</span>} />
        <div className="donut-wrap"><div className="donut"><div><b>248</b><small>Reviewed</small></div></div></div>
        <div className="legend"><span><i className="low" />Low risk <b>162</b></span><span><i className="medium" />Medium risk <b>52</b></span><span><i className="high" />High risk <b>34</b></span></div>
      </article>
    </section>
    <section className="panel"><PanelHeading title="Students to check in on" sub="Illustrative risk estimates from sample data" action={<NavLink className="text-link" to="/risk">See risk overview <span>→</span></NavLink>} /><StudentTable students={students} compact /></section>
  </>
}

function StudentTable({ students, compact = false }) {
  const [query, setQuery] = useState('')
  const [riskFilter, setRiskFilter] = useState('All risk levels')
  const filtered = useMemo(() => students.filter(student => `${student.name} ${student.id} ${student.course}`.toLowerCase().includes(query.toLowerCase()) && (riskFilter === 'All risk levels' || student.risk === riskFilter)).slice(0, compact ? 5 : undefined), [students, query, riskFilter, compact])
  return <>
    <div className="table-tools"><div className="table-search"><Search size={16} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search by name, ID, or course..." aria-label="Search students" /></div>
      {!compact && <label className="select-wrap"><SlidersHorizontal size={15} /><select value={riskFilter} onChange={event => setRiskFilter(event.target.value)} aria-label="Filter by risk"><option>All risk levels</option><option>Low</option><option>Medium</option><option>High</option></select><ChevronDown size={14} /></label>}
    </div>
    <div className="table-scroll"><table><thead><tr><th>STUDENT</th><th>COURSE</th><th>ATTENDANCE</th><th>AVG. MARKS</th><th>RISK LEVEL</th><th /></tr></thead><tbody>
      {filtered.map(student => <tr key={student.id}><td><div className="student-cell"><div className="student-avatar" style={{ background: student.color }}>{student.name.split(' ').map(part => part[0]).join('')}</div><div><b>{student.name}</b><small>{student.id}</small></div></div></td><td><b>{student.course}</b><small>{student.year}</small></td><td><div className="progress-cell"><span>{student.attendance}%</span><div><i style={{ width: `${student.attendance}%` }} /></div></div></td><td><b>{student.marks}%</b></td><td><RiskBadge risk={student.risk} /></td><td><button className="row-menu" aria-label={`More options for ${student.name}`}>···</button></td></tr>)}
      {!filtered.length && <tr><td className="empty-row" colSpan="6">No students match your search.</td></tr>}
    </tbody></table></div>
  </>
}

function Students({ students, setStudents }) {
  const [adding, setAdding] = useState(false)
  const [name, setName] = useState('')
  const [course, setCourse] = useState('B.Tech CSE')
  function addStudent(event) {
    event.preventDefault()
    const id = `STU-2026-${String(students.length + 1).padStart(3, '0')}`
    setStudents([...students, { id, name, email: `${name.toLowerCase().trim().replace(/\s+/g, '.')}@campus.edu`, course, year: '1st Year', attendance: 0, marks: 0, risk: 'Medium', color: '#5170cc' }])
    setName('')
    setAdding(false)
  }
  return <>
    <PageTitle title="Student management" sub="A central view of student profiles and academic progress." action={<button className="primary-btn" onClick={() => setAdding(true)}>+ Add student</button>} />
    <section className="panel"><PanelHeading title="All students" sub={`${students.length} sample records`} action={<ExportButton students={students} />} /><StudentTable students={students} /></section>
    {adding && <div className="modal-backdrop" onClick={() => setAdding(false)}><form className="modal" onSubmit={addStudent} onClick={event => event.stopPropagation()}><div className="modal-heading"><div><h2>Add a student</h2><p>New record will be added to this demo session.</p></div><button type="button" aria-label="Close" onClick={() => setAdding(false)}><X size={19} /></button></div><label className="field-label" htmlFor="student-name">Full name</label><input className="form-input" id="student-name" value={name} onChange={event => setName(event.target.value)} required /><label className="field-label" htmlFor="student-course">Course</label><select className="form-input" id="student-course" value={course} onChange={event => setCourse(event.target.value)}>{['B.Tech CSE', 'B.Tech ME', 'BBA', 'BCA', 'B.Sc IT', 'B.Com'].map(item => <option key={item}>{item}</option>)}</select><div className="modal-actions"><button type="button" className="outline-btn" onClick={() => setAdding(false)}>Cancel</button><button type="submit" className="primary-btn">Add student</button></div></form></div>}
  </>
}

function Academics({ students, setStudents }) {
  const [period, setPeriod] = useState('Mid-term 2026')
  function updateRecord(id, field, value) {
    const number = Math.max(0, Math.min(100, Number(value)))
    setStudents(students.map(student => student.id === id ? { ...student, [field]: number } : student))
  }
  return <>
    <PageTitle title="Attendance & marks" sub="Review and update sample academic records by student." action={<label className="select-wrap period-select"><CalendarDays size={16} /><select value={period} onChange={event => setPeriod(event.target.value)}><option>Mid-term 2026</option><option>Finals 2026</option><option>Internal assessment</option></select><ChevronDown size={14} /></label>} />
    <div className="demo-banner"><span><FileText size={16} /> Editable demo records</span> Updates stay in this browser session and are not saved to a database.</div>
    <section className="stats-grid compact-stats"><StatCard icon={ClipboardCheck} label="Class attendance avg." value={`${Math.round(students.reduce((sum, student) => sum + student.attendance, 0) / students.length)}%`} change="Across sample students" tone="blue" /><StatCard icon={BookOpen} label="Average marks" value={`${Math.round(students.reduce((sum, student) => sum + student.marks, 0) / students.length)}%`} change="Current assessment" tone="purple" /><StatCard icon={TriangleAlert} label="Below 75% attendance" value={String(students.filter(student => student.attendance < 75).length).padStart(2, '0')} change="Requires follow-up" tone="orange" direction="down" /><StatCard icon={Check} label="Assessment period" value="Mid-term" change="2026 academic year" tone="green" /></section>
    <section className="panel"><PanelHeading title="Academic records" sub={`Attendance and marks · ${period}`} action={<span className="inline-hint">Click a value to edit</span>} />
      <div className="table-scroll"><table><thead><tr><th>STUDENT</th><th>COURSE</th><th>ATTENDANCE (%)</th><th>MARKS (%)</th><th>PERFORMANCE</th></tr></thead><tbody>{students.map(student => <tr key={student.id}><td><div className="student-cell"><div className="student-avatar" style={{ background: student.color }}>{student.name.split(' ').map(part => part[0]).join('')}</div><div><b>{student.name}</b><small>{student.id}</small></div></div></td><td><b>{student.course}</b><small>{student.year}</small></td><td><input className="number-input" type="number" min="0" max="100" value={student.attendance} onChange={event => updateRecord(student.id, 'attendance', event.target.value)} aria-label={`${student.name} attendance`} /><span className="percent-sign">%</span></td><td><input className="number-input" type="number" min="0" max="100" value={student.marks} onChange={event => updateRecord(student.id, 'marks', event.target.value)} aria-label={`${student.name} marks`} /><span className="percent-sign">%</span></td><td><RiskBadge risk={student.marks >= 75 ? 'On track' : student.marks >= 60 ? 'Needs support' : 'Follow up'} /></td></tr>)}</tbody></table></div>
    </section>
  </>
}

function Risk({ students }) {
  const [notice, setNotice] = useState(false)
  const counts = ['Low', 'Medium', 'High'].map(risk => [risk, students.filter(student => student.risk === risk).length])
  return <>
    <PageTitle title="Dropout risk overview" sub="Illustrative student risk estimates based on sample academic indicators." action={<button className="outline-btn" onClick={() => setNotice(true)}><Activity size={16} /> Refresh demo view</button>} />
    <div className="demo-banner"><span><ShieldCheck size={16} /> Demo predictions only</span> Risk labels are sample UI data, not generated by a trained or validated AI model.</div>
    <section className="risk-summary">{counts.map(([level, count]) => <article key={level}><span className={`risk-dot ${level.toLowerCase()}`} /><div><p>{level} risk</p><b>{String(count).padStart(2, '0')}</b></div><small>{students.length ? `${Math.round(count / students.length * 100)}% of sample` : '0%'}</small></article>)}</section>
    <section className="panel"><PanelHeading title="Student risk analysis" sub="Sample estimates using attendance and marks in the demo data" action={<span className="sample-tag">Illustrative data</span>} /><StudentTable students={students} /></section>
    {notice && <div className="toast"><Check size={16} /> Demo view refreshed — no prediction model was run.<button onClick={() => setNotice(false)} aria-label="Dismiss"><X size={15} /></button></div>}
  </>
}

function Counseling({ sessions, setSessions }) {
  const [filter, setFilter] = useState('All cases')
  const visible = filter === 'All cases' ? sessions : sessions.filter(session => session.status === filter)
  function advanceStatus(id) {
    setSessions(sessions.map(session => session.id === id ? { ...session, status: session.status === 'Pending' ? 'Scheduled' : session.status === 'Scheduled' ? 'In progress' : 'Completed' } : session))
  }
  return <>
    <PageTitle title="Counseling support" sub="Coordinate check-ins, interventions, and follow-up for students." action={<button className="primary-btn" onClick={() => setSessions([...sessions, { name: 'New student referral', id: `REF-${String(sessions.length + 1).padStart(3, '0')}`, reason: 'Faculty referral', counselor: 'Unassigned', status: 'Pending', follow: 'To be scheduled', recommendation: 'Review the referral and plan an initial check-in.' }])}>+ Add referral</button>} />
    <section className="stats-grid three-stats"><StatCard icon={MessageCircle} label="Active cases" value={String(sessions.length).padStart(2, '0')} change="Across all counselors" tone="blue" /><StatCard icon={CalendarDays} label="Scheduled this week" value="08" change="Next 7 days" tone="purple" /><StatCard icon={Check} label="Follow-ups complete" value="24" change="This semester" tone="green" /></section>
    <section className="panel"><PanelHeading title="Student support cases" sub="Sample counseling records" action={<label className="select-wrap"><SlidersHorizontal size={15} /><select value={filter} onChange={event => setFilter(event.target.value)} aria-label="Filter counseling cases"><option>All cases</option><option>Pending</option><option>Scheduled</option><option>In progress</option><option>Completed</option></select><ChevronDown size={14} /></label>} />
      <div className="counseling-list">{visible.map((session, index) => <article key={session.id}><div className="student-avatar" style={{ background: ['#d88734', '#d15d5d', '#dc5790', '#5170cc'][index % 4] }}>{session.name.split(' ').map(part => part[0]).join('').slice(0, 2)}</div><div className="counsel-main"><b>{session.name}</b><small>{session.id} · {session.reason}</small><p><b>Next step</b>{session.recommendation}</p></div><div className="counsel-meta"><span><b>Assigned counselor</b>{session.counselor}</span><span><b>Follow-up</b>{session.follow}</span><button className={`status ${session.status.toLowerCase().replace(' ', '-')}`} onClick={() => advanceStatus(session.id)} title="Click to advance case status">{session.status} <ChevronDown size={13} /></button></div></article>)}
        {!visible.length && <div className="empty-state">No cases in this status.</div>}</div>
    </section>
  </>
}

function Reports({ students }) {
  const attendance = Math.round(students.reduce((sum, student) => sum + student.attendance, 0) / Math.max(students.length, 1))
  const departments = [['CSE', 84], ['IT', 78], ['BBA', 72], ['BCA', 80], ['Science', 76], ['Commerce', 69]]
  return <>
    <PageTitle title="Reports & analytics" sub="Explore sample academic and attendance trends across the institution." action={<ExportButton students={students} />} />
    <div className="demo-banner"><span><BarChart3 size={16} /> Illustrative analytics</span> Visuals in this prototype use sample data and should not be used for institutional decisions.</div>
    <section className="stats-grid three-stats"><StatCard icon={ClipboardCheck} label="Average attendance" value={`${attendance}%`} change="Sample cohort" tone="blue" /><StatCard icon={TrendingUp} label="Average marks" value={`${Math.round(students.reduce((sum, student) => sum + student.marks, 0) / Math.max(students.length, 1))}%`} change="Current assessment" tone="green" /><StatCard icon={Users} label="Students in sample" value={String(students.length).padStart(2, '0')} change="Demo records" tone="purple" /></section>
    <section className="dashboard-grid report-grid"><article className="panel"><PanelHeading title="Attendance trend" sub="Illustrative weekly average attendance" action={<span className="chart-period">Last 7 weeks</span>} /><div className="line-chart"><div className="line-y-labels"><span>100%</span><span>75%</span><span>50%</span><span>25%</span></div><svg viewBox="0 0 600 220" preserveAspectRatio="none" role="img" aria-label="Illustrative attendance trend rising over seven weeks"><defs><linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b82f6" stopOpacity=".2" /><stop offset="1" stopColor="#3b82f6" stopOpacity="0" /></linearGradient></defs><path d="M0 180 C80 150 100 80 180 110 S300 155 360 90 S480 70 600 35 L600 220 L0 220Z" fill="url(#chartFill)" /><path d="M0 180 C80 150 100 80 180 110 S300 155 360 90 S480 70 600 35" fill="none" stroke="#3b82f6" strokeWidth="4" /></svg><div className="line-labels">{['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7'].map(day => <span key={day}>{day}</span>)}</div></div></article>
      <article className="panel"><PanelHeading title="Department performance" sub="Average marks by department" /><div className="department-bars">{departments.map(([name, value]) => <div key={name}><span>{name}</span><div><i style={{ width: `${value}%` }} /></div><b>{value}%</b></div>)}</div></article>
    </section>
  </>
}

function ExportButton({ students }) {
  function exportCsv() {
    const rows = [['Student ID', 'Name', 'Email', 'Course', 'Year', 'Attendance', 'Marks', 'Demo risk level'], ...students.map(student => [student.id, student.name, student.email, student.course, student.year, student.attendance, student.marks, student.risk])]
    const csv = rows.map(row => row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\n')
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    link.download = 'edusight-sample-students.csv'
    link.click()
    URL.revokeObjectURL(link.href)
  }
  return <button className="outline-btn small-btn" onClick={exportCsv}><Download size={15} /> Export CSV</button>
}

export default function ProjectApp() {
  const [students, setStudents] = useState(initialStudents)
  const [sessions, setSessions] = useState(initialSessions)
  return <BrowserRouter basename="/twiggy_genie"><Routes><Route path="/" element={<Login />} /><Route path="/*" element={<Shell students={students} setStudents={setStudents} sessions={sessions} setSessions={setSessions} />} /></Routes></BrowserRouter>
}
