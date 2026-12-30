# Single-Doctor Homoeopathic Clinic Website (Khursungi, Pune)

Responsive informational website built with **React**, **Vite**, **Tailwind CSS**, and **Lucide Icons**, aligned with the Stitch UI design system and the clinic's local SEO and regulatory compliance requirements.

## Before Publishing (Required Content Approval)

All clinic-specific placeholder details live in `src/data/clinicConfig.ts`. Replace bracketed placeholders with doctor-approved information before deployment:

1. **Practitioner Details**: Doctor's full name, approved BHMS college/university, and verified Maharashtra Council of Homoeopathy registration number.
2. **Clinic Details**: Final clinic name, exact address, nearby landmark, PIN code, opening days/timings, and reception phone/email.
3. **Consultation Fees**: Populate `fees.approvedSchedule` if fees are approved for display, or leave `null` to show the contact-for-fees card.
4. **Authentic Photography**: Replace `public/images/clinic-consultation.jpg` with an authentic clinic photograph and set `doctor.photoUrl` when a verified portrait is supplied.
5. **Domain & SEO**: Update `https://example.in/` in `public/robots.txt`, `public/sitemap.xml`, and the JSON-LD schema in `index.html`.

## Scripts

```bash
npm install
npm run dev
npm run build
```
