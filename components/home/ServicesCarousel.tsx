'use client';

import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from 'next/image';
import { FaBolt, FaPlug, FaHome, FaTools } from 'react-icons/fa';

const ServicesCarousel = () => {
  const services = [
    {
      icon: <FaBolt className="text-3xl text-[#FF8C00]" />,
      title: "Dépannage électrique urgent",
      description: "Intervention rapide 24h/24 pour coupures, courts-circuits et pannes électriques à Marseille",
      image: "/images/depannage-urgence-marseille.webp",
      keywords: ["urgence électricité", "dépannage électrique", "panne courant Marseille"]
    },
    {
      icon: <FaPlug className="text-3xl text-[#FF8C00]" />,
      title: "Mise aux normes NF C15-100",
      description: "Remise en conformité de votre installation électrique pour une sécurité optimale à Marseille",
      image: "/images/mise-aux-normes-marseille.webp",
      keywords: ["norme électrique", "mise aux normes", "conformité électricité Marseille"]
    },
    {
      icon: <FaHome className="text-3xl text-[#FF8C00]" />,
      title: "Rénovation électrique",
      description: "Modernisation complète de votre installation électrique pour plus de confort et d'efficacité à Marseille",
      image: "/images/renovation-electrique-marseille.webp",
      keywords: ["rénovation électrique", "remise à neuf", "électricité neuve"]
    },
    {
      icon: <FaTools className="text-3xl text-[#FF8C00]" />,
      title: "Tableau électrique",
      description: "Installation et remplacement de tableau électrique à Marseille",
      image: "/images/tableau-electrique-marseille.webp",
      keywords: ["tableau électrique", "disjoncteur", "électricien Marseille"]
    }
  ];

  return (
    <section 
      className="w-full py-16 bg-[#F5F7FA]"
      id="services-carousel"
      aria-label="Carrousel de nos services d&apos;électricien à Marseille"
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-[#1D3557] uppercase tracking-[4px] mb-4">
            Nos Réalisations
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1D3557] mb-6">
            Exemples de nos travaux à <span className="text-[#FF8C00]">Marseille</span>
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Découvrez nos interventions d&apos;électricien dans le secteur de Marseille
          </p>
        </div>

        <Carousel 
          opts={{ align: "start", loop: true }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent>
            {services.map((service, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-2">
                  <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <div className="relative h-60">
                      <Image
                        src={service.image}
                        alt={`Service d&apos;électricien: ${service.title} à Marseille`}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        {service.icon}
                        <h3 className="text-xl font-bold text-[#1D3557]">{service.title}</h3>
                      </div>
                      <p className="text-gray-600 mb-4">{service.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {service.keywords.map((keyword, i) => (
                          <span key={i} className="bg-[#1D3557]/10 text-[#1D3557] text-xs px-3 py-1 rounded-full">
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2" />
          <CarouselNext className="right-2" />
        </Carousel>
      </div>
    </section>
  );
};

export default ServicesCarousel;
