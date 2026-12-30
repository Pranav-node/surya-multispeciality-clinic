import { BadgeCheck, MapPin, Navigation, Phone } from 'lucide-react';
import { clinicConfig } from '../../data/clinicConfig';
import { Button } from '../ui/Button';

/**
 * Homepage hero section introducing the clinic, BHMS practitioner, Khursungi location, and primary actions.
 */
export function HeroSection() {
  return (
    <section id="home" className="bg-off-white py-section sm:py-section-lg">
      <div className="max-w-6xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-pale-mint text-deep-blue font-label text-label-md">
              <BadgeCheck size={16} className="text-teal shrink-0" aria-hidden="true" />
              {clinicConfig.doctor.fullName}, {clinicConfig.doctor.qualificationShort}
            </span>
            <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-white border border-border-subtle text-slate font-label text-label-md">
              <MapPin size={16} className="text-teal shrink-0" aria-hidden="true" />
              {clinicConfig.locationShort}
            </span>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-deep-blue text-balance">
              {clinicConfig.clinicName}
            </h1>
            <p className="font-title text-title-md text-teal-hover">
              {clinicConfig.clinicNameMarathi}
            </p>
          </div>

          <p className="font-body text-body-lg text-slate text-pretty max-w-prose">
            {clinicConfig.shortTagline}
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <Button variant="primary" href="#clinic-details">
              Clinic Information
            </Button>

            <Button variant="secondary" href="#location">
              <Navigation size={18} aria-hidden="true" />
              Get Directions
            </Button>

            <a
              href={clinicConfig.contact.phoneHref}
              className="inline-flex items-center gap-gutter-xs px-gutter-sm py-2 font-label text-label-md text-deep-blue hover:text-teal transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal rounded-sm"
            >
              <Phone size={16} className="text-teal shrink-0" aria-hidden="true" />
              <span>{clinicConfig.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <figure className="bg-white p-gutter-sm rounded-xl shadow-ambient border border-border-subtle">
            <img
              src={clinicConfig.heroImage.src}
              alt={clinicConfig.heroImage.alt}
              className="w-full aspect-[4/3] object-cover rounded-lg"
            />
            {clinicConfig.heroImage.isRepresentativeSample && (
              <figcaption className="px-gutter-sm pt-gutter-sm pb-gutter-xs font-body text-label-sm text-muted-slate">
                Representative consultation room visual — replace with authentic clinic photograph.
              </figcaption>
            )}
          </figure>
        </div>
      </div>
    </section>
  );
}
