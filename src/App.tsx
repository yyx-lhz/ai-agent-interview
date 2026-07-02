import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import KnowledgePage from './pages/KnowledgePage'
import QuizPage from './pages/QuizPage'
import InterviewPage from './pages/InterviewPage'

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/knowledge" element={<KnowledgePage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/interview" element={<InterviewPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
