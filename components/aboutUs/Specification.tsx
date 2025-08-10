import { FaCheck } from "react-icons/fa";

const Specification = () => {
  return (
    <section className="py-16 container mx-auto px-4 bg-[#f8fafc]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-[#1D3557] mb-4">Nos compétences et certifications</h2>
        <p className="text-gray-700 mb-8">
          Nos techniciens sont formés aux dernières évolutions normatives (NF C15-100) et utilisent des matériels conformes aux standards français. Nous intervenons sur : diagnostics électriques, mise aux normes, rénovation de tableau, installation d’éclairages LED, domotique, bornes de recharge et protection contre les surtensions.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-semibold text-[#003049] mb-3">Sécurité & conformité</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2"><FaCheck className="text-[#FF8C00] mt-1" /> Diagnostic complet et rapport</li>
              <li className="flex items-start gap-2"><FaCheck className="text-[#FF8C00] mt-1" /> Remise aux normes NF C15-100</li>
              <li className="flex items-start gap-2"><FaCheck className="text-[#FF8C00] mt-1" /> Test d’isolement & mise à la terre</li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-semibold text-[#003049] mb-3">Installations & rénovations</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2"><FaCheck className="text-[#FF8C00] mt-1" /> Tableau électrique – remplacement & optimisation</li>
              <li className="flex items-start gap-2"><FaCheck className="text-[#FF8C00] mt-1" /> Éclairage intérieur et extérieur</li>
              <li className="flex items-start gap-2"><FaCheck className="text-[#FF8C00] mt-1" /> Solutions domotiques et scénarios</li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-semibold text-[#003049] mb-3">Énergies & mobilité</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2"><FaCheck className="text-[#FF8C00] mt-1" /> Bornes de recharge pour VE</li>
              <li className="flex items-start gap-2"><FaCheck className="text-[#FF8C00] mt-1" /> Installations photovoltaïques (en collaboration)</li>
              <li className="flex items-start gap-2"><FaCheck className="text-[#FF8C00] mt-1" /> Optimisation consommation</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Specification;
