import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Hero = () => {
  return (
    <section
      id="hero-services"
      aria-label="Services électricien Marseille"
      className="relative bg-gradient-to-br from-[#1D3557] to-[#457B9D] text-white min-h-[60vh] flex items-center"
    >
      {/* background image with subtle overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/electricien-services-hero.jpg"
          alt="Électricien en intervention à Marseille"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1D3557]/70 to-[#457B9D]/60" />
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
              Services d&apos;électricité à <span className="text-[#FF8C00]">Marseille</span>
            </h1>
            <p className="mt-4 text-lg text-white/90 max-w-2xl">
              Dépannage 24/7, mise aux normes NF C15-100, rénovation et installations durables. Intervention rapide dans le Vieux-Port, La Joliette, Castellane, Prado et toute la métropole.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 items-start">
              <a href="tel:+33756935200" className="inline-flex items-center gap-3 bg-[#FF8C00] hover:bg-[#e67e22] text-[#1D3557] px-6 py-3 rounded-full font-semibold shadow-lg">
                07 56 93 52 00
              </a>

              <Link href="/contact" className="inline-flex items-center gap-3 bg-white/10 hover:bg-white/20 px-6 py-3 rounded-full text-white font-medium border border-white/10">
                Demander un devis gratuit
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {["Dépannage express", "Devis gratuit", "Électriciens certifiés", "Garantie travaux"].map((b, i) => (
                <span key={i} className="bg-white/10 px-4 py-2 rounded-full text-sm">{b}</span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="bg-white p-6 rounded-2xl shadow-2xl text-[#1D3557] max-w-md mx-auto">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-[#FF8C00] flex items-center justify-center font-bold text-[#1D3557]">★</div>
                <div>
                  <div className="text-lg font-semibold">Avis clients</div>
                  <div className="text-sm text-gray-600">4.9/5 • 420+ avis vérifiés</div>
                </div>
              </div>

              <div className="space-y-3 text-sm text-gray-700">
                <div>
                  <strong>Karim - Castellane</strong>
                  <p className="mt-1">Panne résolue en 20 minutes, grand professionnalisme.</p>
                </div>
                <div>
                  <strong>Sophie - La Joliette</strong>
                  <p className="mt-1">Intervention impeccable même de nuit.</p>
                </div>
              </div>

              <div className="mt-4">
                <a href="/avis" className="text-sm text-[#1D3557] bg-[#FFD600] px-4 py-2 rounded-full inline-block font-semibold">Voir tous les avis</a>
              </div>
            </div>

            {/* floating tag */}
            <div className="absolute -bottom-6 -left-6 bg-[#FFD600] text-[#1D3557] px-4 py-2 rounded-lg font-bold shadow">
              Zones : Marseille, Aubagne, Allauch, Vitrolles
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
