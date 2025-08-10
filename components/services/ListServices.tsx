import Link from 'next/link';
import Image from 'next/image';
import { servicesData } from '@/lib/data';

const ListServices = () => {
  return (
    <section id="services-list" aria-label="Liste de nos services" className="py-16 bg-[#f8fafc]">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-[#1D3557]">Nos prestations à Marseille</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-3">
            Cliquez sur chaque service pour une fiche complète et les questions fréquentes — pages détaillées pour le SEO local.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="block bg-white rounded-2xl shadow hover:shadow-xl transition transform hover:-translate-y-1">
              <div className="relative h-44 rounded-t-2xl overflow-hidden">
                <Image src={s.image} alt={s.title} fill className="object-cover" />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-[#1D3557]">{s.title}</h3>
                <p className="text-gray-600 mt-3 line-clamp-4">{s.description}</p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.benefits?.slice(0,3).map((b, i) => (
                    <li key={i} className="text-sm bg-[#fff7ed] text-[#1D3557] px-3 py-1 rounded-full">{b}</li>
                  ))}
                </ul>

                <div className="mt-6">
                  <span className="text-sm font-semibold text-[#FF8C00]">En savoir plus →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ListServices;
