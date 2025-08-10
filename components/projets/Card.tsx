// components/projets/ElectricianCard.tsx
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight } from "react-icons/fa";

interface ElectricianCardProps {
  image: string;
  title: string;
  subtitle: string;
  slug: string;
}

export default function ElectricianCard({ image, title, subtitle, slug }: ElectricianCardProps) {
  const url = `/projets/${slug}`;

  return (
    <article
      itemScope
      itemType="https://schema.org/Project"
      aria-label={`Projet : ${title} — ${subtitle} (Marseille)`}
      className="relative w-full h-[400px] overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all"
      role="article"
    >
      {/* Microdata: URL + keywords */}
      <meta itemProp="url" content={url} />
      <meta itemProp="keywords" content={`électricien Marseille, projet électrique Marseille, ${title}`} />
      {/* Place (local targeting Marseille) */}
      <div itemProp="location" itemScope itemType="https://schema.org/Place" className="hidden">
        <meta itemProp="name" content="Marseille" />
      </div>

      <Link
        href={url}
        aria-label={`Voir le projet: ${title}`}
        title={title}
        className="absolute inset-0 group focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FF8C00]/30 rounded-xl"
      >
        {/* Image with zoom */}
        <div className="absolute inset-0">
          <Image
            src={image}
            alt={`Projet électrique: ${title} à ${subtitle} — Marseille`}
            itemProp="image"
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            priority={false}
          />
        </div>

        {/* Dark overlay using Marseille gradient colors */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1D3557]/85 via-[#457B9D]/60 to-transparent" />

        {/* Bottom content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white transition-transform duration-300 group-hover:-translate-y-2">
          <h3 itemProp="name" className="text-xl font-bold mb-1 leading-tight">
            {title}
          </h3>

          <p itemProp="description" className="text-sm mb-4 text-white/90">
            {subtitle}
          </p>

          <div className="flex items-center font-medium text-white">
            <span className="mr-3 inline-flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#FF8C00] text-[#1D3557] text-sm font-bold">Marseille</span>
              <span className="hidden sm:inline">Voir le projet</span>
            </span>
            <FaArrowRight className="transition-transform group-hover:translate-x-1 text-[#FF8C00]" />
          </div>
        </div>
      </Link>
    </article>
  );
}
