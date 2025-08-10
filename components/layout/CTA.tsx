// components/layout/CTA.tsx
"use client";

import React from "react";
import Link from "next/link";
import { Button } from "../ui/button";
import { MdLocalPhone } from "react-icons/md";
import { IoNewspaperOutline } from "react-icons/io5";

const CTA: React.FC = () => {
  return (
    <div className="fixed right-6 bottom-20 z-50 flex flex-col items-end gap-4 max-md:right-4 max-md:left-4 max-md:bottom-4">
      {/* Téléphone flottant */}
      <Button
        asChild
        className="group flex items-center gap-3 py-7 px-4 rounded-lg shadow-lg
                   bg-gradient-to-r from-[#1D3557] to-[#457B9D] hover:from-[#17304f] hover:to-[#3f6f85]
                   transition-transform transform hover:-translate-y-0.5"
      >
        <a
          href="tel:+33756935200"
          aria-label="Appeler Électricien Marseille - 07 56 93 52 00"
          className="flex items-center gap-3"
        >
          <span className="p-2 rounded-md bg-[#FFD600] inline-flex">
            <MdLocalPhone className="w-5 h-5 text-[#1D3557]" />
          </span>
          <div className="text-left">
            <div className="font-bold text-2xl text-white">07 56 93 52 00</div>
            <div className="text-[11px] text-white/70">Dépannage Marseille 24/7</div>
          </div>
        </a>
      </Button>

      {/* Devis - bouton secondaire */}
      <Link href="/contact" aria-label="Demander un devis - Électricien Marseille" passHref>
        <Button
          asChild
          className="group flex items-center gap-3 py-7 px-10 W-full rounded-lg shadow-md
                     bg-[#FF8C00] hover:bg-[#e67600] transition-colors"
        >
          <a className="flex items-center gap-5">
            <IoNewspaperOutline className="w-10 h-10 text-[80px] text-[#1D3557]" />
            <div className="text-left">
              <div className="font-semibold text-xl text-[#1D3557]">Demander un devis</div>
              <div className="text-[12px] text-[#1D3557]/80">Intervention rapide — Marseille</div>
            </div>
          </a>
        </Button>
      </Link>
    </div>
  );
};

export default CTA;
