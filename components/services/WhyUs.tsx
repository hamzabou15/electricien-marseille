import React from 'react';

const WhyUs = () => {
  return (
    <section id="why-us" aria-label="Pourquoi nous choisir" className="py-16 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block px-3 py-1 bg-[#FF8C00] text-[#1D3557] rounded-full font-bold mb-4">Notre promesse</span>
            <h2 className="text-3xl font-bold text-[#1D3557] mb-4">Pourquoi choisir notre équipe à Marseille ?</h2>

            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#1D3557] text-white flex items-center justify-center font-bold">24</div>
                <div>
                  <strong>Réactivité 24/7</strong>
                  <div className="text-sm text-gray-600">Equipe locale, objectif délai court en centre-ville.</div>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FF8C00] text-[#1D3557] flex items-center justify-center font-bold">✓</div>
                <div>
                  <strong>Qualité & Conformité</strong>
                  <div className="text-sm text-gray-600">Travaux conformes NF C15-100, rapports et certificats fournis.</div>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#457B9D] text-white flex items-center justify-center font-bold">★</div>
                <div>
                  <strong>Preuve sociale</strong>
                  <div className="text-sm text-gray-600">Plus de 400 avis clients et un taux de satisfaction élevé.</div>
                </div>
              </li>
            </ul>

            <div className="mt-8 flex gap-4">
              <a href="/contact" className="bg-[#1D3557] text-white px-6 py-3 rounded-lg font-semibold">Demander un devis</a>
              <a href="tel:+33756935200" className="bg-[#FF8C00] text-[#1D3557] px-6 py-3 rounded-lg font-semibold">07 56 93 52 00</a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 rounded-lg bg-gradient-to-br from-[#fff7e6] to-[#fff0d6]">
              <div className="text-3xl font-bold text-[#FF8C00]">3500+</div>
              <div className="text-sm text-gray-700">Interventions</div>
            </div>

            <div className="p-6 rounded-lg bg-gradient-to-br from-[#e8f6ff] to-[#d9eefc]">
              <div className="text-3xl font-bold text-[#1D3557]">98%</div>
              <div className="text-sm text-gray-700">Satisfaction</div>
            </div>

            <div className="p-6 rounded-lg bg-gradient-to-br from-[#f2f8ff] to-[#e6f2ff]">
              <div className="text-3xl font-bold text-[#1D3557]">Cert.</div>
              <div className="text-sm text-gray-700">Techniciens qualifiés</div>
            </div>

            <div className="p-6 rounded-lg bg-gradient-to-br from-[#fff8f0] to-[#fff0e0]">
              <div className="text-3xl font-bold text-[#FF8C00]">24/7</div>
              <div className="text-sm text-gray-700">Disponibilité</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
