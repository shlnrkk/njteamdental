# NJ Team Dental Center — Redesigned Website

A modern, conversion-focused website redesign for NJ Team Dental Center, a family dental practice in Old Bridge, NJ.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS 3
- **Icons**: Lucide React
- **Typography**: Manrope (headings) + Figtree (body) via Google Fonts
- **Language**: TypeScript

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── globals.css        # Global styles, Tailwind config, animations
│   ├── layout.tsx         # Root layout with meta, fonts, structured data
│   └── page.tsx           # Homepage composing all sections
└── components/
    ├── Navigation.tsx     # Sticky header with mobile menu
    ├── Hero.tsx           # Hero section with CTAs and trust badges
    ├── WhyChooseUs.tsx    # Six-card value proposition grid
    ├── Services.tsx       # Service cards + additional services tags
    ├── EmergencyCare.tsx  # Emergency dental care callout
    ├── Testimonials.tsx   # Patient reviews grid
    ├── MeetTheTeam.tsx    # Doctor/team preview section
    ├── NewPatients.tsx    # Four-step first visit walkthrough
    ├── Insurance.tsx      # Insurance and payment info
    ├── LocationHours.tsx  # Google Maps embed + contact details + hours
    ├── FAQ.tsx            # Accordion FAQ section
    ├── FinalCTA.tsx       # Closing conversion section
    └── Footer.tsx         # Full footer with links, hours, contact
```

## Design Decisions

- **Color palette**: Deep navy + teal accent on warm cream — feels clinical yet warm
- **Typography**: Manrope headings (geometric, warm) + Figtree body (modern, readable)
- **Conversion flow**: Every section ladders toward booking; CTAs are present but not pushy
- **SEO**: Local business structured data, optimized meta, proper heading hierarchy
- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation, sufficient contrast

## Contact Details (Clinic)

- **Phone**: 732-679-3600
- **Fax**: 732-679-2801
- **Email**: info@njteamdentalcenter.com
- **Address**: 2515 Highway 516, Second Floor, Old Bridge, NJ 08857
