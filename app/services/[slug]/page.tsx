import React from "react";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { notFound } from "next/navigation";
import { servicesData } from "@/lib/data";
import { FaCheckCircle, FaShareAlt } from "react-icons/fa";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

/* ---------------- helpers (génération contenu long, FAQ, JSON-LD) ---------------- */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function buildLongContent(service: any) {
  const { title, location, description, benefits, serviceBenefitsDescription1, serviceBenefitsDescription2 } = service;
  const paragraphs: string[] = [];

  paragraphs.push(
    `<p><strong>${title}</strong> — ${description} Nous intervenons principalement à ${location}. Notre équipe d'électriciens expérimentés combine rapidité d'intervention, respect des normes et souci du détail afin de garantir votre sécurité et la pérennité de votre installation.</p>`
  );

  paragraphs.push(
    `<p>Nos interventions s'adaptent à tous les contextes : urgence en centre-ville de Marseille, intervention programmée en résidence, ou chantier de rénovation dans une villa périphérique. Particuliers, syndics, commerçants ou gestionnaires immobiliers : nous appliquons une méthodologie éprouvée : diagnostic complet, solution adaptée, devis transparent, exécution propre et contrôle final. Nous utilisons des matériels conformes aux normes françaises et des composants de marques reconnues.</p>`
  );

  paragraphs.push(
    `<p><strong>Ce que vous gagnez :</strong> sécurité, tranquillité, suivi et traçabilité. Chaque intervention est documentée (photos, schéma, liste des pièces), facilitant la revente et les démarches auprès des assureurs. Un compte-rendu et, si nécessaire, une attestation de conformité sont remis au client.</p>`
  );

  paragraphs.push(
    `<p><strong>Processus d'intervention :</strong> Lors de votre appel, nous collectons les informations essentielles (symptômes, adresse, urgence). Après un premier diagnostic téléphonique, nous nous déplaçons si besoin. Sur place : mesures (test d'isolement, contrôle des différentiel, vérification du tableau), proposition de la solution la plus sûre et la plus économique, puis exécution et test final — le tout conforme à la norme NF C15-100 lorsque nécessaire.</p>`
  );

  paragraphs.push(
    `<p><strong>Exemples concrets :</strong> remplacement d'un disjoncteur qui saute après branchement d'un appareil électroménager ; rénovation complète de tableau dans un appartement ancien du centre ; installation d'une borne de recharge sur maison individuelle ; mise en conformité pour vente ou location. Nous adaptons protections et préconisations à chaque cas.</p>`
  );

  if (Array.isArray(benefits) && benefits.length) {
    paragraphs.push(`<p><strong>Avantages et points forts :</strong></p>`);
    paragraphs.push(`<ul>${benefits.map((b: string) => `<li>${b}</li>`).join("")}</ul>`);
  }

  if (serviceBenefitsDescription1) paragraphs.push(`<p>${serviceBenefitsDescription1}</p>`);
  if (serviceBenefitsDescription2) paragraphs.push(`<p>${serviceBenefitsDescription2}</p>`);

  paragraphs.push(
    `<p>Pour un diagnostic ou une intervention, appelez-nous au <strong>07 56 93 52 00</strong>. Notre objectif : une intervention rapide, propre et conforme. Nous intervenons à Marseille et dans la métropole pour répondre à vos besoins électriques avec professionnalisme et transparence.</p>`
  );

  return paragraphs.join("\n\n");
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function buildFaq(service: any) {
  const qas: { question: string; answer: string }[] = [
    {
      question: `Quels sont les délais d'intervention pour ${service.title.toLowerCase()} ?`,
      answer: `Pour les urgences, nous visons 30–60 minutes en centre de Marseille (selon circulation). Les interventions programmées sont planifiées sous 24–48 heures.`
    },
    {
      question: `Proposez-vous un devis pour ${service.title.toLowerCase()} ?`,
      answer: `Oui : un devis détaillé est fourni avant toute intervention non urgente. En dépannage, un tarif clair est remis après diagnostic sur place.`
    },
    {
      question: `Le travail est-il garanti ?`,
      answer: `Toutes les interventions sont couvertes par une garantie sur la main-d'œuvre ; les pièces bénéficient de la garantie fabricant lorsque applicable.`
    },
    {
      question: `Quelles marques utilisez-vous ?`,
      answer: `Nous utilisons des marques reconnues (Legrand, Schneider, Hager...) et des composants conformes à la NF C15-100.`
    },
    {
      question: `Intervenez-vous pour copropriétés et commerces ?`,
      answer: `Oui — audits, remises aux normes et contrats de maintenance dédiés aux copropriétés, commerces et locaux pro.`
    },
    {
      question: `Comment prévenez-vous les risques après intervention ?`,
      answer: `Nous réalisons des tests finaux (isolement, différentiel), fournissons un rapport et des recommandations de maintenance.`
    }
  ];

  if (service.slug?.includes("borne") || service.slug?.includes("domotique")) {
    qas.unshift({
      question: "Votre installation est-elle compatible avec ma voiture électrique ?",
      answer: "Nous réalisons une étude de compatibilité sur site, proposons la borne adaptée (puissance, type de prise) et prenons en charge les démarches de raccordement si nécessaire."
    });
  }

  return qas;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function buildJsonLd(service: any, faqList: any[]) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const serviceLd: any = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": service.title,
    "provider": {
      "@type": "Organization",
      "name": "SOS Électricien Marseille Expert",
      "url": "https://electricienmarseille-expert.fr",
      "telephone": "+33756935200"
    },
    "areaServed": {
      "@type": "City",
      "name": "Marseille"
    },
    "description": service.description,
    "image": service.image || "/images/og-image-marseille.jpg",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Prestations",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": service.title
          }
        }
      ]
    }
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    "mainEntity": faqList.map((fq: any) => ({
      "@type": "Question",
      "name": fq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": fq.answer
      }
    }))
  };

  return { serviceLd, faqLd };
}

/* ---------------- generateMetadata (optionnel mais utile) ---------------- */
export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = servicesData.find((p) => p.slug === slug);
  if (!service) {
    return {
      title: "Service introuvable - Électricien Marseille",
      description: "Le service demandé est introuvable."
    };
  }

  return {
    title: `${service.title} | Électricien Marseille`,
    description: service.description,
    keywords: service.keywords,
    openGraph: {
      title: `${service.title} | Électricien Marseille`,
      description: service.description,
      images: [{ url: service.image || "/images/og-image-marseille.jpg", width: 1200, height: 630, alt: service.title }]
    }
  };
}

/* ---------------- composant page ---------------- */
export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = servicesData.find((p) => p.slug === slug);

  if (!service) return notFound();

  // génération du contenu/FAQ/JSON-LD (corrigé : c'était bien ce qui manquait)
  const longContentHtml = buildLongContent(service);
  const faqs = buildFaq(service);
  const { serviceLd, faqLd } = buildJsonLd(service, faqs);

  return (
    <section className="w-full py-12 bg-white px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-[#1D3557]">Accueil</Link>
          <span className="mx-2">/</span>
          <Link href="/services" className="hover:text-[#1D3557]">Services</Link>
          <span className="mx-2">/</span>
          <span className="text-[#1D3557] font-medium">{service.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main */}
          <div className="lg:col-span-2 space-y-8">
            <div className="rounded-xl overflow-hidden shadow-md">
              <Image
                src={service.image}
                alt={service.title}
                width={1200}
                height={600}
                className="w-full object-cover h-[420px]"
                priority
              />
            </div>

            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-[#1D3557] mb-4">{service.title}</h1>

              <p className="text-base text-[#2E2937] leading-relaxed mb-6">{service.description}</p>

              <h2 className="text-2xl font-bold text-[#1D3557] mb-4 border-b border-[#FF8C00] pb-2">Pourquoi nous choisir ?</h2>

              <ul className="space-y-4">
                {service.benefits.map((item: string, idx: number) => (
                  <li key={idx} className="flex items-start">
                    <FaCheckCircle className="text-[#FF8C00] mt-1 mr-3 flex-shrink-0" />
                    <span className="text-[#2E2937]">{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="text-2xl font-bold text-[#1D3557] mt-8 mb-4 border-b border-[#FF8C00] pb-2">Détails & avantages</h2>

              <div className="prose max-w-none text-[#2E2937]">
                <div dangerouslySetInnerHTML={{ __html: longContentHtml }} />
              </div>

              {/* Exemples / cas clients */}
              <div className="mt-8">
                <h3 className="text-xl font-semibold text-[#1D3557] mb-3">Exemples d&apos;interventions récentes</h3>
                <ul className="list-disc ml-5 text-[#2E2937] space-y-2">
                  <li><strong>Remplacement de tableau</strong> dans un appartement historique du centre — installation d&apos;un tableau modulaire et tests complets.</li>
                  <li><strong>Dépannage en urgence</strong> suite à court-circuit provoqué par prise défectueuse — réparation et prévention (conseils et remplacement de pièces).</li>
                  <li><strong>Installation borne de recharge</strong> pour VE sur maison individuelle — étude de puissance et raccordement sécurisé.</li>
                </ul>
              </div>

              {/* FAQ visible */}
              <div className="mt-10 bg-[linear-gradient(180deg,#f7fbff_0%,#f0f7ff_100%)] p-6 rounded-xl border border-[#e6f0fb]">
                <h3 className="text-2xl font-bold text-[#1D3557] mb-4">Questions fréquentes</h3>
                <div className="space-y-4">
                  {faqs.map((fq, i) => (
                    <details key={i} className="bg-white rounded-lg p-4 border border-[#e9f6ff]">
                      <summary className="font-semibold text-[#1D3557] cursor-pointer">{fq.question}</summary>
                      <p className="mt-3 text-[#2E2937]">{fq.answer}</p>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="bg-[linear-gradient(180deg,#fbfdff_0%,#f8fbff_100%)] p-6 rounded-xl border border-[#e6eef8] shadow-sm">
              <h2 className="text-xl font-bold text-[#1D3557] mb-4 pb-2 border-b border-[#FF8C00]">Informations rapides</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-[#003049]">Service :</h3>
                  <p className="text-[#2E2937]">{service.title}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-[#003049]">Zone d’intervention :</h3>
                  <p className="text-[#2E2937]">{service.location}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-[#003049]">Durée indicative :</h3>
                  <p className="text-[#2E2937]">Variable selon intervention (dépannage rapide : 30–90 min, travaux : 1 journée à plusieurs jours)</p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#e6eef8]">
                <button className="flex items-center gap-2 text-[#1D3557] font-medium hover:text-[#457B9D]">
                  <FaShareAlt className="text-xl" />
                  <span>Partager ce service</span>
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#1D3557] to-[#457B9D] p-6 rounded-xl text-white">
              <h2 className="text-xl font-bold mb-4">Besoin d’une intervention ?</h2>
              <p className="mb-6 text-white/90">Intervention rapide sur Marseille — devis gratuit et déplacement non surtaxé.</p>

              <div className="space-y-3">
                <Link href="/contact" className="block w-full bg-[#FF8C00] hover:bg-[#e67e22] text-[#1D3557] text-center py-3 px-4 rounded-lg font-bold transition-colors">Demander un devis</Link>
                <a href="tel:+33756935200" className="block w-full bg-white/10 hover:bg-white/20 text-center py-3 px-4 rounded-lg font-bold transition-colors">07 56 93 52 00</a>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* JSON-LD : Service + FAQ pour rich results */}
      <Script
        id={`ld-json-service-${service.slug}`}
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }}
      />
      <Script
        id={`ld-json-faq-${service.slug}`}
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
    </section>
  );
}
