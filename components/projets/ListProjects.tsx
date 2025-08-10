// components/projets/ListProjects.tsx
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Script from 'next/script';
import { FaArrowRight } from 'react-icons/fa';
import { listItems } from '@/lib/projetcs';

const buildJsonLd = (items: typeof listItems) => {
  const itemList = items.map((it, idx) => ({
    "@type": "ListItem",
    "position": idx + 1,
    "url": `https://electricienmarseille-expert.fr/projets/${it.slug}`,
    "name": it.title,
    "description": it.subtitle,
    "image": it.image,
    "location": {
      "@type": "Place",
      "name": it.location || "Marseille "
    }
  }));

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Projets électriques - Marseille",
    "description": "Galerie de réalisations : installations électriques, rénovations de tableaux, mises aux normes et dépannages réalisés à Marseille .",
    "numberOfItems": items.length,
    "itemListElement": itemList,
    "areaServed": {
      "@type": "City",
      "name": "Marseille"
    }
  };
};

const ListProjects: React.FC = () => {
  const jsonLd = buildJsonLd(listItems);

  return (
    <section
      aria-label="Nos projets d'électricité réalisés à et Marseille"
      className="w-full py-16 px-4 xl:max-w-[1300px] xl:mx-auto"
      itemScope
      itemType="https://schema.org/ItemList"
    >
      {/* JSON-LD structured data for SEO (Marseille focus) */}
      <Script
        id="projects-itemlist-jsonld"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="text-center mb-16">
        <span className="inline-block px-4 py-2 bg-[#1D3557] text-white text-sm font-bold rounded-full mb-4">
          RÉALISATIONS
        </span>

        <h1 className="text-4xl md:text-5xl font-extrabold text-[#1D3557] mb-6">
          Projets Électriques à <span className="text-[#FF8C00]">Marseille</span>
        </h1>

        <p className="text-lg text-[#2E2937] max-w-3xl mx-auto">
          Exemples concrets d&apos;installations, mises aux normes NF C15-100, rénovations de tableaux et dépannages d&apos;urgence réalisés dans les quartiers dynamiques de Marseille (Vieux-Port, La Joliette, Prado, Castellane) et le Pays d&apos;Aix.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        {listItems.map((item: any, idx: number) => (
          <article
            key={item.slug}
            itemScope
            itemType="https://schema.org/Project"
            itemProp="itemListElement"
            aria-label={`Projet ${idx + 1} : ${item.title}`}
          >
            <Link
              href={`/projets/${item.slug}`}
              aria-label={`Voir le projet: ${item.title}`}
              className="group block bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all h-full focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FF8C00]/30"
            >
              <div className="relative h-64">
                <Image
                  src={item.image}
                  alt={`${item.title} - ${item.location}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute bottom-4 left-4 bg-[#FF8C00] text-[#1D3557] px-3 py-1 rounded-full text-sm font-bold shadow">
                  {item.category}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h2 itemProp="name" className="text-xl font-bold text-[#1D3557] mb-2">{item.title}</h2>
                <p className="text-[#1D3557] mb-3 font-medium">{item.subtitle}</p>

                <p itemProp="description" className="text-gray-700 mb-6 line-clamp-3">
                  {item.description}
                </p>

                <div className="mt-auto flex justify-between items-center">
                  <span className="text-[#1D3557] font-medium group-hover:underline">Voir le projet</span>
                  <FaArrowRight className="text-[#FF8C00] transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>

      <div className="mt-20 rounded-2xl p-10 text-center" style={{ background: 'linear-gradient(90deg,#1D3557 0%, #457B9D 100%)' }}>
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
          Un projet électrique à Marseille ?
        </h3>
        <p className="text-white/90 mb-8 max-w-2xl mx-auto text-lg">
          Études personnalisées, installations conformes NF C15-100, rénovation de tableaux et dépannage 24/7 — notre équipe intervient rapidement dans tous les quartiers de Marseille.
        </p>

        <div className="flex justify-center gap-4 flex-wrap">
          <a
            href="/contact"
            className="bg-[#FF8C00] hover:bg-[#ff9a3b] text-[#1D3557] font-bold py-3 px-8 rounded-lg text-lg transition-colors shadow"
            aria-label="Demander un devis"
          >
            Demander un devis
          </a>
          <a
            href="tel:+33756935200"
            className="bg-white/10 hover:bg-white/20 text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors"
            aria-label="Appeler 07 56 93 52 00"
          >
            07 56 93 52 00
          </a>
        </div>
      </div>
    </section>
  );
};

export default ListProjects;
