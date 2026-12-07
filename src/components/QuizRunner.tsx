"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import type { Quiz } from "@/lib/types";
import { Button, cx } from "@/components/ui";
import { useQuizResults } from "@/lib/store/hooks";

export function QuizRunner({ quiz }: { quiz: Quiz }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [results, setResults] = useQuizResults();
  const prev = results[quiz.id];
  const score = quiz.questions.filter((q) => answers[q.id] === q.answer).length;
  const allAnswered = quiz.questions.every((q) => answers[q.id] !== undefined);

  const submit = () => {
    setSubmitted(true);
    setResults((r) => ({ ...r, [quiz.id]: { score, total: quiz.questions.length, date: new Date().toISOString() } }));
  };

  return (
    <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="space-y-8">
      {prev && !submitted && <p className="text-sm text-ink-2">Your last attempt: {prev.score}/{prev.total}.</p>}
      {quiz.questions.map((q, qi) => (
        <fieldset key={q.id} className="rounded-[22px] border border-line bg-elev p-6">
          <legend className="sr-only">Question {qi + 1}</legend>
          <p className="font-display text-lg font-semibold"><span className="text-ink-3">{qi + 1}. </span>{q.prompt}</p>
          <div className="mt-4 grid gap-2">
            {q.options.map((o, oi) => {
              const picked = answers[q.id] === oi;
              const correct = submitted && oi === q.answer;
              const wrong = submitted && picked && oi !== q.answer;
              return (
                <label key={oi} className={cx("flex cursor-pointer items-start gap-3 rounded-xl border p-3", correct ? "border-green bg-green-soft" : wrong ? "border-coral bg-coral-soft" : picked ? "border-ink" : "border-line hover:border-ink")}>
                  <input type="radio" name={q.id} className="mt-1 accent-[var(--accent)]" checked={picked} disabled={submitted} onChange={() => setAnswers((a) => ({ ...a, [q.id]: oi }))} />
                  <span className="flex-1">{o}</span>
                  {correct && <Check className="size-5 text-green-ink" aria-label="Correct answer" />}
                  {wrong && <X className="size-5 text-coral-ink" aria-label="Your answer, incorrect" />}
                </label>
              );
            })}
          </div>
          {submitted && <p className="mt-4 text-sm leading-relaxed text-ink-2"><strong className="text-ink">Why: </strong>{q.explanation}</p>}
        </fieldset>
      ))}
      <div className="flex flex-wrap items-center gap-4" aria-live="polite">
        {!submitted ? (
          <Button type="submit" disabled={!allAnswered}>Check answers</Button>
        ) : (
          <>
            <p className="font-display text-2xl font-semibold">{score} / {quiz.questions.length}</p>
            <Button variant="secondary" onClick={() => { setAnswers({}); setSubmitted(false); }}>Try again</Button>
          </>
        )}
        {!allAnswered && !submitted && <span className="text-sm text-ink-3">Answer every question to check.</span>}
      </div>
    </form>
  );
}
