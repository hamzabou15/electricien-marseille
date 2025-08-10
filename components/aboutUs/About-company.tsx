import Image from "next/image";
import { FaCheck } from "react-icons/fa";

const AboutCompany = () => {
  return (
    <section className="py-16 container mx-auto px-4">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold text-[#1D3557] mb-4">Une équipe d&apos;électriciens professionnels à Marseille</h2>

          <p className="text-lg text-gray-700 mb-4">
            Nous sommes une entreprise d&apos;électricité locale implantée à Marseille, spécialisée dans le <strong>dépannage électrique d&apos;urgence</strong>, la <strong>mise aux normes NF C15-100</strong> et les installations électriques pour particuliers et professionnels.
          </p>

          <h3 className="text-xl font-semibold text-[#1D3557] mt-6 mb-2">Pourquoi choisir notre équipe ?</h3>
          <ul className="grid grid-cols-1 gap-3 text-gray-700">
            <li className="flex items-start gap-3"><FaCheck className="text-[#FF8C00] mt-1" /> Intervention rapide en moins de 30 minutes* dans Marseille centre.</li>
            <li className="flex items-start gap-3"><FaCheck className="text-[#FF8C00] mt-1" /> Devis gratuit, détaillé et sans surprise.</li>
            <li className="flex items-start gap-3"><FaCheck className="text-[#FF8C00] mt-1" /> Électriciens certifiés et assurés, respect des normes françaises.</li>
            <li className="flex items-start gap-3"><FaCheck className="text-[#FF8C00] mt-1" /> Garantie sur les interventions et matériaux.</li>
          </ul>

          <p className="mt-6 text-gray-700 leading-relaxed">
            Notre savoir-faire couvre les pannes électriques courantes (coupure, disjonction répétée, court-circuit), le remplacement ou la rénovation de tableaux électriques, la pose de prises et interrupteurs, l&apos;installation d&apos;éclairages LED, et les solutions domotiques. Nous travaillons également avec des copropriétés, commerces et petits industriels pour la maintenance préventive et la mise en conformité.
          </p>

          <div className="mt-8">
            <a href="tel:+33756935200" className="inline-block bg-[#FF8C00] text-[#1D3557] px-6 py-3 rounded-full font-bold shadow">
              Appel immédiat — 07 56 93 52 00
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Image src="/images/electricien-marseille-1.webp" alt="Intervention électricien Marseille" width={600} height={400} className="rounded-lg object-cover" />
          <Image src="/images/electricien-marseille-2.webp" alt="Mise aux normes électrique Marseille" width={600} height={400} className="rounded-lg object-cover" />
        </div>
      </div>
    </section>
  );
};

export default AboutCompany;
