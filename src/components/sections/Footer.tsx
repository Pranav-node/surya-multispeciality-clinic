import { Mail, MessageCircle, Phone } from 'lucide-react';
import { clinicConfig } from '../../data/clinicConfig';

/**
 * Clinic footer with contact details, address, pharmacy note, privacy notice, and emergency disclaimer.
 */
export function Footer() {
  const { clinicName, clinicNameMarathi, doctor, contact, clinicInfo, location, consultation, legal } =
    clinicConfig;

  const fullAddress = location.pinCode
    ? `${location.addressLine}, ${location.areaCityState} — ${location.pinCode}`
    : `${location.addressLine}, ${location.areaCityState}`;

  return (
    <footer id="contact" className="bg-deep-blue text-white pt-section-sm pb-24 sm:pb-20">
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-lg text-white">
              {clinicName}
              <span className="block font-body text-body-sm text-pale-mint/90 font-normal">
                {clinicNameMarathi}
              </span>
            </h2>
            <p className="font-body text-body-sm text-pale-mint">
              {doctor.fullName}, {doctor.qualificationShort} ({doctor.registrationNumber}).
              Outpatient, homoeopathic, and general medical consultations in {clinicConfig.locationShort}.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-white">Contact Information</h3>
            <p className="font-body text-body-sm text-pale-mint tabular-nums">
              <a
                href={contact.phoneHref}
                className="inline-flex items-center gap-gutter-xs hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pale-mint rounded-sm"
              >
                <Phone size={14} aria-hidden="true" />
                <span>Mob: {contact.phoneDisplay}</span>
              </a>
            </p>
            <p className="font-body text-body-sm text-pale-mint">
              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pale-mint rounded-sm"
              >
                <MessageCircle size={14} aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
            </p>
            {contact.email && (
              <p className="font-body text-body-sm text-pale-mint">
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-gutter-xs hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pale-mint rounded-sm"
                >
                  <Mail size={14} aria-hidden="true" />
                  <span>Email: {contact.email}</span>
                </a>
              </p>
            )}
            <p className="font-body text-body-sm text-pale-mint tabular-nums">
              {clinicInfo.openingDays}: {clinicInfo.morningTimings.replace('Morning: ', '')} |{' '}
              {clinicInfo.eveningTimings.replace('Evening: ', '')}
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-white">Clinic Address</h3>
            <p className="font-body text-body-sm text-pale-mint">{fullAddress}</p>
            <p className="font-body text-body-sm text-pale-mint/90">{location.addressMarathi}</p>
            <p className="font-body text-body-sm text-pale-mint/90">{consultation.pharmacyNote}</p>
          </div>
        </div>

        <div className="pt-gutter-lg border-t border-muted-slate grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <p className="font-label text-label-md text-white">Privacy Notice</p>
            <p className="font-body text-body-sm text-pale-mint">{legal.privacyNotice}</p>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <p className="font-label text-label-md text-white">Emergency Disclaimer</p>
            <p className="font-body text-body-sm text-pale-mint">{legal.emergencyDisclaimer}</p>
          </div>
        </div>

        <div className="pt-gutter-md border-t border-muted-slate/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-sm text-label-sm text-pale-mint/80">
          <p>{clinicName} — Khadkeshwar Chowk, Phursungi Gaon, Pune</p>
          <p>{legal.regulatoryNote}</p>
        </div>
      </div>
    </footer>
  );
}
