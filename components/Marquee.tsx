export default function Marquee() {
  const content = (
    <span>
      JEE Advanced <i>◆</i> NEET <i>◆</i> NTSE <i>◆</i> Olympiad <i>◆</i> Foundation <i>◆</i> Class 11{' '}
      <i>◆</i> Class 12 <i>◆</i> Doubt Sessions <i>◆</i> Weekly Tests <i>◆</i>
    </span>
  );
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {content}
        {content}
      </div>
    </div>
  );
}
