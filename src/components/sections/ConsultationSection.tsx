import { CheckCircle2, ClipboardList, FileText, Info } from 'lucide-react';
import { clinicConfig } from '../../data/clinicConfig';
import { Card } from '../ui/Card';
import { SectionHeading } from '../ui/SectionHeading';

/**
 * Consultation overview covering all available clinic services (उपलब्ध सुविधा), consultation process, and visitor guidance.
 */
export function ConsultationSection() {
  const { consultation } = clinicConfig;

  return (
    <section id="consultation-info" className="bg-off-white py-section">
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <SectionHeading
          eyebrow="Consultation & Facilities (उपलब्ध सुविधा)"
          title="Comprehensive Outpatient & Homoeopathic Services"
          description={consultation.intro}
        />

        {/* Grouped Services Provided */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {consultation.serviceCategories.map((category) => (
            <Card key={category.title} variant="elevated" className="flex flex-col gap-gutter-md">
              <header className="flex items-center gap-gutter-sm">
                <ClipboardList size={20} className="text-teal shrink-0" aria-hidden="true" />
                <h3 className="font-title text-title-lg text-deep-blue">{category.title}</h3>
              </header>
              <ul className="flex flex-col gap-gutter-sm">
                {category.items.map((item) => (
                  <li key={item} className="flex items-start gap-gutter-sm">
                    <CheckCircle2
                      size={18}
                      className="text-teal mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-body text-body-sm text-slate">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        {/* Consultation Process */}
        <Card variant="elevated" className="flex flex-col gap-gutter-md">
          <header className="flex items-center gap-gutter-sm">
            <FileText size={20} className="text-teal shrink-0" aria-hidden="true" />
            <h3 className="font-title text-title-lg text-deep-blue">Consultation Process</h3>
          </header>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {consultation.process.map((item) => (
              <li key={item.step} className="flex items-start gap-gutter-md">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-pale-mint text-deep-blue font-label text-label-md shrink-0 tabular-nums">
                  {item.step}
                </span>
                <div>
                  <p className="font-label text-label-md text-deep-blue">{item.title}</p>
                  <p className="font-body text-body-sm text-slate">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Card>

        {/* First-time visitor & Pharmacy callout */}
        <Card
          variant="filled"
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-lg"
        >
          <div className="flex items-start gap-gutter-md">
            <Info size={24} className="text-deep-blue shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-deep-blue">
                Information for First-Time Visitors
              </h3>
              <p className="font-body text-body-md text-slate max-w-prose">
                {consultation.firstTimeVisitorNote}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
