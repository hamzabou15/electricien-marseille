import Image from "next/image";

const Companies = () => {
  return (
    <section className="py-12 container mx-auto px-4">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <Image src="/images/partners_01.png" alt="Partenaire 1" width={140} height={80} />
        <Image src="/images/partners_02.png" alt="Partenaire 2" width={140} height={80} />
        <Image src="/images/partners_03.png" alt="Partenaire 3" width={140} height={80} />
        <Image src="/images/partners_04.png" alt="Partenaire 4" width={140} height={80} />
      </div>
    </section>
  );
};

export default Companies;
