// components/layout/Footer.tsx
import React from "react";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import Link from "next/link";
import Script from "next/script";

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-gradient-to-b from-[#1D3557] to-[#457B9D] text-white pt-12 pb-8">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Présentation */}
        <div>
          <h3 className="text-2xl font-bold mb-3 text-[#FF8C00]">SOS Électricien</h3>
          <p className="text-white/90 mb-4">
            Électricien à Marseille & Aix-en-Provence — dépannage 24/7, mise aux normes NF C15-100,
            installation et rénovation. 22 ans d&apos;expérience locale, interventions rapides et devis clairs.
          </p>

          <div className="flex gap-3">
            <a
              href="#"
              aria-label="Facebook"
              className="p-3 rounded-full bg-[#FF8C00] text-[#1D3557] hover:brightness-95 transition-colors"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="p-3 rounded-full bg-[#FF8C00] text-[#1D3557] hover:brightness-95 transition-colors"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="p-3 rounded-full bg-[#FF8C00] text-[#1D3557] hover:brightness-95 transition-colors"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Services (SEO anchor words) */}
        <div>
          <h4 className="text-xl font-bold mb-4 border-b border-[#FF8C00] pb-2">Services</h4>
          <ul className="space-y-2 text-sm text-white/90">
            <li>
              <Link href="/services/depannage-electrique-urgence-aix-en-provence" className="hover:text-[#FF8C00]">
                Dépannage électrique Marseille
              </Link>
            </li>
            <li>
              <Link href="/services/mise-aux-normes-electrique-aix-en-provence" className="hover:text-[#FF8C00]">
                Mise aux normes NFC 15-100
              </Link>
            </li>
            <li>
              <Link href="/services/installation-tableaux-electriques-aix-en-provence" className="hover:text-[#FF8C00]">
                Tableau électrique & Linky
              </Link>
            </li>
            <li>
              <Link href="/services/eclairage-exterieur-jardin-aix-en-provence" className="hover:text-[#FF8C00]">
                Éclairage extérieur LED
              </Link>
            </li>
            <li>
              <Link href="/services/borne-domotique-aix-en-provence" className="hover:text-[#FF8C00]">
                Bornes de recharge & domotique
              </Link>
            </li>
          </ul>
        </div>

        {/* Zones d'intervention (Marseille-focused) */}
        <div>
          <h4 className="text-xl font-bold mb-4 border-b border-[#FF8C00] pb-2">Zones d&apos;intervention</h4>
          <ul className="space-y-2 text-sm text-white/90">
            <li className="flex items-center gap-2"><FaMapMarkerAlt className="text-[#FF8C00]" /> Marseille centre (Vieux-Port, Le Panier)</li>
            <li className="flex items-center gap-2"><FaMapMarkerAlt className="text-[#FF8C00]" /> La Joliette & Prado</li>
            <li className="flex items-center gap-2"><FaMapMarkerAlt className="text-[#FF8C00]" /> Castellane & Lodi</li>
            <li className="flex items-center gap-2"><FaMapMarkerAlt className="text-[#FF8C00]" /> Aix-en-Provence (Pays d&apos;Aix)</li>
            <li className="flex items-center gap-2"><FaMapMarkerAlt className="text-[#FF8C00]" /> Vitrolles, Gardanne</li>
          </ul>
        </div>

        {/* Contact rapide */}
        <div>
          <h4 className="text-xl font-bold mb-4 border-b border-[#FF8C00] pb-2">Contact</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <FaPhone className="text-[#FF8C00] mt-1" />
              <div>
                <p className="font-semibold">Téléphone</p>
                <a href="tel:+33756935200" className="hover:text-[#FF8C00]">07 56 93 52 00</a>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <FaEnvelope className="text-[#FF8C00] mt-1" />
              <div>
                <p className="font-semibold">Email</p>
                <a href="mailto:contact@electricien-marseille-expert.fr" className="hover:text-[#FF8C00]">contact@electricien-marseille-expert.fr</a>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <FaClock className="text-[#FF8C00] mt-1" />
              <div>
                <p className="font-semibold">Horaires</p>
                <p>24h/24 - 7j/7 (dépannages et interventions urgentes)</p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-[#FF8C00] mt-1" />
              <div>
                <p className="font-semibold">Adresse</p>
                <address className="not-italic">10 Rue Saint-Ferréol, 13001 Marseille</address>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Bas de page */}
      <div className="max-w-6xl mx-auto px-6 mt-12 pt-6 border-t border-[#457B9D]/30 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-white/80 text-sm">
          &copy; {new Date().getFullYear()} SOS Électricien Marseille — Dépannage et installations électriques. Tous droits réservés.
        </p>

        <div className="flex gap-6">
          <Link href="/mentions-legales" className="text-white/70 hover:text-white text-sm">Mentions légales</Link>
          <Link href="/politique-confidentialite" className="text-white/70 hover:text-white text-sm">Politique de confidentialité</Link>
          <Link href="/cgv" className="text-white/70 hover:text-white text-sm">CGV</Link>
        </div>
      </div>

      {/* JSON-LD LocalBusiness (aide le SEO local pour Marseille) */}
      <Script id="ld-json-localbusiness" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "SOS Électricien Marseille",
          "description": "Électricien Marseille - dépannage électrique 24/7, mise aux normes NF C15-100, installation de tableaux et bornes de recharge.",
          "url": "https://electricienmarseille-expert.fr",
          "telephone": "+33756935200",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "10 Rue Saint-Ferréol",
            "addressLocality": "Marseille",
            "postalCode": "13001",
            "addressCountry": "FR"
          },
          "areaServed": {
            "@type": "City",
            "name": "Marseille"
          },
          "openingHours": "24/7",
          "sameAs": [
            "https://www.facebook.com/",
            "https://www.instagram.com/"
          ]
        })}
      </Script>
    </footer>
  );
};

export default Footer;
