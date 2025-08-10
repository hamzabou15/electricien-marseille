import React from 'react';
import { FaStar, FaCheck } from 'react-icons/fa';
import { Button } from '../ui/button';
import Image from 'next/image';
import Link from 'next/link';

const Hero = () => {
    return (
        <section
            className="relative w-full bg-gradient-to-br from-[#1D3557] to-[#457B9D] text-white overflow-hidden"
            id="hero-electricien-marseille"
            aria-label="Électricien urgence et dépannage à Marseille"
        >
            <div className="container mx-auto px-4 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                
                {/* Colonne image + avis */}
                <div className="relative">
                    <div className="rounded-2xl overflow-hidden shadow-2xl">
                        <Image
                            src="/images/electricien-marseille-fond.webp"
                            alt="Électricien professionnel intervenant à Marseille"
                            width={700}
                            height={800}
                            className="object-cover w-full h-full"
                            priority
                        />
                    </div>

                    {/* Bloc avis flottant */}
                    <div className="absolute bottom-6 left-6 bg-white text-[#1D3557] rounded-xl shadow-xl p-5 w-72">
                        <div className="flex items-center gap-2 mb-3">
                            <FaStar className="text-[#FF8C00] text-xl" />
                            <h3 className="font-bold text-lg">Avis clients vérifiés</h3>
                        </div>
                        <div className="space-y-2 text-sm">
                            <p className="border-b pb-2">
                                <span className="font-bold">Marie L.</span> ⭐⭐⭐⭐⭐  
                                <br />Intervention rapide et pro à Marseille.
                            </p>
                            <p className="border-b pb-2">
                                <span className="font-bold">Pierre D.</span> ⭐⭐⭐⭐⭐  
                                <br />Panne résolue en 20 min.
                            </p>
                            <p>
                                <span className="font-bold">Sophie T.</span> ⭐⭐⭐⭐⭐  
                                <br />Service d’urgence à minuit impeccable !
                            </p>
                        </div>
                    </div>
                </div>

                {/* Colonne texte + CTA */}
                <div>
                    <span className="inline-block px-4 py-2 bg-[#FF8C00] text-[#1D3557] text-sm font-bold rounded-full mb-5">
                        URGENCE ÉLECTRICITÉ 24H/24
                    </span>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                        Électricien d&apos;urgence à <span className="text-[#FF8C00]">Marseille</span>
                    </h1>
                    <p className="text-xl mb-8 max-w-xl">
                        Intervention rapide en moins de 30 minutes – Dépannage, installation et mise aux normes NF C15-100 sur toute la région PACA.
                    </p>

                    {/* Bandeau téléphone */}
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 mb-8 flex items-center gap-4">
                        <div className="bg-white p-3 rounded-full">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#1D3557]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm opacity-80">Appel non surtaxé</p>
                            <a href="tel:+33756935200" className="text-xl font-bold hover:text-[#FF8C00] transition-colors">
                                07 56 93 52 00
                            </a>
                        </div>
                    </div>

                    {/* Badges */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                        {[
                            "Dépannage immédiat",
                            "Devis gratuit",
                            "Électricien certifié",
                            "7j/7 - 24h/24"
                        ].map((item, index) => (
                            <div key={index} className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                                <FaCheck className="text-[#FF8C00]" />
                                <span className="text-sm">{item}</span>
                            </div>
                        ))}
                    </div>

                    {/* CTA */}
                    <Link href="/contact">
                        <Button
                            className="bg-[#FF8C00] hover:bg-[#e67e22] text-[#1D3557] text-lg py-5 px-8 flex items-center gap-3 font-bold transform hover:scale-105 transition-all duration-300 shadow-lg shadow-[#FF8C00]/30"
                        >
                            Demander un devis gratuit
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Bandeau décoratif */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-[#FF8C00] opacity-20"></div>
        </section>
    );
};

export default Hero;
