import { Link, useLocation } from 'react-router-dom'

const NAV_ITEMS = [
  { to: '/', label: '首页', icon: '🏠' },
  { to: '/knowledge', label: '知识库', icon: '📚' },
  { to: '/quiz', label: '刷题', icon: '✍️' },
  { to: '/interview', label: '模拟面试', icon: '🎯' },
]

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold text-white hover:text-purple-400 transition-colors">
            <span className="text-2xl">🤖</span>
            <span className="hidden sm:inline">AI Agent 面试</span>
          </Link>
          <nav className="flex items-center gap-1">
            {NAV_ITEMS.map(item => (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  location.pathname === item.to
                    ? 'bg-purple-600/20 text-purple-400'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <span>{item.icon}</span>
                <span className="hidden sm:inline">{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-6 text-center text-sm text-slate-600">
        基于 小林coding 74道 AI Agent 大厂面试题 · 仅供学习参考
      </footer>
    </div>
  )
}
