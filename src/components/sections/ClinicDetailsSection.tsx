import { CalendarCheck, Clock, IndianRupee, MessageCircle, Phone } from 'lucide-react';
import { clinicConfig } from '../../data/clinicConfig';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { SectionHeading } from '../ui/SectionHeading';

/**
 * Clinic timings, appointment/walk-in policy, languages spoken, and consultation fees policy.
 */
export function ClinicDetailsSection() {
  const { clinicInfo, fees, contact } = clinicConfig;

  return (
    <section id="clinic-details" className="bg-white py-section border-y border-border-subtle">
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <SectionHeading
          eyebrow="Clinic Information"
          title="Timings, Policies & Consultation Fees"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          <Card variant="surface" className="flex flex-col gap-gutter-md h-full">
            <header className="flex items-center gap-gutter-sm">
              <Clock size={20} className="text-teal shrink-0" aria-hidden="true" />
              <h3 className="font-title text-title-lg text-deep-blue">Opening Days & Timings</h3>
            </header>
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs">
                <p className="font-label text-label-md text-deep-blue">
                  {clinicInfo.openingDays}{' '}
                  <span className="font-body text-body-sm text-muted-slate">
                    ({clinicInfo.openingDaysMarathi})
                  </span>
                </p>
                <p className="font-body text-body-md text-slate tabular-nums">
                  {clinicInfo.morningTimings}
                </p>
                <p className="font-body text-body-md text-slate tabular-nums">
                  {clinicInfo.eveningTimings}
                </p>
              </div>
              <p className="font-body text-body-sm text-muted-slate">{clinicInfo.closedNote}</p>
            </div>
          </Card>

          <Card variant="surface" className="flex flex-col gap-gutter-md h-full">
            <header className="flex items-center gap-gutter-sm">
              <CalendarCheck size={20} className="text-teal shrink-0" aria-hidden="true" />
              <h3 className="font-title text-title-lg text-deep-blue">
                Appointments & Languages
              </h3>
            </header>
            <div className="flex flex-col gap-gutter-sm">
              <p className="font-body text-body-md text-slate">{clinicInfo.appointmentPolicy}</p>
              <p className="font-body text-body-sm text-deep-blue">
                <span className="font-label">Languages spoken:</span> {clinicInfo.languagesSpoken}
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-1">
                <a
                  href={contact.phoneHref}
                  className="inline-flex items-center gap-gutter-xs font-label text-body-sm text-teal-hover hover:underline tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal rounded-sm"
                >
                  <Phone size={15} aria-hidden="true" />
                  <span>{contact.phoneDisplay}</span>
                </a>
                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs font-label text-body-sm text-deep-blue hover:text-teal hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal rounded-sm"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </Card>

          <Card
            id="fees"
            variant="elevated"
            className="flex flex-col justify-between gap-gutter-lg h-full md:col-span-2 lg:col-span-1"
          >
            <div className="flex flex-col gap-gutter-sm">
              <header className="flex items-center gap-gutter-sm">
                <IndianRupee size={20} className="text-teal shrink-0" aria-hidden="true" />
                <h3 className="font-title text-title-lg text-deep-blue">Consultation Fees</h3>
              </header>

              {fees.approvedSchedule ? (
                <ul className="flex flex-col gap-gutter-sm pt-gutter-xs">
                  {fees.approvedSchedule.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-baseline justify-between gap-gutter-sm border-b border-border-subtle pb-gutter-xs"
                    >
                      <span className="font-body text-body-sm text-slate">{item.label}</span>
                      <span className="font-label text-label-md text-deep-blue tabular-nums">
                        {item.amount}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="font-body text-body-md text-slate">{fees.policyNote}</p>
              )}
            </div>

            <footer className="pt-gutter-sm border-t border-border-subtle">
              <Button variant="primary" href={contact.phoneHref} className="w-full py-2.5 text-label-md">
                <Phone size={17} aria-hidden="true" />
                <span>{fees.ctaLabel}</span>
              </Button>
            </footer>
          </Card>
        </div>
      </div>
    </section>
  );
}
