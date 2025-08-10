// components/projets/Hero.tsx
import React from 'react';
import Image from 'next/image';
import { PiPhoneCallLight } from 'react-icons/pi';
import Link from 'next/link';

const Hero: React.FC = () => {
    return (
        <section
            className="relative bg-gradient-to-br from-[#1D3557] to-[#457B9D] min-h-[56vh] text-white"
            aria-label="Réalisations électriques à Aix-en-Provence et Marseille"
        >
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/electricien-aixenprovence.webp"
                    alt="Électricien intervenant à Aix-en-Provence et Marseille"
                    fill
                    className="object-cover opacity-20"
                    priority
                />
            </div>

            <div className="container mx-auto px-4 py-20 relative z-10 text-center">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4">
                    Réalisations Électriques à{' '}
                    <span className="text-[#FF8C00]">Marseille</span>
                </h1>

                <p className="text-lg md:text-xl max-w-4xl mx-auto leading-relaxed mb-6 text-white/95">
                    Installations neuves, rénovations de tableaux, mises aux normes NF C15-100 et dépannages d&apos;urgence — nos projets démontrent savoir-faire, sécurité et finition soignée.
                </p>

                <p className="text-sm md:text-base text-white/90 max-w-3xl mx-auto mb-8">
                    Interventions réalisées dans les quartiers dynamiques : Vieux-Port, Le Panier, La Joliette, Prado, Castellane, ainsi que le Pays d’Aix (Puyricard, Jas-de-Bouffan, Les Milles). 22 ans d&apos;expertise locale — devis et diagnostic rapides.
                </p>

                <div className="flex justify-center gap-4 flex-wrap">
                    <a
                        href="tel:+33756935200"
                        className="bg-[#FF8C00] text-[#1D3557] px-6 py-3 rounded-full font-bold flex items-center gap-3 shadow-md hover:brightness-95 transition"
                        aria-label="Appeler 07 56 93 52 00"
                    >
                        <PiPhoneCallLight className="text-xl" />
                        07 56 93 52 00
                    </a>

                    <Link
                        href="/contact"
                        className="bg-white/10 text-white px-6 py-3 rounded-full font-semibold border border-white/20 hover:bg-white/20 transition"
                    >
                        Demander un devis gratuit
                    </Link>
                </div>
            </div>

            {/* subtle decorative orange bar at bottom (matches Marseille hero style) */}
            <div className="absolute bottom-0 left-0 right-0 h-14 bg-[#FF8C00] opacity-20 pointer-events-none" />
        </section>
    );
};

export default Hero;
