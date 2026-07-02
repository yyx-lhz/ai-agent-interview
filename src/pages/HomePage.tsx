import { Link } from 'react-router-dom'
import { getMistakes, getInterviewRecords } from '../utils/storage'

const MODES = [
  {
    to: '/knowledge',
    icon: '📚',
    title: '知识库浏览',
    desc: '按分类浏览 74 道面试题，搜索查看详细答案解析',
    color: 'from-blue-600 to-cyan-600',
    stat: '74 题',
    statLabel: '覆盖 4 大专题',
  },
  {
    to: '/quiz',
    icon: '✍️',
    title: '题库刷题',
    desc: '随机抽题、翻转卡片、标记掌握程度，错题自动收集',
    color: 'from-purple-600 to-pink-600',
    stat: `${getMistakes().length} 题`,
    statLabel: '错题本待复习',
  },
  {
    to: '/interview',
    icon: '🎯',
    title: '模拟面试',
    desc: '限时作答、自动评分、生成面试报告，模拟真实面试场景',
    color: 'from-orange-600 to-red-600',
    stat: `${getInterviewRecords().length} 次`,
    statLabel: '历史面试记录',
  },
]

export default function HomePage() {
  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="text-center py-8">
        <div className="text-6xl mb-4">🤖</div>
        <h1 className="text-4xl font-bold text-white mb-3">
          AI Agent 大厂面试练习
        </h1>
        <p className="text-lg text-slate-400 max-w-xl mx-auto">
          基于 <a href="https://xiaolincoding.com" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 underline">小林coding</a> 整理的 74 道大厂高频面试题，
          覆盖 Agent、RAG、LLM 工具调用、大模型工程四大专题
        </p>
      </div>

      {/* Mode cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {MODES.map(mode => (
          <Link
            key={mode.to}
            to={mode.to}
            className="group relative overflow-hidden rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-slate-600 transition-all hover:-translate-y-1"
          >
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${mode.color}`} />
            <div className="p-6">
              <div className="text-4xl mb-4">{mode.icon}</div>
              <h2 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                {mode.title}
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                {mode.desc}
              </p>
              <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
                <div>
                  <div className="text-2xl font-bold text-white">{mode.stat}</div>
                  <div className="text-xs text-slate-500">{mode.statLabel}</div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Topics overview */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
        <h2 className="text-lg font-bold text-white mb-4">📋 面试题专题分布</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: '🤖', label: 'Agent', count: 16, color: 'text-blue-400' },
            { icon: '🔍', label: 'RAG', count: 20, color: 'text-green-400' },
            { icon: '🔧', label: 'LLM 工具调用', count: 16, color: 'text-orange-400' },
            { icon: '🧠', label: '大模型工程', count: 22, color: 'text-purple-400' },
          ].map(topic => (
            <div key={topic.label} className="bg-slate-950/50 border border-slate-800 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">{topic.icon}</div>
              <div className={`font-bold ${topic.color}`}>{topic.label}</div>
              <div className="text-2xl font-bold text-white mt-1">{topic.count}</div>
              <div className="text-xs text-slate-500">道面试题</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
