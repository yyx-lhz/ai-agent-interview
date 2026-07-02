import { useState, useMemo } from 'react'
import type { Category } from '../types'
import { CATEGORIES } from '../types'
import { questions } from '../data/questions'
import CategoryFilter from '../components/CategoryFilter'
import QuestionCard from '../components/QuestionCard'

export default function KnowledgePage() {
  const [selectedCategories, setSelectedCategories] = useState<Category[]>(CATEGORIES.map(c => c.key))
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedIds, setExpandedIds] = useState<Set<number>>(new Set())

  const filtered = useMemo(() => {
    return questions.filter(q => {
      if (!selectedCategories.includes(q.category)) return false
      if (searchQuery.trim()) {
        const qLower = searchQuery.toLowerCase()
        return (
          q.title.toLowerCase().includes(qLower) ||
          q.answer.toLowerCase().includes(qLower) ||
          q.tags.some(t => t.toLowerCase().includes(qLower))
        )
      }
      return true
    })
  }, [selectedCategories, searchQuery])

  const toggleExpand = (id: number) => {
    setExpandedIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  // 展开全部 / 折叠全部
  const expandAll = () => setExpandedIds(new Set(filtered.map(q => q.id)))
  const collapseAll = () => setExpandedIds(new Set())

  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* Sidebar */}
      <aside className="w-full md:w-64 flex-shrink-0">
        <div className="sticky top-24">
          <CategoryFilter
            selected={selectedCategories}
            onChange={setSelectedCategories}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-white">
            共 {filtered.length} 道题目
          </h2>
          <div className="flex gap-2 text-xs">
            <button onClick={expandAll} className="text-purple-400 hover:text-purple-300">全部展开</button>
            <button onClick={collapseAll} className="text-slate-500 hover:text-slate-400">全部折叠</button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16 text-slate-500">
            <div className="text-4xl mb-3">🔍</div>
            <p>没有找到匹配的题目，试试换个搜索词</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(q => (
              <QuestionCard
                key={q.id}
                question={q}
                showAnswer={expandedIds.has(q.id)}
                onToggle={() => toggleExpand(q.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
