import Reveal from "@/components/Reveal";

export default function JetztBuchen() {
  return (
    <section className="relative min-h-screen pt-32 md:pt-40 pb-20 md:pb-32 px-6 flex items-center overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[70vh] bg-[radial-gradient(ellipse_at_center_top,rgba(201,169,110,0.10),transparent_60%)]" />
      <div className="relative max-w-3xl mx-auto text-center">
        <Reveal>
          <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-bordeaux/70 mb-4 md:mb-5">
            <span className="h-px w-8 bg-gold/70" />
            <span>Wir kümmern uns um Sie</span>
            <span className="h-px w-8 bg-gold/70" />
          </div>
          <h1 className="font-display text-[clamp(44px,9vw,96px)] leading-[1.02] tracking-tightest text-bordeaux-ink">
            Jetzt <span className="italic text-bordeaux">Buchen</span>
          </h1>
          <p className="mt-6 md:mt-8 text-[15px] md:text-[19px] text-bordeaux-ink/70 max-w-xl mx-auto leading-relaxed">
            Erhalten Sie noch heute eine Reservierung — rufen Sie uns einfach an, wir freuen uns auf Sie.
          </p>

          <a
            href="tel:+4968347829820"
            className="group mt-10 md:mt-14 inline-flex items-center gap-3 px-9 md:px-10 py-4 md:py-5 rounded-full bg-bordeaux text-cream text-[15px] tracking-wide hover:bg-bordeaux-deep transition-all duration-500 ease-silk hover:-translate-y-0.5 shadow-[0_12px_28px_-12px_rgba(190,30,45,0.55)] hover:shadow-[0_22px_48px_-16px_rgba(190,30,45,0.7)]"
          >
            Jetzt Anrufen
          </a>

          <div className="mt-5 md:mt-6 font-display text-[24px] md:text-[32px] tracking-tightest text-bordeaux break-all">
            06834 7829820
          </div>
        </Reveal>
      </div>
    </section>
  );
}
