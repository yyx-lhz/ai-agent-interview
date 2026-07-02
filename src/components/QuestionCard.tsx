import type { Question } from '../types'
import { CATEGORIES } from '../types'

interface Props {
  question: Question
  showAnswer: boolean
  onToggle: () => void
}

export default function QuestionCard({ question, showAnswer, onToggle }: Props) {
  const cat = CATEGORIES.find(c => c.key === question.category)

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden hover:border-slate-700 transition-all">
      {/* Question Header */}
      <button
        onClick={onToggle}
        className="w-full text-left p-5 flex items-start gap-4"
      >
        <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-purple-600/20 text-purple-400 flex items-center justify-center text-sm font-bold">
          {question.id}
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
              {cat?.icon} {cat?.label}
            </span>
            {question.tags.slice(0, 2).map(tag => (
              <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-purple-600/10 text-purple-400">
                {tag}
              </span>
            ))}
          </div>
          <h3 className="text-white font-medium leading-relaxed">{question.title}</h3>
        </div>
        <span className={`flex-shrink-0 text-slate-500 transition-transform ${showAnswer ? 'rotate-180' : ''}`}>
          ▼
        </span>
      </button>

      {/* Answer */}
      {showAnswer && (
        <div className="px-5 pb-5 border-t border-slate-800/50">
          <div className="mt-4 p-4 bg-slate-950/50 rounded-lg border border-slate-800">
            <div className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap [&_strong]:text-purple-400 [&_code]:text-amber-400 [&_code]:bg-slate-800 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-xs">
              {question.answer}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
