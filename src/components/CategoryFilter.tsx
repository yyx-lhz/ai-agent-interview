import type { Category } from '../types'
import { CATEGORIES } from '../types'

interface Props {
  selected: Category[]
  onChange: (categories: Category[]) => void
  searchQuery: string
  onSearchChange: (query: string) => void
}

export default function CategoryFilter({ selected, onChange, searchQuery, onSearchChange }: Props) {
  const toggle = (key: Category) => {
    if (selected.includes(key)) {
      onChange(selected.filter(s => s !== key))
    } else {
      onChange([...selected, key])
    }
  }

  const selectAll = () => onChange(CATEGORIES.map(c => c.key))
  const clearAll = () => onChange([])

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">🔍</span>
        <input
          type="text"
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
          placeholder="搜索题目..."
          className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
        />
      </div>

      {/* Categories */}
      <div className="space-y-1">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">分类筛选</span>
          <div className="flex gap-2 text-xs">
            <button onClick={selectAll} className="text-purple-400 hover:text-purple-300">全选</button>
            <button onClick={clearAll} className="text-slate-500 hover:text-slate-400">清除</button>
          </div>
        </div>
        {CATEGORIES.map(cat => (
          <button
            key={cat.key}
            onClick={() => toggle(cat.key)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
              selected.includes(cat.key)
                ? 'bg-purple-600/20 border border-purple-500/30 text-white'
                : 'text-slate-400 hover:text-white hover:bg-slate-800 border border-transparent'
            }`}
          >
            <span>{cat.icon}</span>
            <span className="flex-1 text-left">{cat.label}</span>
            {selected.includes(cat.key) && (
              <span className="w-2 h-2 rounded-full bg-purple-400" />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
