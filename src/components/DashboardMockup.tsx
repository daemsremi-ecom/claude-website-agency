import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Copy,
  Grid,
  Layers,
  ListTodo,
  Monitor,
  PanelLeft,
  Plus,
  RotateCw,
  Share,
  Sparkles,
} from 'lucide-react'
import Logo from './Logo'

const recentArticles = [
  'How to choose a home caregiver',
  'Signs your parent needs support',
  'Fall prevention checklist',
  'Comparing in-home care costs',
  'When is assisted living the answer?',
]

const stats = [
  { label: 'RELEASED', value: '62', sub: 'Posts indexed' },
  { label: 'BREADTH', value: '12', sub: 'Subject groups' },
  { label: 'REMAINING', value: '412', sub: 'Ready to draft' },
  { label: 'MAX REACH', value: '3,156,200', sub: 'Searches a month' },
]

const subjects = [
  { name: 'Elder Care', articles: 24, reach: '1,204,000' },
  { name: 'Mobility', articles: 18, reach: '862,400' },
  { name: 'Home Safety', articles: 20, reach: '1,089,800' },
]

const inboxRows = [
  { question: 'What does in-home elderly care cost per month?', volume: '74,000', difficulty: 'Low', status: 'Drafting' },
  { question: 'How do I keep my elderly parent from falling?', volume: '38,500', difficulty: 'Low', status: 'Drafting' },
  { question: 'Best walkers for seniors with arthritis', volume: '27,100', difficulty: 'Med', status: 'Queued' },
  { question: 'How to childproof a home for dementia patients', volume: '18,900', difficulty: 'Low', status: 'Queued' },
  { question: 'Is respite care covered by insurance?', volume: '12,400', difficulty: 'Med', status: 'Queued' },
]

function DashboardMockup() {
  return (
    <div className="rounded-t-2xl overflow-hidden bg-[#1a1a1c] shadow-[0_-20px_80px_rgba(0,0,0,0.35)] ring-1 ring-white/10 text-left">
      {/* Title bar */}
      <div className="flex items-center gap-3 bg-[#242427] border-b border-white/5 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex items-center gap-2.5">
          <PanelLeft className="w-3.5 h-3.5 text-white/40" />
          <ChevronLeft className="w-3.5 h-3.5 text-white/40" />
          <ChevronRight className="w-3.5 h-3.5 text-white/25" />
        </div>
        <div className="flex-1 flex justify-center">
          <div className="flex items-center gap-1.5 bg-[#1a1a1c] rounded-md px-6 py-1 text-[10px] text-white/60">
            <Monitor className="w-3 h-3" />
            questly.ai
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <RotateCw className="w-3.5 h-3.5 text-white/40" />
          <Share className="w-3.5 h-3.5 text-white/40" />
          <Plus className="w-3.5 h-3.5 text-white/40" />
          <Copy className="w-3.5 h-3.5 text-white/40" />
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-[22%] shrink-0 border-r border-white/5 bg-[#1e1e21] px-3 py-3.5">
          <div className="flex items-center justify-between px-1">
            <Logo className="w-4 h-4 text-white/70" />
            <Grid className="w-3.5 h-3.5 text-white/30" />
          </div>

          <div className="mt-4 flex items-center gap-2 px-1">
            <span className="flex items-center justify-center w-4 h-4 rounded bg-[#e8553f] text-[8px] font-medium text-white">
              C
            </span>
            <span className="text-[10px] text-white/80">CareNest</span>
          </div>

          <nav className="mt-3 space-y-0.5">
            <div className="flex items-center gap-2 rounded-md bg-white/[0.06] px-2 py-1.5 text-[10px] text-white/80">
              <Compass className="w-3 h-3" />
              Uncover
            </div>
            <div className="flex items-center gap-2 rounded-md px-2 py-1.5 text-[10px] text-white/60">
              <Layers className="w-3 h-3" />
              Subjects
            </div>
            <div className="flex items-center gap-2 rounded-md px-2 py-1.5 text-[10px] text-white/60">
              <ListTodo className="w-3 h-3" />
              Inbox
            </div>
          </nav>

          <div className="mt-5 px-1">
            <p className="text-[8px] tracking-wider text-white/30">RECENT ARTICLES</p>
            <ul className="mt-2 space-y-2">
              {recentArticles.map((article) => (
                <li key={article} className="flex items-start gap-1.5">
                  <span className="mt-0.5 text-[7px] leading-none text-[#28c840]/70">●</span>
                  <div>
                    <p className="text-[9px] leading-tight text-white/55 line-clamp-1">{article}</p>
                    <p className="text-[7px] text-white/25">Ready to Release</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 px-5 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#e8553f] text-sm font-medium text-white">
                C
              </span>
              <div>
                <p className="text-sm font-medium text-white">CareNest</p>
                <p className="text-[10px] text-white/45">In-home senior care · carenest.com</p>
              </div>
            </div>
            <button
              type="button"
              className="flex items-center gap-1.5 rounded-lg bg-white/[0.08] ring-1 ring-white/10 px-3 py-1.5 text-[10px] text-white/80"
            >
              <Sparkles className="w-3 h-3" />
              Generate
            </button>
          </div>

          {/* Stats grid */}
          <div className="mt-4 grid grid-cols-4 divide-x divide-white/5 rounded-xl bg-white/[0.03] ring-1 ring-white/5">
            {stats.map((stat) => (
              <div key={stat.label} className="px-4 py-3">
                <p className="text-[8px] tracking-wider text-white/35">{stat.label}</p>
                <p className="mt-1 text-xl font-medium text-white">{stat.value}</p>
                <p className="text-[9px] text-white/40">{stat.sub}</p>
              </div>
            ))}
          </div>

          {/* Subject cards */}
          <div className="mt-3 grid grid-cols-3 gap-3">
            {subjects.map((subject) => (
              <div key={subject.name} className="rounded-lg bg-white/[0.03] ring-1 ring-white/5 px-3.5 py-3">
                <p className="text-[11px] font-medium text-white/85">{subject.name}</p>
                <p className="mt-1 text-[9px] text-white/40">{subject.articles} articles ready</p>
                <p className="text-[9px] text-white/40">{subject.reach} searches/mo</p>
              </div>
            ))}
          </div>

          {/* Drafting inbox */}
          <div className="mt-3 rounded-lg bg-white/[0.03] ring-1 ring-white/5 px-3.5 py-3">
            <p className="text-[8px] tracking-wider text-white/35">DRAFTING INBOX</p>
            <table className="mt-2 w-full">
              <tbody>
                {inboxRows.map((row) => (
                  <tr key={row.question} className="border-t border-white/5 first:border-t-0">
                    <td className="py-1.5 pr-3 text-[9px] text-white/65">{row.question}</td>
                    <td className="py-1.5 pr-3 text-[9px] text-white/40 whitespace-nowrap">{row.volume}/mo</td>
                    <td className="py-1.5 pr-3 text-[9px] text-white/40">{row.difficulty}</td>
                    <td
                      className={`py-1.5 text-[9px] whitespace-nowrap ${
                        row.status === 'Drafting' ? 'text-[#febc2e]/80' : 'text-white/40'
                      }`}
                    >
                      {row.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  )
}

export default DashboardMockup
