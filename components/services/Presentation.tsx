import React from 'react';
import Image from 'next/image';

const Presentation = () => {
  return (
    <section id="services-intro" aria-label="Présentation de nos services" className="py-16 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-3xl font-bold text-[#1D3557] mb-4">Des services électriques complets — Marseille & environs</h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              En tant qu&apos;<strong>électricien à Marseille</strong>, nous intervenons sur tout le territoire : Vieux-Port, La Joliette, Castellane, Prado, Les Cinq-Avenues, et les communes du Pays d&apos;Aix.
              Nos interventions couvrent le dépannage d&apos;urgence, la mise aux normes NF C15-100, la rénovation électrique complète, l&apos;installation de tableaux modulaires, ainsi que des solutions de domotique et bornes de recharge.
            </p>

            <p className="text-gray-700 leading-relaxed mb-4">
              Nous mettons l&apos;accent sur la <strong>réactivité</strong> : prise d&apos;appel rapide, diagnostic clair et intervention avec véhicule atelier équipé. Chaque intervention est documentée — diagnostic, actions réalisées, pièces posées et recommandations — pour assurer traçabilité et conformité.
            </p>

            <h3 className="text-2xl font-semibold text-[#1D3557] mt-6 mb-3">Nos engagements qualité</h3>
            <ul className="list-disc ml-5 text-gray-700 space-y-3 mb-4">
              <li><strong>Intervention prioritaire 24/7</strong> pour les urgences sur Marseille centre et quartiers proches.</li>
              <li><strong>Devis transparent</strong> et chiffrage précis avant tout travail.</li>
              <li><strong>Respect des normes NF C15-100</strong> avec certificats fournis pour travaux majeurs.</li>
              <li><strong>Matériel de grandes marques</strong> (Legrand, Schneider, Hager) et garantie sur pièces et main d’œuvre.</li>
            </ul>

            <p className="text-gray-700 leading-relaxed mb-4">
              Pour les copropriétés et les commerces, nous proposons des audits et contrats de maintenance pour anticiper les pannes et planifier les remises aux normes. Nous travaillons en coordination avec les syndics, bureaux d&apos;études et fournisseurs locaux pour livrer des solutions pérennes et conformes aux réglementations.
            </p>

            <h3 className="text-2xl font-semibold text-[#1D3557] mt-6 mb-3">Exemples d’interventions courantes</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Panne de courant générale, disjoncteur qui saute à répétition, remplacement de tableau vétuste, installation d’éclairage LED, pose de prises spécialisées pour électroménager, mise en place de borne de recharge pour véhicule électrique, et automatisation via domotique.
            </p>

            <div className="mt-6">
              <a href="tel:+33756935200" className="inline-flex items-center gap-3 bg-[#FF8C00] hover:bg-[#e67e22] text-[#1D3557] px-6 py-3 rounded-full font-semibold shadow-lg">
                Appel immédiat — 07 56 93 52 00
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <Image src="/images/service-detail-1.webp" alt="Dépannage électricité Marseille" width={800} height={560} className="rounded-xl shadow-lg object-cover" />
            <Image src="/images/service-detail-2.webp" alt="Mise aux normes NF C15-100 Marseille" width={800} height={560} className="rounded-xl shadow-lg object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Presentation;
