import Image from "next/image";

const AboutSince = () => {
  return (
    <section className="py-16 container mx-auto px-4 bg-white">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold text-[#1D3557] mb-4">Notre histoire à Marseille</h2>

          <p className="text-gray-700 mb-4">
            Fondée par des artisans du sud, notre entreprise a grandi avec Marseille. Depuis nos premiers dépannages au Vieux-Port jusqu&apos;aux projets d&apos;éclairage pour des commerces de La Joliette, nous avons toujours privilégié la réactivité, la transparence et la qualité d&apos;exécution.
          </p>

          <p className="text-gray-700 mb-4">
            Nous intervenons chaque jour dans les quartiers qui font vivre la ville : Castellane, Prado, La Capelette, Saint-Barnabé et Le Rouet. Cette connaissance fine des quartiers nous permet d&apos;optimiser nos trajets et de minimiser le délai d&apos;intervention.
          </p>

          <h3 className="text-xl font-semibold mt-6">Valeurs</h3>
          <ul className="list-disc ml-5 text-gray-700 mt-2">
            <li>Proximité et disponibilité</li>
            <li>Transparence des prix</li>
            <li>Respect des normes et sécurité</li>
          </ul>
        </div>

        <div className="relative">
          <Image src="/images/equipe-marseille.webp" alt="Équipe électriciens Marseille" width={700} height={600} className="rounded-lg" />
          <div className="absolute -bottom-6 -right-6 bg-[#FF8C00] text-[#1D3557] px-5 py-3 rounded-lg font-bold shadow">
            Depuis 2003 — Au service des Marseillais
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSince;
