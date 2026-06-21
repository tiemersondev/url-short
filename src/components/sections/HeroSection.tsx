import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="max-w-[1110px] mx-auto px-6 pt-4 pb-40 md:pb-52 flex flex-col-reverse md:flex-row items-center overflow-hidden">

      {/* Texto — ocupa 55% no desktop */}
      <div className="w-full md:w-[55%] text-center md:text-left">
        <h1
          className="font-bold text-gray-heading leading-[1.15] tracking-tight mb-4 md:mb-6"
          style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
        >
          More than just shorter links
        </h1>
        <p className="text-gray-muted text-base md:text-[1.1rem] leading-relaxed mb-8 md:mb-10 max-w-[400px] mx-auto md:mx-0">
          Build your brand&apos;s recognition and get detailed insights on
          how your links are performing.
        </p>
        <a href="#shorten" className="btn-primary text-base">
          Get Started
        </a>
      </div>

      {/* Ilustração — ocupa 45% no desktop, sai para a direita */}
      <div className="w-full md:w-[45%] flex justify-center md:justify-end mb-10 md:mb-0">
        <div className="w-full max-w-[380px] md:max-w-none md:w-[520px] md:translate-x-16">
          <Image
            src="/images/illustration-working.svg"
            alt="Person working on a computer"
            width={733}
            height={482}
            priority
            className="w-full h-auto"
          />
        </div>
      </div>

    </section>
  );
}