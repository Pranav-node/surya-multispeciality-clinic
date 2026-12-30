import { BadgeCheck, Stethoscope, UserRound } from 'lucide-react';
import { clinicConfig } from '../../data/clinicConfig';
import { Card } from '../ui/Card';

/**
 * Doctor profile section highlighting practitioner details, BHMS qualification, and registration number.
 */
export function AboutDoctorSection() {
  const { doctor } = clinicConfig;

  return (
    <section id="about-doctor" className="bg-white py-section border-y border-border-subtle">
      <div className="max-w-6xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-4">
          <div className="bg-off-white p-gutter-sm rounded-xl border border-border-subtle">
            {doctor.photoUrl ? (
              <img
                src={doctor.photoUrl}
                alt={doctor.photoAlt}
                className="w-full aspect-[3/4] object-cover rounded-lg"
              />
            ) : (
              <div
                role="img"
                aria-label={doctor.photoAlt}
                className="w-full aspect-[3/4] rounded-lg bg-pale-mint/60 border border-dashed border-teal/40 flex flex-col items-center justify-center text-center p-gutter-lg gap-gutter-md"
              >
                <span className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white text-deep-blue shadow-ambient border border-border-subtle">
                  <UserRound size={38} aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-gutter-xs max-w-[22ch]">
                  <p className="font-title text-title-md text-deep-blue">{doctor.fullName}</p>
                  <p className="font-body text-body-sm text-muted-slate">
                    Practitioner photograph to be added upon clinic approval.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-teal-hover">About the Doctor</span>
            <h2 className="font-headline text-headline-lg text-deep-blue text-balance">
              {doctor.fullName}
            </h2>
            <p className="font-body text-body-sm text-muted-slate">{doctor.nameMarathi}</p>
            <p className="font-title text-title-md text-slate pt-1">{doctor.qualificationFull}</p>
          </div>

          <p className="font-body text-body-md text-slate text-pretty max-w-prose">
            {doctor.bio}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <Card variant="surface" className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm">
                <Stethoscope size={20} className="text-teal shrink-0" aria-hidden="true" />
                <h3 className="font-title text-title-md text-deep-blue">Qualification & Role</h3>
              </div>
              <p className="font-body text-body-sm text-slate">
                Bachelor of Homoeopathic Medicine and Surgery — {doctor.qualificationFull}
              </p>
            </Card>

            <Card variant="surface" className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm">
                <BadgeCheck size={20} className="text-teal shrink-0" aria-hidden="true" />
                <h3 className="font-title text-title-md text-deep-blue">Registration</h3>
              </div>
              <p className="font-body text-body-sm text-slate tabular-nums">
                {doctor.registrationCouncil} — {doctor.registrationNumber}
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
