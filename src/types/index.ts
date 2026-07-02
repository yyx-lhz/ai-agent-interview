export interface Question {
  id: number
  category: 'agent' | 'rag' | 'tool-call' | 'llm-engineering'
  categoryLabel: string
  title: string
  answer: string
  tags: string[]
}

export interface QuizRecord {
  questionId: number
  mastered: boolean
  timestamp: number
}

export interface InterviewAnswer {
  questionId: number
  userAnswer: string
  score: number // 1-5
}

export interface InterviewRecord {
  id: string
  date: number
  categoryFilter: string[]
  questionCount: number
  questions: Question[]
  answers: InterviewAnswer[]
  totalScore: number
  maxScore: number
}

export type Category = Question['category']

export const CATEGORIES: { key: Category; label: string; icon: string }[] = [
  { key: 'agent', label: 'Agent 面试题', icon: '🤖' },
  { key: 'rag', label: 'RAG 面试题', icon: '🔍' },
  { key: 'tool-call', label: 'LLM 工具调用', icon: '🔧' },
  { key: 'llm-engineering', label: '大模型工程', icon: '🧠' },
]
