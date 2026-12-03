"use client";
import { useState } from "react";
import { QUIZ } from "@/lib/content";
import { usePrefs } from "@/lib/prefs";

export default function Quiz() {
  const { progress, update } = usePrefs();
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const done = i >= QUIZ.length;
  const q = QUIZ[Math.min(i, QUIZ.length - 1)];

  const choose = (k: number) => { if (pick === null) { setPick(k); if (k === q.a) setScore((s) => s + 1); } };
  const next = () => {
    if (i === QUIZ.length - 1) update((p) => ({ ...p, quiz: Math.max(p.quiz, score) }));
    setI(i + 1); setPick(null);
  };

  return (
    <section className="wrap sec" id="quiz">
      <p className="kicker rv">Test yourself</p>
      <h2 className="h2 rv">Five-question quiz</h2>
      <div className="glass quiz rv">
        {!done ? (
          <>
            <div className="qtop"><span>Question {i + 1} of {QUIZ.length}</span><span>Best score: {progress.quiz}/{QUIZ.length}</span></div>
            <div className="bar" aria-hidden="true"><i style={{ width: `${(i / QUIZ.length) * 100}%` }} /></div>
            <h3>{q.q}</h3>
            <div className="opts">
              {q.o.map((o, k) => (
                <button key={o} className={"opt" + (pick !== null ? (k === q.a ? " right" : k === pick ? " wrong" : " dim") : "")} onClick={() => choose(k)} disabled={pick !== null}>{o}</button>
              ))}
            </div>
            {pick !== null && <button className="btn primary sm mag" onClick={next}>{i === QUIZ.length - 1 ? "See my score" : "Next question"}</button>}
          </>
        ) : (
          <div className="result">
            <b>{score}/{QUIZ.length}</b>
            <p>{score === QUIZ.length ? "Perfect. Jai Hanuman!" : score >= 3 ? "Well done. Keep reading the verses." : "Good start. Read the story section and try again."}</p>
            <button className="btn primary sm" onClick={() => { setI(0); setPick(null); setScore(0); }}>Play again</button>
          </div>
        )}
      </div>
    </section>
  );
}
