import { useState, useCallback, useRef } from 'react'
import type { Question, InterviewAnswer, InterviewRecord } from '../types'
import { scoreAnswer, calculateTotalScore, generateFeedback } from '../utils/scoring'
import { saveInterviewRecord } from '../utils/storage'

export type InterviewPhase = 'setup' | 'answering' | 'result'

export interface InterviewState {
  phase: InterviewPhase
  questions: Question[]
  currentIndex: number
  answers: InterviewAnswer[]
  record: InterviewRecord | null
  feedback: string
}

export function useInterview() {
  const [state, setState] = useState<InterviewState>({
    phase: 'setup',
    questions: [],
    currentIndex: 0,
    answers: [],
    record: null,
    feedback: '',
  })
  const timerRef = useRef<{ start: number }>({ start: 0 })

  const startInterview = useCallback((questions: Question[]) => {
    setState({
      phase: 'answering',
      questions,
      currentIndex: 0,
      answers: [],
      record: null,
      feedback: '',
    })
    timerRef.current.start = Date.now()
  }, [])

  const submitAnswer = useCallback((userAnswer: string) => {
    setState(prev => {
      const question = prev.questions[prev.currentIndex]
      if (!question) return prev

      const score = scoreAnswer(userAnswer, question.answer)
      const newAnswer: InterviewAnswer = {
        questionId: question.id,
        userAnswer,
        score,
      }
      const newAnswers = [...prev.answers, newAnswer]

      // 如果是最后一题，生成结果
      if (prev.currentIndex >= prev.questions.length - 1) {
        const { totalScore, maxScore } = calculateTotalScore(newAnswers)
        const feedback = generateFeedback(totalScore, maxScore)
        const record: InterviewRecord = {
          id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
          date: Date.now(),
          categoryFilter: [...new Set(prev.questions.map(q => q.category))],
          questionCount: prev.questions.length,
          questions: prev.questions,
          answers: newAnswers,
          totalScore,
          maxScore,
        }
        saveInterviewRecord(record)
        return { ...prev, answers: newAnswers, phase: 'result' as const, record, feedback }
      }

      return { ...prev, answers: newAnswers, currentIndex: prev.currentIndex + 1 }
    })
  }, [])

  const resetInterview = useCallback(() => {
    setState({
      phase: 'setup',
      questions: [],
      currentIndex: 0,
      answers: [],
      record: null,
      feedback: '',
    })
  }, [])

  return { state, startInterview, submitAnswer, resetInterview }
}
