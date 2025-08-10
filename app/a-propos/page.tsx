import React from "react";
import type { Metadata } from "next";
import SchemaLocalBusiness from "@/components/schema-local-business";
import AboutCompany from "@/components/aboutUs/About-company";
import AboutSince from "@/components/aboutUs/About-since";
import AboutStats from "@/components/aboutUs/AboutStats";
import Specification from "@/components/aboutUs/Specification";
import Reviews from "@/components/home/reviews";
import Companies from "@/components/aboutUs/Companies";

export const metadata: Metadata = {
  title: "Votre électricien à Marseille – Dépannage & Installation 24h/24",
  description:
    "Électricien professionnel basé à Marseille. Dépannage électrique d'urgence, mise aux normes NF C15-100, rénovation et installation. Intervention rapide dans les quartiers dynamiques : Vieux-Port, La Joliette, Castellane, Prado. Devis gratuit : 07 56 93 52 00.",
  keywords: [
    "électricien Marseille",
    "dépannage électrique Marseille",
    "urgence électricien 13000",
    "mise aux normes NF C15-100 Marseille",
    "installation électrique Marseille",
    "électricien 24/7 Marseille",
  ],
  alternates: { canonical: "https://electricienmarseille-expert.fr/a-propos" },
};

export default function AboutPage() {
  return (
    <>
      <SchemaLocalBusiness />
      <main className="w-full">
        <header>
          <section className="relative bg-gradient-to-br from-[#1D3557] to-[#457B9D] text-white">
            <div className="container mx-auto px-4 py-20 text-center">
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                Votre électricien à <span className="text-[#FF8C00]">Marseille</span> — Dépannage & installation 24h/24
              </h1>
              <p className="max-w-3xl mx-auto text-lg text-gray-100">
                Intervention rapide dans les quartiers dynamiques : Vieux-Port, La Joliette, Castellane, Prado, Saint-Barnabé. Devis gratuit — Appel non surtaxé : <strong>07 56 93 52 00</strong>.
              </p>
            </div>
          </section>
        </header>

        <section className="bg-white w-full">
          <AboutCompany />
        </section>

        <section className="w-full">
          <Specification />
        </section>

        <section className="w-full bg-[#f8fafc]">
          <AboutStats />
        </section>

        <section className="w-full bg-white">
          <AboutSince />
        </section>

        <section className="w-full bg-white">
          <Reviews />
        </section>

        <section className="w-full bg-white">
          <Companies />
        </section>
      </main>
    </>
  );
}
