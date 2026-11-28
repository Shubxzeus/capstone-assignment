
import { useState } from 'react'
import {
  LayoutDashboard, FolderKanban, Rocket, Activity,
  AlertTriangle, Users, Settings, Search, Bell,
  Plus, ArrowUpRight, CheckCircle2, MoreHorizontal,
  Zap, Menu, X, Server, Clock
} from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts'

const chartData = [
  { day: 'Mon', deployments: 12, failures: 2 },
  { day: 'Tue', deployments: 19, failures: 1 },
  { day: 'Wed', deployments: 15, failures: 3 },
  { day: 'Thu', deployments: 25, failures: 1 },
  { day: 'Fri', deployments: 21, failures: 2 },
  { day: 'Sat', deployments: 30, failures: 1 },
  { day: 'Sun', deployments: 28, failures: 0 },
]

const projects = [
  { name: 'Payment Gateway', code: 'PAY-001', status: 'Healthy', progress: 82 },
  { name: 'Customer Portal', code: 'WEB-002', status: 'Healthy', progress: 64 },
  { name: 'Inventory Service', code: 'INV-003', status: 'Warning', progress: 45 },
]

const initialIncidents = [
  { id: 'INC-204', title: 'High API response time', service: 'Payment API', severity: 'Critical', time: '12 min ago', status: 'Investigating' },
  { id: 'INC-203', title: 'Memory usage above threshold', service: 'Inventory Service', severity: 'Medium', time: '38 min ago', status: 'Monitoring' },
  { id: 'INC-202', title: 'SSL certificate renewal', service: 'Customer Portal', severity: 'Low', time: '2 hours ago', status: 'Resolved' },
]

const initialDeployments = [
  { name: 'Payment Gateway', version: 'v2.4.1', environment: 'Production', time: '10 min ago', status: 'Success' },
  { name: 'Customer Portal', version: 'v1.8.0', environment: 'Staging', time: '42 min ago', status: 'Success' },
  { name: 'Inventory Service', version: 'v3.1.2', environment: 'Production', time: '1 hour ago', status: 'Failed' },
  { name: 'Authentication API', version: 'v1.5.0', environment: 'Production', time: '3 hours ago', status: 'Success' },
]

const navItems = [
  { name: 'Overview', icon: LayoutDashboard },
  { name: 'Projects', icon: FolderKanban },
  { name: 'Deployments', icon: Rocket },
  { name: 'Monitoring', icon: Activity },
  { name: 'Incidents', icon: AlertTriangle },
  { name: 'Team', icon: Users },
]

function App() {
  const [active, setActive] = useState('Overview')
  const [incidents, setIncidents] = useState(initialIncidents)
  const [deployments] = useState(initialDeployments)
  const [showNewIncident, setShowNewIncident] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [search, setSearch] = useState('')

  const filteredIncidents = incidents.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase()) ||
    item.service.toLowerCase().includes(search.toLowerCase())
  )

  const goTo = (page) => {
    setActive(page)
    setMobileMenu(false)
    setShowNotifications(false)
  }

  const addIncident = (e) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const title = form.get('title')
    const service = form.get('service')
    const severity = form.get('severity')

    setIncidents([
      {
        id: `INC-${Date.now().toString().slice(-5)}`,
        title,
        service,
        severity,
        time: 'Just now',
        status: 'Investigating',
      },
      ...incidents,
    ])
    setShowNewIncident(false)
    e.currentTarget.reset()
    goTo('Incidents')
  }

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex h-20 items-center gap-3 border-b border-white/5 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 shadow-lg shadow-violet-600/30">
          <Zap size={23} />
        </div>
        <div>
          <h1 className="text-xl font-bold">OpsPilot</h1>
          <p className="text-[10px] font-semibold uppercase tracking-[2px] text-slate-500">DevOps Command Center</p>
        </div>
      </div>

      <div className="px-4 pt-7">
        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[2px] text-slate-600">Workspace</p>
        <div className="mb-7 flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-600 font-bold">A</div>
          <div>
            <p className="text-sm font-semibold">Acme Corporation</p>
            <p className="text-xs text-slate-500">Enterprise Plan</p>
          </div>
        </div>

        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[2px] text-slate-600">Main Menu</p>
        <div className="space-y-1">
          {navItems.map(item => {
            const Icon = item.icon
            return (
              <button
                key={item.name}
                onClick={() => goTo(item.name)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                  active === item.name
                    ? 'bg-violet-600/15 font-semibold text-violet-300'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon size={18} />
                {item.name}
                {item.name === 'Incidents' && (
                  <span className="ml-auto rounded-md bg-amber-500/15 px-2 py-0.5 text-xs text-amber-400">
                    {incidents.filter(i => i.status !== 'Resolved').length}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-auto border-t border-white/5 p-4">
        <button
          onClick={() => goTo('Settings')}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm ${
            active === 'Settings' ? 'bg-violet-600/15 text-violet-300' : 'text-slate-400 hover:bg-white/5'
          }`}
        >
          <Settings size={18} /> Settings
        </button>
        <div className="mt-3 flex items-center gap-3 rounded-xl bg-white/[0.03] p-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-600 text-sm font-bold">JD</div>
          <div>
            <p className="text-sm font-semibold">John Doe</p>
            <p className="text-xs text-slate-500">Administrator</p>
          </div>
        </div>
      </div>
    </div>
  )

  const pageTitle = active === 'Overview' ? 'Dashboard Overview' : active

  return (
    <div className="min-h-screen bg-[#080b14] text-slate-100">
      {mobileMenu && (
        <div className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={() => setMobileMenu(false)} />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 w-64 border-r border-white/5 bg-[#0d1220] transition-transform lg:translate-x-0 ${
        mobileMenu ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <button onClick={() => setMobileMenu(false)} className="absolute right-4 top-6 lg:hidden">
          <X />
        </button>
        {sidebar}
      </aside>

      <main className="min-h-screen lg:ml-64">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-white/5 bg-[#080b14]/90 px-5 backdrop-blur-xl md:px-9">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileMenu(true)} className="lg:hidden"><Menu /></button>
            <div>
              <p className="text-xs text-slate-500">Workspace / {active}</p>
              <h2 className="text-lg font-bold">{pageTitle}</h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 sm:flex">
              <Search size={16} className="text-slate-500" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search incidents..."
                className="w-36 bg-transparent text-xs outline-none placeholder:text-slate-600"
              />
            </div>

            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative rounded-xl border border-white/10 p-2.5 text-slate-400 hover:bg-white/5"
            >
              <Bell size={18} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-violet-500" />
            </button>

            <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-violet-600 text-xs font-bold sm:flex">JD</div>
          </div>

          {showNotifications && (
            <div className="absolute right-5 top-16 z-50 w-72 rounded-xl border border-white/10 bg-[#121a2a] p-4 shadow-2xl">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-semibold">Notifications</h3>
                <button onClick={() => setShowNotifications(false)}><X size={17} /></button>
              </div>
              <p className="border-b border-white/5 py-3 text-xs text-slate-400">Inventory Service deployment failed.</p>
              <p className="border-b border-white/5 py-3 text-xs text-slate-400">High API response time detected.</p>
              <p className="py-3 text-xs text-slate-400">All other services are operational.</p>
            </div>
          )}
        </header>

        <div className="mx-auto max-w-[1500px] space-y-7 p-5 md:p-9">

          {active === 'Overview' && (
            <>
              <section className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" /> All systems operational
                  </div>
                  <h1 className="text-2xl font-bold md:text-3xl">Good morning, John 👋</h1>
                  <p className="mt-2 text-sm text-slate-500">Here's what's happening across your infrastructure today.</p>
                </div>
                <button onClick={() => setShowNewIncident(true)} className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold hover:bg-violet-500">
                  <Plus size={17} /> Create Incident
                </button>
              </section>

              <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  { label: 'Total Projects', value: '24', icon: FolderKanban, color: 'text-violet-400' },
                  { label: 'Deployments', value: '148', icon: Rocket, color: 'text-cyan-400' },
                  { label: 'Active Incidents', value: incidents.filter(i => i.status !== 'Resolved').length, icon: AlertTriangle, color: 'text-amber-400' },
                  { label: 'Service Uptime', value: '99.98%', icon: Activity, color: 'text-emerald-400' },
                ].map(stat => {
                  const Icon = stat.icon
                  return (
                    <div key={stat.label} className="rounded-2xl border border-white/[0.07] bg-[#101726] p-5">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-400">{stat.label}</span>
                        <Icon size={20} className={stat.color} />
                      </div>
                      <p className="mt-5 text-3xl font-bold">{stat.value}</p>
                      <p className="mt-2 text-xs text-emerald-400">Live dashboard demo</p>
                    </div>
                  )
                })}
              </section>

              <section className="grid gap-5 xl:grid-cols-3">
                <div className="rounded-2xl border border-white/[0.07] bg-[#101726] p-5 xl:col-span-2">
                  <h3 className="font-semibold">Deployment Activity</h3>
                  <p className="mt-1 text-xs text-slate-500">Deployment frequency over the last 7 days</p>
                  <div className="mt-5 h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData}>
                        <defs>
                          <linearGradient id="deployFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid stroke="#ffffff0b" vertical={false} />
                        <XAxis dataKey="day" stroke="#64748b" tickLine={false} axisLine={false} fontSize={12} />
                        <YAxis stroke="#64748b" tickLine={false} axisLine={false} fontSize={12} />
                        <Tooltip contentStyle={{ background: '#151d2e', border: '1px solid #ffffff15', borderRadius: 12, color: '#fff' }} />
                        <Area type="monotone" dataKey="deployments" stroke="#8b5cf6" strokeWidth={3} fill="url(#deployFill)" />
                        <Area type="monotone" dataKey="failures" stroke="#f59e0b" strokeWidth={2} fill="transparent" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/[0.07] bg-[#101726] p-5">
                  <h3 className="font-semibold">Infrastructure Health</h3>
                  {[
                    { name: 'API Gateway', value: '99.99%' },
                    { name: 'Database Cluster', value: '98.4%' },
                    { name: 'Worker Nodes', value: '94.2%' },
                    { name: 'Cache Service', value: '99.8%' },
                  ].map(item => (
                    <div key={item.name} className="mt-6">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-400">{item.name}</span>
                        <span className="text-emerald-400">{item.value}</span>
                      </div>
                      <div className="mt-2 h-1.5 rounded-full bg-white/5">
                        <div className="h-full rounded-full bg-violet-500" style={{ width: item.value }} />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="grid gap-5 xl:grid-cols-2">
                <div className="rounded-2xl border border-white/[0.07] bg-[#101726] p-5">
                  <div className="mb-5 flex items-center justify-between">
                    <h3 className="font-semibold">Active Projects</h3>
                    <button onClick={() => goTo('Projects')} className="text-xs text-violet-400">View all →</button>
                  </div>
                  {projects.map(project => (
                    <div key={project.code} className="mb-5 last:mb-0">
                      <div className="flex justify-between">
                        <div>
                          <p className="text-sm font-semibold">{project.name}</p>
                          <p className="text-xs text-slate-500">{project.code}</p>
                        </div>
                        <span className="text-xs text-slate-400">{project.progress}%</span>
                      </div>
                      <div className="mt-2 h-1.5 rounded-full bg-white/5">
                        <div className="h-full rounded-full bg-violet-500" style={{ width: `${project.progress}%` }} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-white/[0.07] bg-[#101726] p-5">
                  <div className="mb-5 flex items-center justify-between">
                    <h3 className="font-semibold">Recent Deployments</h3>
                    <button onClick={() => goTo('Deployments')} className="text-xs text-violet-400">View all →</button>
                  </div>
                  {deployments.slice(0, 4).map((item, index) => (
                    <div key={index} className="mb-4 flex items-center gap-3">
                      <CheckCircle2 size={18} className={item.status === 'Success' ? 'text-emerald-400' : 'text-red-400'} />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold">{item.name}</p>
                        <p className="text-xs text-slate-500">{item.version} · {item.environment}</p>
                      </div>
                      <span className="text-xs text-slate-400">{item.status}</span>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {active === 'Projects' && (
            <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {projects.map(project => (
                <div key={project.code} className="rounded-2xl border border-white/[0.07] bg-[#101726] p-6">
                  <FolderKanban size={25} className="text-violet-400" />
                  <h3 className="mt-5 font-semibold">{project.name}</h3>
                  <p className="mt-1 text-xs text-slate-500">{project.code}</p>
                  <p className={`mt-4 text-xs ${project.status === 'Healthy' ? 'text-emerald-400' : 'text-amber-400'}`}>{project.status}</p>
                  <div className="mt-4 h-2 rounded-full bg-white/5">
                    <div className="h-full rounded-full bg-violet-500" style={{ width: `${project.progress}%` }} />
                  </div>
                  <p className="mt-2 text-xs text-slate-500">{project.progress}% complete</p>
                </div>
              ))}
            </section>
          )}

          {active === 'Deployments' && (
            <section className="rounded-2xl border border-white/[0.07] bg-[#101726] p-5">
              <h3 className="mb-5 font-semibold">Deployment History</h3>
              {deployments.map((item, index) => (
                <div key={index} className="mb-5 flex flex-wrap items-center gap-3 border-b border-white/5 pb-4">
                  <Rocket size={20} className="text-violet-400" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.version} · {item.environment} · {item.time}</p>
                  </div>
                  <span className={`text-xs font-semibold ${item.status === 'Success' ? 'text-emerald-400' : 'text-red-400'}`}>{item.status}</span>
                </div>
              ))}
              <p className="text-xs text-slate-600">Sample deployment records. Live deployment integration will be added later.</p>
            </section>
          )}

          {active === 'Monitoring' && (
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { name: 'API Gateway', value: '99.99%' },
                { name: 'Database Cluster', value: '98.4%' },
                { name: 'Worker Nodes', value: '94.2%' },
                { name: 'Cache Service', value: '99.8%' },
              ].map(service => (
                <div key={service.name} className="rounded-2xl border border-white/[0.07] bg-[#101726] p-5">
                  <Activity className="text-emerald-400" />
                  <h3 className="mt-5 font-semibold">{service.name}</h3>
                  <p className="mt-2 text-2xl font-bold text-emerald-400">{service.value}</p>
                  <p className="mt-2 text-xs text-slate-500">Sample health metric</p>
                </div>
              ))}
            </section>
          )}

          {active === 'Incidents' && (
            <section className="rounded-2xl border border-white/[0.07] bg-[#101726] p-5">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-semibold">Incident Management</h3>
                <button onClick={() => setShowNewIncident(true)} className="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold hover:bg-violet-500">
                  <Plus size={15} /> New Incident
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/5 text-xs text-slate-500">
                      <th className="pb-3">Incident</th><th className="pb-3">Service</th><th className="pb-3">Severity</th><th className="pb-3">Status</th><th className="pb-3">Created</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredIncidents.map(item => (
                      <tr key={item.id} className="border-b border-white/5">
                        <td className="py-4"><p className="font-semibold">{item.title}</p><p className="text-xs text-slate-600">{item.id}</p></td>
                        <td className="py-4 text-xs text-slate-400">{item.service}</td>
                        <td className="py-4 text-xs text-slate-400">{item.severity}</td>
                        <td className="py-4 text-xs text-slate-400">{item.status}</td>
                        <td className="py-4 text-xs text-slate-500">{item.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredIncidents.length === 0 && <p className="py-6 text-center text-sm text-slate-500">No matching incidents found.</p>}
              </div>
            </section>
          )}

          {active === 'Team' && (
            <section className="rounded-2xl border border-white/[0.07] bg-[#101726] p-6">
              <Users size={25} className="text-violet-400" />
              <h3 className="mt-4 font-semibold">John Doe</h3>
              <p className="mt-1 text-sm text-slate-500">Workspace Administrator</p>
              <p className="mt-4 text-xs text-slate-500">Team management demo page.</p>
            </section>
          )}

          {active === 'Settings' && (
            <section className="rounded-2xl border border-white/[0.07] bg-[#101726] p-6">
              <h3 className="font-semibold">Workspace Settings</h3>
              <p className="mt-3 text-sm text-slate-400">Workspace: Acme Corporation</p>
              <p className="mt-2 text-sm text-slate-400">Plan: Enterprise Plan (demo)</p>
              <p className="mt-5 text-xs text-slate-500">More settings will be connected when we build the backend.</p>
            </section>
          )}

          <footer className="flex flex-col justify-between gap-2 border-t border-white/5 pt-5 text-[11px] text-slate-600 sm:flex-row">
            <p>© 2026 OpsPilot. DevOps Command Center.</p>
            <p className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Frontend prototype</p>
          </footer>
        </div>
      </main>

      {showNewIncident && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <form onSubmit={addIncident} className="w-full max-w-md space-y-4 rounded-2xl border border-white/10 bg-[#121a2a] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Create Incident</h3>
              <button type="button" onClick={() => setShowNewIncident(false)}><X size={20} /></button>
            </div>
            <label className="block text-xs text-slate-400">
              Incident title
              <input required name="title" placeholder="Describe the issue" className="mt-2 w-full rounded-lg border border-white/10 bg-[#080b14] p-3 text-sm text-white outline-none focus:border-violet-500" />
            </label>
            <label className="block text-xs text-slate-400">
              Affected service
              <input required name="service" placeholder="e.g. Payment API" className="mt-2 w-full rounded-lg border border-white/10 bg-[#080b14] p-3 text-sm text-white outline-none focus:border-violet-500" />
            </label>
            <label className="block text-xs text-slate-400">
              Severity
              <select name="severity" className="mt-2 w-full rounded-lg border border-white/10 bg-[#080b14] p-3 text-sm text-white outline-none">
                <option>Low</option><option>Medium</option><option>Critical</option>
              </select>
            </label>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setShowNewIncident(false)} className="rounded-lg border border-white/10 px-4 py-2 text-sm">Cancel</button>
              <button type="submit" className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold hover:bg-violet-500">Create Incident</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default App
