import { Compass, ExternalLink, Map, MapPin, Navigation, Phone } from 'lucide-react';
import { clinicConfig } from '../../data/clinicConfig';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';

/**
 * Clinic location details, landmark, embedded Google Map, and directions action.
 */
export function LocationSection() {
  const { location, contact, clinicName } = clinicConfig;

  const fullAddress = location.pinCode
    ? `${location.addressLine}, ${location.areaCityState} — ${location.pinCode}`
    : `${location.addressLine}, ${location.areaCityState}`;

  return (
    <section id="location" className="bg-white py-section border-t border-border-subtle">
      <div className="max-w-6xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <SectionHeading eyebrow="Location" title="Visit the Clinic" />

          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-start gap-gutter-sm">
              <MapPin size={20} className="text-teal mt-1 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-label text-label-md text-deep-blue">Complete Address</p>
                <p className="font-body text-body-md text-slate text-pretty">{fullAddress}</p>
                <p className="font-body text-body-sm text-muted-slate pt-0.5">
                  {location.addressMarathi}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-gutter-sm">
              <Compass size={20} className="text-teal mt-1 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-label text-label-md text-deep-blue">Landmark / Area</p>
                <p className="font-body text-body-md text-slate text-balance">
                  {location.landmark}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-gutter-sm">
              <Phone size={20} className="text-teal mt-1 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-label text-label-md text-deep-blue">Clinic Phone</p>
                <a
                  href={contact.phoneHref}
                  className="font-body text-body-md text-teal-hover hover:underline tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal rounded-sm"
                >
                  {contact.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <Button
              variant="primary"
              href={location.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Navigation size={18} aria-hidden="true" />
              <span>Open in Google Maps</span>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-off-white rounded-xl border border-border-subtle p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-pale-mint text-deep-blue shrink-0">
                  <Map size={20} className="text-teal" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-title text-title-md text-deep-blue">
                    Google Maps — {clinicConfig.locationShort}
                  </p>
                  <p className="font-body text-body-sm text-muted-slate">
                    {location.coordinatesLabel}
                  </p>
                </div>
              </div>
              <span className="px-gutter-md py-1 rounded-full bg-white border border-border-subtle text-deep-blue font-label text-label-sm">
                {location.accessibilityNote}
              </span>
            </div>

            <div className="rounded-lg overflow-hidden border border-border-subtle bg-white aspect-[16/10]">
              <iframe
                title={`Map showing ${clinicName} at ${location.addressLine}, ${location.areaCityState}`}
                src={location.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>

            <div className="bg-pale-mint rounded-lg p-gutter-md border border-border-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <MapPin size={20} className="text-deep-blue shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-label text-label-md text-deep-blue">{clinicName}</p>
                  <p className="font-body text-body-sm text-slate">{fullAddress}</p>
                </div>
              </div>
              <a
                href={location.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs font-label text-label-md text-deep-blue hover:text-teal underline underline-offset-4 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal rounded-sm"
              >
                Get Directions
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
