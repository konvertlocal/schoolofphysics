import Reveal from './Reveal';
import { galleryImages, site } from '@/lib/data';

export default function Gallery() {
  return (
    <section className="sec" id="gallery" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal className="sec-head">
          <p className="eyebrow">Gallery</p>
          <h2>A look inside School of Physics</h2>
          <p>
            Concept breakdowns and campaigns straight from our classes — tap any card to follow
            along on Instagram.
          </p>
        </Reveal>
        <Reveal className="gal">
          {galleryImages.map((img) => (
            <a key={img.src} href={site.instagram} target="_blank" rel="noopener">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} loading="lazy" alt={img.alt} />
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
