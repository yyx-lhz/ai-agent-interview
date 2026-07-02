import { useState, useCallback } from 'react'
import type { Category } from '../types'
import { CATEGORIES } from '../types'
import { questions } from '../data/questions'
import CategoryFilter from '../components/CategoryFilter'
import { saveQuizRecord, addMistake, removeMistake, getMistakes } from '../utils/storage'
import ProgressBar from '../components/ProgressBar'

export default function QuizPage() {
  const [selectedCategories, setSelectedCategories] = useState<Category[]>(CATEGORIES.map(c => c.key))
  const [currentIndex, setCurrentIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [stats, setStats] = useState({ mastered: 0, reviewing: 0 })

  // 洗牌后的题目池
  const [shuffledPool, setShuffledPool] = useState(() => {
    const filtered = questions.filter(q => selectedCategories.includes(q.category))
    const arr = [...filtered]
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[arr[i], arr[j]] = [arr[j], arr[i]]
    }
    return arr
  })

  const currentQuestion = shuffledPool[currentIndex] ?? null

  const handleNext = useCallback(() => {
    setFlipped(false)
    if (currentIndex < shuffledPool.length - 1) {
      setCurrentIndex(prev => prev + 1)
    } else {
      // 重新洗牌
      const filtered = questions.filter(q => selectedCategories.includes(q.category))
      const arr = [...filtered]
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[arr[i], arr[j]] = [arr[j], arr[i]]
      }
      setShuffledPool(arr)
      setCurrentIndex(0)
    }
  }, [currentIndex, shuffledPool.length, selectedCategories])

  const handleMastered = useCallback(() => {
    if (!currentQuestion) return
    saveQuizRecord({ questionId: currentQuestion.id, mastered: true, timestamp: Date.now() })
    removeMistake(currentQuestion.id)
    setStats(prev => ({ ...prev, mastered: prev.mastered + 1 }))
    handleNext()
  }, [currentQuestion, handleNext])

  const handleReview = useCallback(() => {
    if (!currentQuestion) return
    saveQuizRecord({ questionId: currentQuestion.id, mastered: false, timestamp: Date.now() })
    addMistake(currentQuestion.id)
    setStats(prev => ({ ...prev, reviewing: prev.reviewing + 1 }))
    handleNext()
  }, [currentQuestion, handleNext])

  // 重新洗牌（更换分类时）
  const reshuffle = useCallback((cats: Category[]) => {
    setSelectedCategories(cats)
    const filtered = questions.filter(q => cats.includes(q.category))
    const arr = [...filtered]
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[arr[i], arr[j]] = [arr[j], arr[i]]
    }
    setShuffledPool(arr)
    setCurrentIndex(0)
    setFlipped(false)
  }, [])

  const mistakes = getMistakes()

  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* Sidebar */}
      <aside className="w-full md:w-64 flex-shrink-0">
        <div className="sticky top-24 space-y-4">
          <CategoryFilter
            selected={selectedCategories}
            onChange={reshuffle}
            searchQuery=""
            onSearchChange={() => {}}
          />
          {/* Stats */}
          <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 space-y-3">
            <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">刷题进度</div>
            <ProgressBar current={currentIndex + 1} total={shuffledPool.length} />
            <div className="flex justify-between text-xs">
              <span className="text-green-400">本轮已掌握: {stats.mastered}</span>
              <span className="text-orange-400">待复习: {stats.reviewing}</span>
            </div>
            <div className="text-xs text-slate-500">
              错题本: <span className="text-purple-400 font-bold">{mistakes.length}</span> 题待复习
            </div>
          </div>
        </div>
      </aside>

      {/* Card */}
      <div className="flex-1 min-w-0 flex flex-col items-center">
        {currentQuestion ? (
          <>
            {/* Card Container */}
            <div
              className={`w-full max-w-2xl card-flip ${flipped ? 'flipped' : ''}`}
              style={{ minHeight: '400px' }}
            >
              <div className="card-inner relative w-full" style={{ minHeight: '400px' }}>
                {/* Front */}
                <div className="card-front absolute inset-0 bg-slate-900/50 border border-slate-800 rounded-2xl p-8 flex flex-col items-center justify-center text-center">
                  <div className="text-xs text-slate-500 mb-3 uppercase tracking-wider">
                    第 {currentIndex + 1} / {shuffledPool.length} 题
                  </div>
                  <div className="text-4xl mb-6">🤔</div>
                  <h2 className="text-xl font-bold text-white leading-relaxed mb-4">
                    {currentQuestion.title}
                  </h2>
                  <div className="flex items-center gap-2 mb-6">
                    {CATEGORIES.find(c => c.key === currentQuestion.category)?.icon}
                    <span className="text-sm text-slate-400">
                      {CATEGORIES.find(c => c.key === currentQuestion.category)?.label}
                    </span>
                  </div>
                  <button
                    onClick={() => setFlipped(true)}
                    className="px-6 py-3 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-500 transition-colors"
                  >
                    查看答案
                  </button>
                </div>

                {/* Back */}
                <div className="card-back absolute inset-0 bg-slate-900/50 border border-slate-800 rounded-2xl p-8 overflow-y-auto">
                  <div className="text-xs text-slate-500 mb-2">参考答案</div>
                  <div className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap [&_strong]:text-purple-400 [&_code]:text-amber-400 [&_code]:bg-slate-800 [&_code]:px-1 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-xs [&_table]:w-full [&_table]:text-xs [&_th]:text-left [&_th]:p-2 [&_th]:border-b [&_th]:border-slate-700 [&_td]:p-2 [&_td]:border-b [&_td]:border-slate-800">
                    {currentQuestion.answer}
                  </div>
                </div>
              </div>
            </div>

            {/* Actions (after revealed) */}
            {flipped && (
              <div className="flex items-center gap-4 mt-6">
                <button
                  onClick={handleReview}
                  className="px-5 py-3 rounded-xl bg-orange-600/20 border border-orange-500/30 text-orange-400 font-medium hover:bg-orange-600/30 transition-colors"
                >
                  🔄 需要复习
                </button>
                <button
                  onClick={handleMastered}
                  className="px-5 py-3 rounded-xl bg-green-600/20 border border-green-500/30 text-green-400 font-medium hover:bg-green-600/30 transition-colors"
                >
                  ✅ 已掌握
                </button>
                <button
                  onClick={handleNext}
                  className="px-5 py-3 rounded-xl bg-slate-800 text-slate-400 font-medium hover:bg-slate-700 transition-colors"
                >
                  跳过 →
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16 text-slate-500">
            <div className="text-4xl mb-3">📭</div>
            <p>所选分类没有题目，请调整筛选条件</p>
          </div>
        )}
      </div>
    </div>
  )
}
