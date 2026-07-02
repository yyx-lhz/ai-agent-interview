import type { InterviewAnswer } from '../types'

/**
 * 简单的评分逻辑：基于用户答案与标准答案的匹配程度
 * 返回 1-5 的评分
 */
export function scoreAnswer(userAnswer: string, _referenceAnswer: string): InterviewAnswer['score'] {
  if (!userAnswer.trim()) return 1

  const keywords = extractKeywords(_referenceAnswer)
  if (keywords.length === 0) return 3

  const lower = userAnswer.toLowerCase()
  let matched = 0

  for (const kw of keywords) {
    if (lower.includes(kw.toLowerCase())) matched++
  }

  const ratio = matched / keywords.length

  if (ratio >= 0.7) return 5
  if (ratio >= 0.5) return 4
  if (ratio >= 0.3) return 3
  if (ratio >= 0.1) return 2
  return 1
}

/**
 * 简单的关键词提取
 */
function extractKeywords(text: string): string[] {
  // 提取 **粗体** 文本和英文缩写作为关键点
  const bold = text.match(/\*\*(.*?)\*\*/g)?.map(b => b.replace(/\*\*/g, '')) ?? []
  const abbr = text.match(/\b[A-Z]{2,}[a-z]?\b/g) ?? []
  return [...new Set([...bold, ...abbr])].slice(0, 10)
}

/**
 * 计算总得分
 */
export function calculateTotalScore(answers: InterviewAnswer[]): { totalScore: number; maxScore: number } {
  const totalScore = answers.reduce((sum, a) => sum + a.score, 0)
  const maxScore = answers.length * 5
  return { totalScore, maxScore }
}

/**
 * 模拟面试官点评
 */
export function generateFeedback(totalScore: number, maxScore: number): string {
  const ratio = totalScore / maxScore
  if (ratio >= 0.8) return '优秀！你对 AI Agent 的知识体系有很好的掌握，面试通过概率很高。建议继续关注最新的技术动态和实战经验。'
  if (ratio >= 0.6) return '良好。你的基础知识比较扎实，但在某些领域还有提升空间。建议针对薄弱环节（低分题目）做重点复习。'
  if (ratio >= 0.4) return '一般。你对部分概念有了解，但深度不够。建议系统性地学习 AI Agent 相关知识，多做实战项目加深理解。'
  return '需要加强。建议从小林coding的专栏文章开始，系统地学习 Agent、RAG、MCP 等核心概念，建立完整的知识体系。'
}
