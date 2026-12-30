import { clinicConfig } from '../../data/clinicConfig';
import { Accordion } from '../ui/Accordion';
import { SectionHeading } from '../ui/SectionHeading';

/**
 * Frequently Asked Questions section using the accessible Accordion component.
 */
export function FaqSection() {
  return (
    <section id="faq" className="bg-off-white py-section">
      <div className="max-w-4xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          title="Common Questions Before Your Visit"
        />

        <Accordion items={clinicConfig.faqs} />
      </div>
    </section>
  );
}
