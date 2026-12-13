import { useState } from 'react'
import { Activity, ArrowDownRight, ArrowUpRight, Bell, ChevronDown, CircleHelp, LayoutDashboard, Menu, Search, Settings, UserRound } from 'lucide-react'
import { dashboard } from './dashboardData'

export default function App() {
  const [active, setActive] = useState('Overview')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [query, setQuery] = useState('')
  const filtered = dashboard.items.filter((item) => item.join(' ').toLowerCase().includes(query.toLowerCase()))

  return <div className="shell">
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
      <div className="brand"><div className="brand-mark">{dashboard.name.slice(0,1)}</div><div><strong>BIZTAB</strong><small>WORKSPACE</small></div></div>
      <div className="workspace-label">APPLICATION</div>
      <div className="app-switch"><div className="app-icon"><LayoutDashboard size={17}/></div><div><strong>{dashboard.name}</strong><small>{dashboard.subtitle}</small></div><ChevronDown size={16}/></div>
      <div className="workspace-label nav-label">WORKSPACE</div>
      <nav>{dashboard.nav.map((item, i) => <button key={item} className={`nav-item ${active === item ? 'selected' : ''}`} onClick={() => {setActive(item); setMobileOpen(false)}}><span className="nav-dot">{i === 0 ? <LayoutDashboard size={17}/> : <span className="tiny-dot"/>}</span>{item}</button>)}</nav>
      <div className="sidebar-bottom"><button className="nav-item"><Settings size={17}/>Settings</button><button className="nav-item"><CircleHelp size={17}/>Help & support</button><div className="profile"><div className="avatar">SB</div><div><strong>Suchith Bhargava</strong><small>Administrator</small></div><ChevronDown size={15}/></div></div>
    </aside>
    <main className="main">
      <header className="topbar"><button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)}><Menu/></button><div className="crumb">Applications <span>/</span> <strong>{dashboard.name}</strong></div><div className="top-actions"><div className="searchbox"><Search size={16}/><input placeholder="Search dashboard..." value={query} onChange={e => setQuery(e.target.value)}/></div><button className="icon-btn" aria-label="Notifications"><Bell size={18}/><i/></button><div className="top-user"><div className="avatar small">SB</div><span>Suchith</span><ChevronDown size={14}/></div></div></header>
      <section className="content">
        <div className="welcome"><div><div className="eyebrow">SUNDAY, 13 DECEMBER 2026</div><h1>{active === 'Overview' ? `${dashboard.name} overview` : active}</h1><p>{dashboard.description}</p></div><button className="primary-btn" onClick={() => alert('Demo action: connect this button to your application workflow.')}>＋ Create new</button></div>
        <div className="stat-grid">{dashboard.stats.map((stat, i) => <article className="stat-card" key={stat[0]}><div className="stat-head"><span>{stat[0]}</span><span className="stat-icon">{i === 0 ? <Activity size={18}/> : <LayoutDashboard size={18}/>}</span></div><strong className="stat-value">{stat[1]}</strong><div className="stat-foot"><ArrowUpRight size={14}/><span>{stat[2]}</span></div></article>)}</div>
        <div className="section-grid">
          <section className="panel table-panel"><div className="panel-head"><div><h2>{dashboard.items_title}</h2><p>Latest records from your workspace</p></div><button className="text-btn">View all <span>→</span></button></div>
            <div className="table-wrap"><table><thead><tr><th>{dashboard.name === 'Billing' ? 'INVOICE' : dashboard.name === 'HR' ? 'DEPARTMENT' : 'PROJECT'}</th><th>STATUS</th><th>{dashboard.name === 'Billing' ? 'AMOUNT' : dashboard.name === 'HR' ? 'TEAM SIZE' : 'PROGRESS'}</th><th>{dashboard.name === 'Billing' ? 'CUSTOMER' : dashboard.name === 'HR' ? 'MANAGER' : 'OWNER'}</th></tr></thead><tbody>{filtered.map((item, i) => <tr key={item[0]}><td className="primary-cell">{item[0]}</td><td><span className={`status status-${item[1].toLowerCase().replaceAll(' ', '-')}`}>{item[1]}</span></td><td>{item[2]}</td><td>{item[3]}</td></tr>)}</tbody></table>{filtered.length === 0 && <div className="empty">No matching records found.</div>}</div>
          </section>
          <section className="panel activity-panel"><div className="panel-head"><div><h2>Recent activity</h2><p>What's happening across your workspace</p></div><button className="more-btn">•••</button></div><div className="activity-list">{dashboard.activity.map((item, i) => <div className="activity-row" key={item}><div className={`activity-icon a${i}`}><Activity size={16}/></div><div><p>{item}</p><small>{['10 minutes ago','35 minutes ago','2 hours ago'][i]}</small></div></div>)}</div><div className="activity-footer">All activity <span>→</span></div></section>
        </div>
        <div className="demo-note"><span className="note-dot"/> Demo environment <span>·</span> Sample data only. No live business records are connected.</div>
      </section>
    </main>
  </div>
}
