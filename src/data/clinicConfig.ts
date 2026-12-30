export interface ClinicFeeItem {
  label: string;
  amount: string;
  note?: string;
}

export interface ServiceCategory {
  title: string;
  items: string[];
}

export interface ConsultationStep {
  step: number;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export interface ClinicConfig {
  clinicName: string;
  clinicNameMarathi: string;
  shortTagline: string;
  locationShort: string;
  heroImage: {
    src: string;
    alt: string;
    isRepresentativeSample: boolean;
  };
  doctor: {
    fullName: string;
    nameMarathi: string;
    qualificationShort: string;
    qualificationFull: string;
    registrationCouncil: string;
    registrationNumber: string;
    bio: string;
    photoUrl: string | null;
    photoAlt: string;
  };
  consultation: {
    intro: string;
    serviceCategories: ServiceCategory[];
    process: ConsultationStep[];
    firstTimeVisitorNote: string;
    pharmacyNote: string;
  };
  clinicInfo: {
    openingDays: string;
    openingDaysMarathi: string;
    morningTimings: string;
    eveningTimings: string;
    closedNote: string;
    appointmentPolicy: string;
    languagesSpoken: string;
  };
  fees: {
    approvedSchedule: ClinicFeeItem[] | null;
    policyNote: string;
    ctaLabel: string;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    email: string | null;
    whatsappHref: string;
  };
  location: {
    addressLine: string;
    addressMarathi: string;
    landmark: string;
    areaCityState: string;
    pinCode: string | null;
    coordinatesLabel: string;
    googleMapsEmbedUrl: string;
    googleMapsDirectionsUrl: string;
    accessibilityNote: string;
  };
  faqs: FaqItem[];
  legal: {
    privacyNotice: string;
    emergencyDisclaimer: string;
    regulatoryNote: string;
  };
}

/**
 * Clinic configuration populated from the official letterhead of Surya Multispeciality Clinic.
 */
export const clinicConfig: ClinicConfig = {
  clinicName: 'Surya Multispeciality Clinic',
  clinicNameMarathi: 'सूर्या मल्टीस्पेशालिटी क्लिनिक',
  shortTagline:
    'Outpatient consultations, homoeopathic & Ayurvedic care, general medical services, diagnostics, day care, and home visits in Phursungi Gaon, Pune.',
  locationShort: 'Phursungi Gaon, Pune',
  heroImage: {
    src: '/images/clinic-consultation.jpg',
    alt: 'Representative consultation room visual for Surya Multispeciality Clinic',
    isRepresentativeSample: true,
  },
  doctor: {
    fullName: 'Dr. Suyog Hatmode (Patil)',
    nameMarathi: 'डॉ. सुयोग हातमोडे (पाटील)',
    qualificationShort: 'BHMS (General Physician)',
    qualificationFull: 'BHMS (General Physician)',
    registrationCouncil: 'Registered Medical Practitioner',
    registrationNumber: 'Reg. No. 93614',
    bio: 'Dr. Suyog Hatmode (Patil) is a BHMS-qualified General Physician practicing at Surya Multispeciality Clinic in Phursungi Gaon, Pune. The clinic provides accessible primary medical consultations, homoeopathic and Ayurvedic care, diagnostic support, day care observation, and home visit services.',
    photoUrl: null,
    photoAlt: 'Dr. Suyog Hatmode (Patil) photograph placeholder — to be updated with practitioner photo',
  },
  consultation: {
    intro:
      'Surya Multispeciality Clinic offers primary healthcare, homoeopathic and Ayurvedic consultations, chronic disease management, on-site investigations, and day-care support for patients in Phursungi and nearby areas of Pune.',
    serviceCategories: [
      {
        title: 'Primary & Holistic Care',
        items: [
          'General Medical Care (जनरल मेडिकल केअर)',
          'Homoeopathic Treatment (होमिओपॅथिक उपचार)',
          'Ayurvedic Treatment (आयुर्वेदिक उपचार)',
          'Paediatrics / Child Care (बालरोग)',
          'Gynaecology / Women’s Health (स्त्रीरोग)',
          'Specialist Doctor Consultation (तज्ञ डॉक्टरांचा सल्ला)',
        ],
      },
      {
        title: 'Focused Clinical Management',
        items: [
          'Diabetes Screening & Care (मधुमेह तपासणी व उपचार)',
          'Asthma & Allergy Care (दमा व ॲलर्जी)',
          'Thyroid Disorders (थायरॉईड विकार)',
          'Dermatology / Skin Care (त्वचारोग)',
          'Orthopaedic / Bone & Joint Care (हाडांचे आजार)',
          'Digestive Disorders (पोटाचे विकार)',
          'Piles Treatment (मूळव्याध उपचार)',
        ],
      },
      {
        title: 'Diagnostics & Investigations',
        items: [
          'Blood & Urine Testing (रक्त लघवी तपासणी)',
          'ECG (ई.सी.जी)',
          'X-Ray (एक्स-रे)',
          'Blood Pressure Check (रक्तदाब तपासणी - BP)',
        ],
      },
      {
        title: 'Procedures & Patient Support',
        items: [
          'Nebulization (वाफ देणे)',
          'Vaccination (लसीकरण)',
          'Day Care / Admit (डे केअर)',
          'Home Visit (होम व्हिजीट)',
        ],
      },
    ],
    process: [
      {
        step: 1,
        title: 'Clinical Evaluation & Vitals',
        description:
          'Review of presenting symptoms, medical history, and baseline vitals including BP, Pulse, SpO2, Temperature, and Weight.',
      },
      {
        step: 2,
        title: 'Investigations & Treatment Plan',
        description:
          'Targeted lab or diagnostic checks (such as blood/urine tests, ECG, or X-Ray) and an individualized prescription plan.',
      },
      {
        step: 3,
        title: 'Follow-Up & Supportive Care',
        description:
          'Guidance on medication, day care or nebulization when required, and scheduled follow-up reviews.',
      },
    ],
    firstTimeVisitorNote:
      'Please carry recent blood reports, ECG or X-Ray films if any, and a list of ongoing medications. Prescribed medicines are available at Ved Medical (वेद मेडिकल).',
    pharmacyNote: 'Medicines available at Ved Medical (औषधे मिळवण्याचे एकमेव ठिकाण: वेद मेडिकल).',
  },
  clinicInfo: {
    openingDays: 'Monday – Sunday',
    openingDaysMarathi: 'सोमवार ते रविवार',
    morningTimings: 'Morning: 9:00 AM – 3:00 PM',
    eveningTimings: 'Evening: 5:00 PM – 11:00 PM',
    closedNote: 'Open all 7 days of the week. Day care (admit) and home visits available.',
    appointmentPolicy:
      'Walk-in consultations are welcome during OPD hours. You may also call or WhatsApp ahead for timings, specialist consultations, or home visit enquiries.',
    languagesSpoken: 'Marathi, Hindi, English',
  },
  fees: {
    approvedSchedule: null,
    policyNote:
      'Consultation, diagnostic, day care, and home visit fee details are shared directly by the clinic desk to ensure transparent and accurate information.',
    ctaLabel: 'Call 84217 28972 for Fee Details',
  },
  contact: {
    phoneDisplay: '+91 84217 28972',
    phoneHref: 'tel:+918421728972',
    email: null,
    whatsappHref:
      'https://wa.me/918421728972?text=Hello%20Dr.%20Suyog%20Hatmode%2C%20I%20would%20like%20to%20enquire%20about%20consultation%20at%20Surya%20Multispeciality%20Clinic.',
  },
  location: {
    addressLine: 'Khadkeshwar Chowk, Phursungi Gaon',
    addressMarathi: 'खडकेश्वर चौक, फुरसुंगी गाव, पुणे',
    landmark: 'Khadkeshwar Chowk, Phursungi Gaon',
    areaCityState: 'Pune, Maharashtra',
    pinCode: null,
    coordinatesLabel: 'Khadkeshwar Chowk, Phursungi Gaon, Pune',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Khadkeshwar+Chowk,Phursungi,Pune,Maharashtra&t=&z=15&ie=UTF8&iwloc=&output=embed',
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Khadkeshwar+Chowk+Phursungi+Pune+Maharashtra',
    accessibilityNote: 'Phursungi Gaon OPD',
  },
  faqs: [
    {
      id: 'faq-location',
      question: 'Where is the clinic located?',
      answer:
        'Surya Multispeciality Clinic is located at Khadkeshwar Chowk, Phursungi Gaon, Pune, Maharashtra (खडकेश्वर चौक, फुरसुंगी गाव, पुणे).',
      defaultOpen: true,
    },
    {
      id: 'faq-timings',
      question: 'What are the consultation timings?',
      answer:
        'The clinic is open Monday to Sunday (all 7 days) from 9:00 AM – 3:00 PM in the morning and 5:00 PM – 11:00 PM in the evening.',
    },
    {
      id: 'faq-appointment',
      question: 'Is an appointment necessary, and are home visits available?',
      answer:
        'Walk-in patients are seen during OPD hours. You can call or message on WhatsApp (+91 84217 28972) in advance to confirm specialist availability or request a home visit.',
    },
    {
      id: 'faq-bring',
      question: 'What should a first-time visitor bring?',
      answer:
        'Please bring recent blood/urine reports, ECG or X-Ray records, previous prescriptions, and a list of any medicines you are currently taking.',
    },
  ],
  legal: {
    privacyNotice:
      'This informational website does not collect patient medical histories online. Any contact details shared by phone, WhatsApp, or in person are kept confidential and used solely for clinical care.',
    emergencyDisclaimer:
      'For severe, acute, or life-threatening medical emergencies requiring critical hospital care, please proceed to the nearest hospital emergency department immediately.',
    regulatoryNote: 'Surya Multispeciality Clinic — Reg. No. 93614',
  },
};
