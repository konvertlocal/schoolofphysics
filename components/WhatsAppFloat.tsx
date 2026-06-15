import { site } from '@/lib/data';

export default function WhatsAppFloat() {
  return (
    <a className="wa-float" href={site.waFloat} target="_blank" rel="noopener">
      💬 <span>Chat on WhatsApp</span>
    </a>
  );
}
