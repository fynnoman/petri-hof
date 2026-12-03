import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function Jobs() {
  return (
    <>
      <section className="relative pt-32 md:pt-40 pb-14 md:pb-20 px-6 text-center overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[60vh] bg-[radial-gradient(ellipse_at_center_top,rgba(201,169,110,0.10),transparent_60%)]" />
        <Reveal className="relative">
          <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-bordeaux/70 mb-4 md:mb-5">
            <span className="h-px w-8 bg-gold/70" />
            <span>Jobs</span>
            <span className="h-px w-8 bg-gold/70" />
          </div>
          <h1 className="font-display text-[clamp(40px,8vw,96px)] leading-[1.02] tracking-tightest text-bordeaux-ink">
            Werden Sie Teil<br />unseres <span className="italic text-bordeaux">Teams.</span>
          </h1>
        </Reveal>
      </section>

      <section className="pb-20 md:pb-32 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <Reveal>
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-card">
              <Image src="/images/restaurant-innen.jpg" alt="Petri-Hof Team" fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gold/15 rounded-3xl" />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="space-y-5 md:space-y-6">
              <p className="text-[15px] md:text-[19px] leading-relaxed text-bordeaux-ink/85">
                Sehr persönlich, sehr liebenswert, mit viel Atmosphäre und einem heiteren Lachen.
              </p>
              <p className="text-[15px] md:text-[19px] leading-relaxed text-bordeaux-ink/85">
                Wir wünschen Ihnen eine gemütliche Zeit!
              </p>
              <p className="font-display text-[17px] md:text-[20px] text-bordeaux tracking-tightest leading-relaxed pt-2">
                Ihre Familie Ralf Schneider & Oraphin Chaibun,<br />
                sowie Serviceleiter Ingo Preußmann<br />
                und das Team vom Petri-Hof
              </p>
              <a href="tel:+4968347829820" className="inline-block mt-3 md:mt-4 px-7 py-3.5 rounded-full bg-bordeaux text-cream text-[14px] tracking-wide hover:bg-bordeaux-deep transition-all">
                Jetzt Anrufen
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
