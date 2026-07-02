import type { InterviewRecord } from '../types'

interface Props {
  record: InterviewRecord
  feedback: string
  onRetry: () => void
  onBack: () => void
}

export default function ScoreReport({ record, feedback, onRetry, onBack }: Props) {
  const pct = Math.round((record.totalScore / record.maxScore) * 100)

  return (
    <div className="space-y-6">
      {/* Overview */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 text-center">
        <div className="text-5xl mb-3">{pct >= 80 ? '🎉' : pct >= 60 ? '👍' : pct >= 40 ? '📖' : '💪'}</div>
        <div className="text-3xl font-bold text-white mb-1">
          {record.totalScore} / {record.maxScore}
        </div>
        <div className="text-slate-400 text-sm mb-4">得分率 {pct}%</div>
        <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden mb-4">
          <div
            className={`h-full rounded-full transition-all duration-1000 ${
              pct >= 80 ? 'bg-green-500' : pct >= 60 ? 'bg-blue-500' : pct >= 40 ? 'bg-yellow-500' : 'bg-red-500'
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="text-slate-300 text-sm leading-relaxed">{feedback}</p>
        <div className="flex justify-center gap-3 mt-5">
          <button
            onClick={onRetry}
            className="px-5 py-2.5 rounded-lg bg-purple-600 text-white text-sm font-medium hover:bg-purple-500 transition-colors"
          >
            再来一次
          </button>
          <button
            onClick={onBack}
            className="px-5 py-2.5 rounded-lg bg-slate-800 text-slate-300 text-sm font-medium hover:bg-slate-700 transition-colors"
          >
            返回设置
          </button>
        </div>
      </div>

      {/* Per-question review */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-white">逐题回顾</h3>
        {record.answers.map((a, i) => {
          const q = record.questions.find(q => q.id === a.questionId)
          if (!q) return null
          const stars = Array.from({ length: 5 }, (_, j) => j < a.score ? '⭐' : '☆')
          return (
            <div key={i} className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <span className="text-xs text-slate-500">第 {i + 1} 题</span>
                  <h4 className="text-white font-medium mt-1">{q.title}</h4>
                </div>
                <span className="text-sm whitespace-nowrap">{stars.join('')}</span>
              </div>

              {/* User answer */}
              <div>
                <div className="text-xs text-slate-500 mb-1">你的回答：</div>
                <div className="p-3 rounded bg-slate-950/50 border border-slate-800 text-sm text-slate-400">
                  {a.userAnswer || <span className="italic text-slate-600">未作答</span>}
                </div>
              </div>

              {/* Reference answer */}
              <details className="group">
                <summary className="text-sm text-purple-400 cursor-pointer hover:text-purple-300 select-none">
                  查看参考答案
                </summary>
                <div className="mt-2 p-3 rounded bg-slate-950/50 border border-slate-800 text-sm text-slate-300 leading-relaxed whitespace-pre-wrap [&_strong]:text-purple-400">
                  {q.answer}
                </div>
              </details>
            </div>
          )
        })}
      </div>
    </div>
  )
}
