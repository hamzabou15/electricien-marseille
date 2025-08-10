"use client";

import Image from "next/image";
import React, { useState } from "react";
import Link from "next/link";
import { MdLocalPhone } from "react-icons/md";
import { IoNewspaperOutline } from "react-icons/io5";
import { HiMenu, HiX } from "react-icons/hi";
import { servicesData } from "@/lib/data";

/**
 * Header redesign — palette harmonisée avec les pages "Marseille" / "À propos"
 * Palette utilisée :
 *  - Primary dark:  #1D3557
 *  - Primary light: #457B9D
 *  - Accent:         #FF8C00
 *  - Highlight:      #FFD600 (pour petites pastilles)
 *
 * Remplace simplement le Header existant par ce fichier.
 */

const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-transparent">
        <div className="max-w-[1300px] mx-auto flex items-center justify-between px-6 md:px-8 py-3">
          {/* Logo */}
          <Link href="/" aria-label="Accueil">
            <Image
              src="/images/logo-electricien-aixenprovences.webp"
              alt="Logo Électricien"
              width={160}
              height={50}
              priority
              className="h-[64px] object-contain"
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8 text-[#1D3557] font-semibold">
            <Link
              href="/"
              className="relative group py-2 text-sm"
            >
              Accueil
              <span className="absolute left-0 bottom-0 w-0 h-[3px] bg-[#FF8C00] transition-[width] group-hover:w-full"></span>
            </Link>

            <div className="relative group">
              <Link href={"/services"} className="flex items-center gap-1 py-2 text-sm">
                Services
                <svg
                  className="w-4 h-4 ml-1 stroke-[#1D3557] group-hover:stroke-[#FF8C00] transition-colors"
                  fill="none"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </Link>

              {/* Dropdown */}
              <ul className="absolute z-50 top-full left-0 mt-3 w-72 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all transform-gpu translate-y-1 group-hover:translate-y-0">
                <div className="rounded-lg overflow-hidden shadow-lg">
                  <div className="bg-white p-2 border-t-4 border-[#FF8C00]">
                    {servicesData.map((service, idx) => (
                      <li key={idx} className="">
                        <Link
                          href={`/services/${service.slug}`}
                          className="block px-4 py-2 rounded-md text-sm text-[#1D3557] hover:bg-[#FF8C00]/10 hover:text-[#1D3557] transition-colors"
                        >
                          {service.title}
                        </Link>
                      </li>
                    ))}
                  </div>
                </div>
              </ul>
            </div>

            <Link href="/projets" className="relative group py-2 text-sm">
              Projets
              <span className="absolute left-0 bottom-0 w-0 h-[3px] bg-[#FF8C00] transition-[width] group-hover:w-full"></span>
            </Link>

            <Link href="/a-propos" className="relative group py-2 text-sm">
              À propos
              <span className="absolute left-0 bottom-0 w-0 h-[3px] bg-[#FF8C00] transition-[width] group-hover:w-full"></span>
            </Link>

            <Link href="/contact" className="relative group py-2 text-sm">
              Contact
              <span className="absolute left-0 bottom-0 w-0 h-[3px] bg-[#FF8C00] transition-[width] group-hover:w-full"></span>
            </Link>
          </nav>

          {/* Right actions (desktop) */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+33756935200"
              aria-label="Appeler +33 7 56 93 52 00"
              className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-[#FF8C00]/10 transition-colors"
            >
              <span className="p-2 rounded-full bg-[#FF8C00] text-white inline-flex">
                <MdLocalPhone className="w-5 h-5" />
              </span>
              <span className="text-sm font-semibold text-[#1D3557]">+33 7 56 93 52 00</span>
            </a>

            <Link href="/contact" passHref>
              <button
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#1D3557] to-[#457B9D] hover:brightness-95 text-white py-2 px-4 rounded-md font-semibold shadow-sm transition-transform transform hover:-translate-y-[1px]"
                aria-label="Demander un devis"
              >
                <IoNewspaperOutline size={18} />
                Devis
              </button>
            </Link>
          </div>

          {/* Mobile burger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            className="lg:hidden text-2xl text-[#1D3557] p-2 rounded-md"
          >
            {mobileOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="px-6 py-6 flex items-center justify-between border-b border-[#f1f5f9]">
          <Link href="/" onClick={() => setMobileOpen(false)} aria-label="Accueil">
            <Image src="/images/logo-electricien-aixenprovences.webp" alt="Logo" width={150} height={40} />
          </Link>
          <button onClick={() => setMobileOpen(false)} className="text-xl text-[#1D3557]">
            <HiX />
          </button>
        </div>

        <nav className="px-6 py-6 flex flex-col gap-4 text-[#1D3557] font-semibold">
          <Link href="/" onClick={() => setMobileOpen(false)} className="py-2 text-lg hover:text-[#FF8C00]">
            Accueil
          </Link>

          <div>
            <button
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              aria-expanded={mobileServicesOpen}
              className="w-full flex items-center justify-between py-2 text-lg hover:text-[#FF8C00]"
            >
              Services
              <svg
                className={`w-5 h-5 stroke-[#1D3557] ${mobileServicesOpen ? "rotate-180 stroke-[#FF8C00]" : ""} transition-transform`}
                fill="none"
                strokeWidth={2}
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {mobileServicesOpen && (
              <ul className="mt-2 pl-4 flex flex-col gap-2 border-l-4 border-[#FF8C00]">
                {servicesData.map((s, i) => (
                  <li key={i}>
                    <Link
                      href={`/services/${s.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 text-[#1D3557] hover:text-[#FF8C00]"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <Link href="/projets" onClick={() => setMobileOpen(false)} className="py-2 text-lg hover:text-[#FF8C00]">
            Projets
          </Link>
          <Link href="/a-propos" onClick={() => setMobileOpen(false)} className="py-2 text-lg hover:text-[#FF8C00]">
            À propos
          </Link>
          <Link href="/contact" onClick={() => setMobileOpen(false)} className="py-2 text-lg hover:text-[#FF8C00]">
            Contact
          </Link>

          <a
            href="tel:+33756935200"
            className="mt-4 flex items-center gap-3 font-semibold text-[#1D3557]"
            onClick={() => setMobileOpen(false)}
          >
            <span className="p-2 rounded-full bg-[#FF8C00] text-white inline-flex">
              <MdLocalPhone className="w-5 h-5" />
            </span>
            +33 7 56 93 52 00
          </a>

          <Link href="/contact" passHref>
            <button
              onClick={() => setMobileOpen(false)}
              className="mt-4 w-full bg-gradient-to-r from-[#1D3557] to-[#457B9D] text-white py-3 rounded-md font-semibold"
            >
              <IoNewspaperOutline className="inline-block mr-2" />
              Devis
            </button>
          </Link>
        </nav>
      </div>

      {/* Overlay for mobile drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
};

export default Header;
