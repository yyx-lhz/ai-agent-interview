import type { QuizRecord, InterviewRecord } from '../types'

const STORAGE_KEYS = {
  quizHistory: 'ai-interview-quiz-history',
  mistakes: 'ai-interview-mistakes',
  interviewRecords: 'ai-interview-records',
} as const

// ---- 刷题记录 ----
export function getQuizHistory(): QuizRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.quizHistory)
    return raw ? JSON.parse(raw) : []
  } catch { return [] }
}

export function saveQuizRecord(record: QuizRecord): void {
  const history = getQuizHistory()
  const idx = history.findIndex(r => r.questionId === record.questionId)
  if (idx >= 0) history[idx] = record
  else history.push(record)
  localStorage.setItem(STORAGE_KEYS.quizHistory, JSON.stringify(history))
}

export function getQuizCount(): { total: number; mastered: number } {
  const history = getQuizHistory()
  return {
    total: history.filter(r => r.mastered === true || r.mastered === false).length,
    mastered: history.filter(r => r.mastered).length,
  }
}

// ---- 错题本 ----
export function getMistakes(): number[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.mistakes)
    return raw ? JSON.parse(raw) : []
  } catch { return [] }
}

export function addMistake(questionId: number): void {
  const mistakes = getMistakes()
  if (!mistakes.includes(questionId)) {
    mistakes.push(questionId)
    localStorage.setItem(STORAGE_KEYS.mistakes, JSON.stringify(mistakes))
  }
}

export function removeMistake(questionId: number): void {
  const mistakes = getMistakes().filter(id => id !== questionId)
  localStorage.setItem(STORAGE_KEYS.mistakes, JSON.stringify(mistakes))
}

// ---- 面试记录 ----
export function getInterviewRecords(): InterviewRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.interviewRecords)
    return raw ? JSON.parse(raw) : []
  } catch { return [] }
}

export function saveInterviewRecord(record: InterviewRecord): void {
  const records = getInterviewRecords()
  records.unshift(record)
  // 保留最近 20 条
  localStorage.setItem(STORAGE_KEYS.interviewRecords, JSON.stringify(records.slice(0, 20)))
}

export function deleteInterviewRecord(id: string): void {
  const records = getInterviewRecords().filter(r => r.id !== id)
  localStorage.setItem(STORAGE_KEYS.interviewRecords, JSON.stringify(records))
}
