# Care Aid And Peace Foundation

Official website for Care Aid And Peace Foundation, a humanitarian nonprofit working across rural communities in Nigeria. The foundation focuses on hygiene and sanitation, clean water access, community outreach, and grassroots sensitization efforts that help rural populations stay informed, healthy, and supported.

This site was rebuilt from scratch to give the foundation a credible, modern online presence they can share with partners and funders.

## About the Foundation

Care Aid And Peace Foundation works directly within underserved rural communities, providing hygiene education, sanitation support, and outreach programs designed to raise awareness around health and wellbeing. The organization partners with local communities to identify needs on the ground and respond with practical, sustained support rather than one time interventions.

## Tech Stack

Built with a modern frontend stack chosen for performance and a polished, animated user experience.

- React with TypeScript
- Vite as the build tool
- Tailwind CSS for styling
- Framer Motion for animation and scroll reveals
- Lenis for smooth scrolling
- React Router for page navigation

## Getting Started

Clone the repository and install dependencies.

```bash
git clone https://github.com/ibnmuhyideen/care-aid-and-peace-foundation.git
cd care-aid-and-peace-foundation
npm install
```

Start the local development server.

```bash
npm run dev
```

The site will be available at `http://localhost:5173`.

## Project Structure

```
src/
├── components/
│   ├── layout/       Navbar, Footer, and the shared page Layout
│   ├── ui/            Reusable building blocks like buttons and cards
│   └── sections/     Larger page sections such as the Hero
├── pages/            One file per route (Home, About, Projects, and so on)
├── data/               Placeholder and real content, kept separate from components
├── hooks/            Custom hooks including smooth scroll setup
├── lib/                 Shared motion and animation configuration
└── types/             Shared TypeScript types
```

## Status

Actively in development. Core pages and sections are being built out incrementally, with placeholder content and images in place until the foundation provides final materials.