import Image from "next/image";

const stats = [
  {
    icon: "/images/icon-brand-recognition.svg",
    title: "Brand Recognition",
    description:
      "Boost your brand recognition with each click. Generic links don't mean a thing. Branded links help instil confidence in your content.",
  },
  {
    icon: "/images/icon-detailed-records.svg",
    title: "Detailed Records",
    description:
      "Gain insights into who is clicking your links. Knowing when and where people engage your content helps inform better decisions.",
  },
  {
    icon: "/images/icon-fully-customizable.svg",
    title: "Fully Customizable",
    description:
      "Improve brand awareness and content discoverability through customizable links, supercharging audience engagement.",
  },
];

export default function StatsSection() {
  return (
    <section className="bg-stats-bg pb-20 md:pb-40">
      <div className="max-w-[1110px] mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-gray-900 font-bold text-[1.75rem] md:text-[2.5rem] mb-4">
            Advanced Statistics
          </h2>
          <p className="text-gray-500 text-base max-w-[480px] mx-auto leading-relaxed">
            Track how your links are performing across the web with our advanced
            statistics dashboard.
          </p>
        </div>

        {/* Cards grid */}
        <div className="relative flex flex-col md:flex-row gap-6 md:gap-8 items-start">
          {/* Horizontal connector bar (desktop) */}
          <div
            className="hidden md:block absolute top-[120px] left-0 right-0 h-2 bg-cyan-primary z-0"
            aria-hidden="true"
          />
          {/* Vertical connector bar (mobile) */}
          <div
            className="md:hidden absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-2 bg-cyan-primary z-0"
            aria-hidden="true"
          />

          {stats.map((stat, index) => (
            <StatCard key={stat.title} stat={stat} offset={index * 40} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({
  stat,
  offset,
}: {
  stat: (typeof stats)[0];
  offset: number;
}) {
  return (
    <article
      className="relative z-10 bg-white rounded-xl p-8 flex-1 flex flex-col gap-4 text-center md:text-left"
      style={{ marginTop: `${offset}px` }}
    >
      {/* Icon circle */}
      <div className="w-[88px] h-[88px] rounded-full bg-purple-dark flex items-center justify-center mx-auto md:mx-0 -mt-16 md:-mt-[calc(44px+2rem)] flex-shrink-0">
        <Image
          src={stat.icon}
          alt=""
          width={40}
          height={40}
          aria-hidden="true"
        />
      </div>

      <h3 className="font-bold text-gray-900 text-[1.1rem]">{stat.title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">
        {stat.description}
      </p>
    </article>
  );
}