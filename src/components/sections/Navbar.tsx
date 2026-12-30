import { useState } from 'react';
import { Menu, Stethoscope, X } from 'lucide-react';
import { clinicConfig } from '../../data/clinicConfig';
import { Button } from '../ui/Button';

const navLinks = [
  { label: 'Home', href: '#home', isPrimary: true },
  { label: 'About the Doctor', href: '#about-doctor', isPrimary: false },
  { label: 'Consultation Information', href: '#consultation-info', isPrimary: false },
  { label: 'Clinic Details', href: '#clinic-details', isPrimary: false },
  { label: 'Contact', href: '#contact', isPrimary: false },
];

/**
 * Sticky top navigation bar with responsive mobile drawer.
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-border-subtle">
      <div className="max-w-6xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-lg">
        <a
          href="#home"
          className="flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal rounded-sm"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-DEFAULT bg-pale-mint text-deep-blue shrink-0">
            <Stethoscope size={20} aria-hidden="true" />
          </span>
          <span className="font-title text-title-md text-deep-blue">
            {clinicConfig.clinicName}
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-label text-label-md transition-colors duration-state-change ease-state-change hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal rounded-sm px-1 py-0.5 ${
                link.isPrimary ? 'text-deep-blue' : 'text-slate'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Button
          variant="icon"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden"
        >
          {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </Button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile Navigation"
          className="lg:hidden bg-white border-t border-border-subtle px-page-margin py-gutter-md flex flex-col gap-gutter-md"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className={`font-label text-label-md hover:text-teal py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal rounded-sm ${
                link.isPrimary ? 'text-deep-blue' : 'text-slate'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
