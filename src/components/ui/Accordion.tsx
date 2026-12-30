import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../../data/clinicConfig';

interface AccordionProps {
  items: FaqItem[];
}

/**
 * Accessible FAQ accordion group with smooth chevron rotation and keyboard support.
 */
export function Accordion({ items }: AccordionProps) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const item of items) {
      if (item.defaultOpen) {
        initial[item.id] = true;
      }
    }
    return initial;
  });

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="flex flex-col gap-gutter-md">
      {items.map((item) => {
        const isOpen = Boolean(openIds[item.id]);
        const panelId = `${item.id}-panel`;
        const triggerId = `${item.id}-trigger`;

        return (
          <div
            key={item.id}
            className="bg-white rounded-lg border border-border-subtle shadow-sm overflow-hidden"
          >
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="w-full flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md text-left cursor-pointer hover:bg-off-white transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal"
              >
                <span className="font-title text-title-md text-deep-blue">{item.question}</span>
                <ChevronDown
                  size={20}
                  aria-hidden="true"
                  className={`text-teal shrink-0 transition-transform duration-accordion-toggle ease-accordion-toggle ${
                    isOpen ? 'rotate-180' : 'rotate-0'
                  }`}
                />
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className="px-gutter-lg pb-gutter-lg pt-gutter-md border-t border-border-subtle"
              >
                <p className="font-body text-body-md text-slate">{item.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
