const AboutStats = () => {
  const stats = [
    { value: "15+", label: "Années d'expérience" },
    { value: "4.9/5", label: "Note moyenne Google" },
    { value: "30 min", label: "Délai moyen d'intervention" },
    { value: "3 500+", label: "Interventions réalisées" },
  ];

  return (
    <section className="py-16 container mx-auto px-4">
      <div className="grid md:grid-cols-4 gap-8 text-center">
        {stats.map((s, i) => (
          <div key={i} className="bg-white rounded-lg p-6 shadow">
            <div className="text-4xl font-bold text-[#FF8C00]">{s.value}</div>
            <div className="mt-2 text-gray-700">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutStats;
