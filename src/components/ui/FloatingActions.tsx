import { MessageCircle, Navigation } from 'lucide-react';
import { clinicConfig } from '../../data/clinicConfig';

/**
 * Persistent floating quick-action bar providing constant access to WhatsApp and Directions.
 */
export function FloatingActions() {
  const { contact, location } = clinicConfig;

  return (
    <aside
      aria-label="Quick clinic actions"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 bg-white/95 backdrop-blur-sm border border-border-subtle shadow-ambient rounded-full p-1.5 flex items-center gap-gutter-xs"
    >
      <a
        href={contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with clinic on WhatsApp"
        className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-full bg-teal text-teal-ink font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-teal-hover hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-blue focus-visible:ring-offset-2"
      >
        <MessageCircle size={18} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      <a
        href={location.googleMapsDirectionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get clinic directions on Google Maps"
        className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-full bg-deep-blue text-white font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-deep-blue-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2"
      >
        <Navigation size={18} aria-hidden="true" />
        <span>Directions</span>
      </a>
    </aside>
  );
}
