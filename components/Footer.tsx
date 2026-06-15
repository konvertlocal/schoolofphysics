import Image from 'next/image';
import { site } from '@/lib/data';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <a href="#top" className="brand">
              <span className="mark">
                <Image src="/logo.jpg" alt="School of Physics logo" width={38} height={38} />
              </span>
              <span>
                <b>School of Physics</b>
                <small>Gurgaon · Rahul Mishra</small>
              </span>
            </a>
            <p>
              The best JEE &amp; NEET physics coaching in Gurgaon — small batches, real mentorship,
              results that speak.
            </p>
            <div className="socials">
              <a href={site.facebook} target="_blank" rel="noopener" aria-label="Facebook">
                f
              </a>
              <a href={site.instagram} target="_blank" rel="noopener" aria-label="Instagram">
                ◎
              </a>
              <a href={site.youtube} target="_blank" rel="noopener" aria-label="YouTube">
                ▶
              </a>
            </div>
          </div>
          <div className="foot-col">
            <h5>Explore</h5>
            <a href="#why">Why us</a>
            <a href="#courses">Courses</a>
            <a href="#lab">Physics lab</a>
            <a href="#reviews">Reviews</a>
            <a href="#quiz">Pop quiz</a>
          </div>
          <div className="foot-col">
            <h5>Get in touch</h5>
            <a href={site.tel}>+91 95608 44627</a>
            <a href={site.wa} target="_blank" rel="noopener">
              WhatsApp us
            </a>
            <a href="#contact">Book a demo</a>
            <a href={site.mapsLink} target="_blank" rel="noopener">
              Find on map
            </a>
          </div>
        </div>
        <div className="foot-bot">
          <span>© <span id="yr">{year}</span> School of Physics, Gurugram. All rights reserved.</span>
          <span>Made for curious minds.</span>
        </div>
      </div>
    </footer>
  );
}
