'use client';

import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';
import { quiz } from '@/lib/data';

export default function Quiz() {
  const [qi, setQi] = useState(0);
  const [score, setScore] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const item = quiz[qi];
  const answered = chosen !== null;

  const pick = (i: number) => {
    if (answered) return;
    setChosen(i);
    const nextScore = i === item.a ? score + 1 : score;
    if (i === item.a) setScore(nextScore);
    timerRef.current = setTimeout(() => {
      if (qi + 1 < quiz.length) {
        setQi(qi + 1);
        setChosen(null);
      } else {
        setScore(nextScore);
        setDone(true);
      }
    }, 2100);
  };

  let feedback = '';
  let feedbackColor = 'var(--muted)';
  if (answered && !done) {
    if (chosen === item.a) {
      feedback = '✓ ' + item.why;
      feedbackColor = 'var(--cyan)';
    } else {
      feedback = '✗ ' + item.why;
      feedbackColor = 'var(--coral)';
    }
  }

  return (
    <section className="sec" id="quiz">
      <div className="wrap">
        <Reveal className="quiz">
          <p className="eyebrow">60-second pop quiz</p>
          <h3>Think you&apos;ve got physics intuition?</h3>
          <div className="q-text" id="qText">
            {done ? `You scored ${score}/${quiz.length}.` : item.q}
          </div>
          <div className="q-opts" id="qOpts">
            {done ? (
              <a
                className="btn btn-gold"
                href="#contact"
                style={{ gridColumn: '1/-1', justifyContent: 'center' }}
              >
                {score === quiz.length
                  ? 'Sharp mind — come prove it. Book a demo →'
                  : 'Imagine getting these every week. Book a free demo →'}
              </a>
            ) : (
              item.o.map((opt, i) => {
                let cls = 'q-opt';
                if (answered && i === item.a) cls += ' correct';
                if (answered && i === chosen && chosen !== item.a) cls += ' wrong';
                return (
                  <button
                    key={i}
                    className={cls}
                    disabled={answered}
                    onClick={() => pick(i)}
                  >
                    {opt}
                  </button>
                );
              })
            )}
          </div>
          <div className="q-feedback" id="qFeedback" style={{ color: feedbackColor }}>
            {feedback}
          </div>
          <div className="q-progress" id="qProgress">
            {done ? '' : `Question ${qi + 1} of ${quiz.length}`}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
