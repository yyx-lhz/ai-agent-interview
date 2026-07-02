import { useState, useCallback, useEffect, useRef } from 'react'
import type { Category } from '../types'
import { CATEGORIES } from '../types'
import { questions } from '../data/questions'
import { useInterview } from '../hooks/useInterview'
import Timer from '../components/Timer'
import ProgressBar from '../components/ProgressBar'
import ScoreReport from '../components/ScoreReport'

type TimeLimit = 0 | 180 | 300 // 0=不限, 180=3min, 300=5min

export default function InterviewPage() {
  const { state, startInterview, submitAnswer, resetInterview } = useInterview()

  // Setup state
  const [selectedCats, setSelectedCats] = useState<Category[]>(['agent', 'rag', 'tool-call', 'llm-engineering'])
  const [questionCount, setQuestionCount] = useState(10)
  const [timeLimit, setTimeLimit] = useState<TimeLimit>(0)

  // Answering state
  const [userAnswer, setUserAnswer] = useState('')
  const [timerKey, setTimerKey] = useState(0) // reset timer per question
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const toggleCat = (key: Category) => {
    setSelectedCats(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key])
  }

  const handleStart = useCallback(() => {
    const pool = questions.filter(q => selectedCats.includes(q.category))
    // 随机抽取
    const shuffled = [...pool].sort(() => Math.random() - 0.5)
    const selected = shuffled.slice(0, questionCount)
    startInterview(selected)
  }, [selectedCats, questionCount, startInterview])

  const handleSubmit = useCallback(() => {
    submitAnswer(userAnswer)
    setUserAnswer('')
    setTimerKey(prev => prev + 1)
  }, [userAnswer, submitAnswer])

  const handleTimeout = useCallback(() => {
    submitAnswer(userAnswer)
    setUserAnswer('')
    setTimerKey(prev => prev + 1)
  }, [userAnswer, submitAnswer])

  // 聚焦 textarea 当题目切换时
  useEffect(() => {
    if (state.phase === 'answering') {
      textareaRef.current?.focus()
    }
  }, [state.phase, state.currentIndex])

  // Ctrl+Enter 提交
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault()
      handleSubmit()
    }
  }

  // ---- Setup Phase ----
  if (state.phase === 'setup') {
    return (
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center">
          <div className="text-5xl mb-3">🎯</div>
          <h2 className="text-2xl font-bold text-white">模拟面试设置</h2>
          <p className="text-slate-400 text-sm mt-2">选择题目范围、数量和时限，开始模拟大厂面试</p>
        </div>

        {/* Category selection */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 space-y-3">
          <h3 className="text-sm font-bold text-white">选题范围</h3>
          <div className="grid grid-cols-2 gap-2">
            {CATEGORIES.map(cat => {
              const available = questions.filter(q => q.category === cat.key).length
              return (
                <button
                  key={cat.key}
                  onClick={() => toggleCat(cat.key)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-left text-sm transition-all ${
                    selectedCats.includes(cat.key)
                      ? 'bg-purple-600/20 border-2 border-purple-500/30 text-white'
                      : 'bg-slate-950/50 border-2 border-transparent text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <span className="text-xl">{cat.icon}</span>
                  <div>
                    <div className="font-medium">{cat.label}</div>
                    <div className="text-xs text-slate-500">{available} 题可用</div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Question count */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 space-y-3">
          <h3 className="text-sm font-bold text-white">题目数量</h3>
          <div className="flex gap-3">
            {[10, 20, 30].map(n => (
              <button
                key={n}
                onClick={() => setQuestionCount(n)}
                className={`flex-1 py-3 rounded-lg text-sm font-medium transition-all ${
                  questionCount === n
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-950/50 text-slate-400 hover:bg-slate-800'
                }`}
              >
                {n} 题
              </button>
            ))}
          </div>
        </div>

        {/* Time limit */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 space-y-3">
          <h3 className="text-sm font-bold text-white">每题限时</h3>
          <div className="flex gap-3">
            {[
              { value: 0 as TimeLimit, label: '不限时' },
              { value: 180 as TimeLimit, label: '3 分钟' },
              { value: 300 as TimeLimit, label: '5 分钟' },
            ].map(opt => (
              <button
                key={opt.value}
                onClick={() => setTimeLimit(opt.value)}
                className={`flex-1 py-3 rounded-lg text-sm font-medium transition-all ${
                  timeLimit === opt.value
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-950/50 text-slate-400 hover:bg-slate-800'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Start button */}
        <button
          onClick={handleStart}
          disabled={selectedCats.length === 0}
          className="w-full py-4 rounded-xl bg-purple-600 text-white text-lg font-bold hover:bg-purple-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          开始面试 🚀
        </button>
      </div>
    )
  }

  // ---- Answering Phase ----
  if (state.phase === 'answering') {
    const q = state.questions[state.currentIndex]
    if (!q) return null
    const cat = CATEGORIES.find(c => c.key === q.category)

    return (
      <div className="max-w-2xl mx-auto space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Timer
              key={timerKey}
              seconds={timeLimit}
              onTimeout={handleTimeout}
              isRunning={true}
            />
          </div>
          <span className="text-sm text-slate-400">
            <span className="text-purple-400 font-bold">{state.currentIndex + 1}</span> / {state.questions.length}
          </span>
        </div>
        <ProgressBar current={state.currentIndex + 1} total={state.questions.length} />

        {/* Question */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
              {cat?.icon} {cat?.label}
            </span>
          </div>
          <h3 className="text-lg font-bold text-white leading-relaxed">{q.title}</h3>
        </div>

        {/* Answer input */}
        <div className="space-y-3">
          <label className="text-sm text-slate-400 font-medium">你的回答：</label>
          <textarea
            ref={textareaRef}
            value={userAnswer}
            onChange={e => setUserAnswer(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={8}
            placeholder="在此输入你的回答... (Ctrl+Enter 提交)"
            className="w-full p-4 rounded-xl bg-slate-900/50 border border-slate-700 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-purple-500 resize-none transition-colors"
          />
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-600">Ctrl+Enter 快捷提交</span>
            <button
              onClick={handleSubmit}
              className="px-6 py-2.5 rounded-xl bg-purple-600 text-white text-sm font-medium hover:bg-purple-500 transition-colors"
            >
              {state.currentIndex < state.questions.length - 1 ? '提交并进入下一题 →' : '提交并查看结果 🎯'}
            </button>
          </div>
        </div>
      </div>
    )
  }

  // ---- Result Phase ----
  if (state.phase === 'result' && state.record) {
    return (
      <div className="max-w-2xl mx-auto">
        <ScoreReport
          record={state.record}
          feedback={state.feedback}
          onRetry={resetInterview}
          onBack={resetInterview}
        />
      </div>
    )
  }

  return null
}
