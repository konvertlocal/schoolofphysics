import Reveal from './Reveal';

export default function Why() {
  return (
    <section className="sec" id="why">
      <div className="wrap">
        <Reveal className="sec-head">
          <p className="eyebrow">Why students stay</p>
          <h2>Not a crowd. A class where you&apos;re actually seen.</h2>
          <p>
            Big institutes treat physics like a numbers game. Here, the batch is small enough that
            nothing about your progress goes unnoticed.
          </p>
        </Reveal>
        <div className="why-grid">
          <Reveal className="why-card">
            <div className="why-ico">👥</div>
            <h3>Tiny batches</h3>
            <p>
              Capped class sizes mean every doubt gets answered the day you have it — not three
              chapters later.
            </p>
          </Reveal>
          <Reveal className="why-card">
            <div className="why-ico">📈</div>
            <h3>Weekly tests</h3>
            <p>
              Regular exams keep a healthy competitive rhythm so you peak on exam day, not before it.
            </p>
          </Reveal>
          <Reveal className="why-card">
            <div className="why-ico">🎯</div>
            <h3>Personal mentorship</h3>
            <p>
              Direct feedback to you and your parents, so everyone knows exactly what to improve
              next.
            </p>
          </Reveal>
          <Reveal className="why-card">
            <div className="why-ico">🧠</div>
            <h3>Concepts first</h3>
            <p>
              The hardest Class 12 topics broken down until they feel obvious — then drilled into
              reflex.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
