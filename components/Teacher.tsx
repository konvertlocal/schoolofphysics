import Image from 'next/image';
import Reveal from './Reveal';

export default function Teacher() {
  return (
    <section className="sec" id="teacher" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="teacher">
          <Reveal className="teacher-photo">
            <Image
              src="/rahul-mishra.jpg"
              alt="Rahul Mishra, founder and physics teacher at School of Physics"
              fill
              sizes="(max-width: 980px) 100vw, 40vw"
              style={{ objectFit: 'cover', objectPosition: 'center 18%' }}
            />
            <span className="photo-name">
              Founder &amp; teacher<b>Rahul Mishra</b>
            </span>
          </Reveal>
          <Reveal>
            <p className="eyebrow">Meet your teacher</p>
            <blockquote>
              &quot;There are many teachers in the education world — but the{' '}
              <span>personal connection</span> he makes with the student is what makes him stand
              out.&quot;
            </blockquote>
            <p className="sig">— A parent whose daughter cleared IIT this year</p>
            <p className="bio" style={{ color: 'var(--muted)', marginTop: 20 }}>
              Rahul Mishra founded School of Physics to do something the big coaching factories
              can&apos;t: teach a small group of students personally, track each one closely, and
              give parents honest feedback every step of the way.
            </p>
            <div className="creds">
              <span className="cred">JEE &amp; NEET specialist</span>
              <span className="cred">12+ years teaching</span>
              <span className="cred">IIT-track mentor</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
