import SchemaLocalBusiness from '@/components/schema-local-business';
import Hero from '@/components/services/Hero';
import ListServices from '@/components/services/ListServices';
import Presentation from '@/components/services/Presentation';
import WhyUs from '@/components/services/WhyUs';
import { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: "Électricien Marseille - Services & Dépannage 24/7",
  description: "Électricien certifié à Marseille : dépannage 24h/24, mise aux normes NF C15-100, installation et rénovation. Intervention rapide dans le cœur de Marseille et quartiers périphériques.",
  keywords: [
    "électricien Marseille",
    "dépannage électrique Marseille",
    "mise aux normes NF C15-100",
    "installation électrique Marseille",
    "électricien 24/7 Marseille"
  ],
  alternates: { canonical: "https://electricienmarseille-expert.fr/services" }
};

export default function ServicesPage() {
  return (
    <>
      <SchemaLocalBusiness />

      <header>
        <Hero />
      </header>

      <main className="w-full">
        <Presentation />
        <ListServices />
        <WhyUs />

        {/* CTA final */}
        <section className="w-full py-16 bg-gradient-to-r from-[#1D3557] to-[#457B9D] text-white">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
              Besoin d’un électricien à Marseille maintenant ?
            </h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto text-white/90">
              Intervention rapide 24/7, devis gratuit et déplacement non surtaxé. Appel immédiat pour assistance urgente.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="tel:+33756935200" className="inline-flex items-center justify-center bg-[#FF8C00] hover:bg-[#e67e22] text-[#1D3557] font-bold py-3 px-8 rounded-full shadow-lg">
                07 56 93 52 00 — Appel non surtaxé
              </a>
              <a href="/contact" className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white font-bold py-3 px-8 rounded-full border border-white/10">
                Demander un devis gratuit
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
