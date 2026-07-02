interface Props {
  answer: string
}

export default function AnswerReveal({ answer }: Props) {
  return (
    <div className="mt-4 p-5 bg-slate-950/50 rounded-lg border border-slate-800 text-sm text-slate-300 leading-relaxed whitespace-pre-wrap [&_strong]:text-purple-400 [&_code]:text-amber-400 [&_code]:bg-slate-800 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-xs [&_table]:w-full [&_table]:text-xs [&_th]:text-left [&_th]:p-2 [&_th]:border-b [&_th]:border-slate-700 [&_td]:p-2 [&_td]:border-b [&_td]:border-slate-800">
      {answer}
    </div>
  )
}
