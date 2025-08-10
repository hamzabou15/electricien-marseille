// app/projets/page.tsx
import SchemaLocalBusiness from '@/components/schema-local-business';
import Hero from '@/components/projets/Hero';
import ListProjects from '@/components/projets/ListProjects';
import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: "Réalisations électriques — Aix-en-Provence & Marseille | Électricien Expert",
  description: "Exemples concrets d'installations électriques, rénovations de tableaux, mises aux normes NF C15-100 et dépannages urgents à Aix-en-Provence et Marseille. Interventions rapides 24/7, artisans certifiés.",
  keywords: [
    "réalisations électricien Marseille",
    "projets électriques Aix-en-Provence",
    "mise aux normes NF C15-100 Marseille",
    "dépannage électrique Marseille",
    "installation tableau électrique Aix",
    "rénovation électrique Marseille"
  ],
  openGraph: {
    title: "Nos Réalisations — Électricien Expert ( Marseille)",
    description: "Découvrez nos projets : installations neuves, remises aux normes et dépannages urgents à Aix-en-Provence et Marseille. Plus de 22 ans d'expérience locale.",
    url: "https://electricienmarseille-expert.fr/projets",
    images: [
      {
        url: "/images/og-projets-electricien-aix.jpg",
        width: 1200,
        height: 630,
        alt: "Projets électriques Marseille"
      }
    ]
  },
  alternates: { canonical: "https://electricienmarseille-expert.fr/projets" }
};

export default function ProjetsPage() {
  return (
    <>
      <SchemaLocalBusiness />
      <header>
        <Hero />
      </header>

      <main className="flex flex-col items-center justify-center w-full">
        <section id="list-projects" aria-label="Nos réalisations" className="w-full bg-white">
          <ListProjects />
        </section>
      </main>
    </>
  );
}
