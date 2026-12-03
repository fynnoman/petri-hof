import Image from "next/image";
import Reveal from "@/components/Reveal";

const services = [
  { title: "Hotel & Übernachtung", text: "Ob Geschäftsreise oder Kurzurlaub, der Petri-Hof ist Ihr ideales Zuhause im südlichen Saarland.", img: "exterior-wide.jpg" },
  { title: "Restaurant", text: "Genießen Sie das gute Gefühl, einfach einmal Gast zu sein und umsorgt zu werden.", img: "restaurant-innen.jpg" },
  { title: "Events & Feierlichkeiten", text: "Glanzvolle Hochzeit, festliche Kommunion, fröhlicher Geburtstag, Jubilarehrung, exklusive Party, Weihnachtsfeier … oder … oder … oder — was immer Sie feiern möchten", img: "festsaal-elegant.jpg" },
  { title: "Hochzeiten", text: "mit Erfahrung und Freude gestalten wir mit Ihnen Ihren großen Tag und kümmern uns darum, dass Sie und Ihre Gäste eine wunderschöne Hochzeitsfeier erleben.", img: "festsaal-hochzeit.jpg" },
  { title: "Trauerfeiern", text: "Wer im Gedächtnis seiner Lieben lebt,\nder ist nicht tot, der ist nur fern;\ntot ist nur, wer vergessen wird.\n— Immanuel Kant", img: "restaurant-advent.jpg" },
  { title: "Öffnungszeiten", text: "Die Öffnungszeiten können je nach Wochentag, Feiertag oder Saison variieren.", img: "restaurant-bar.jpg" },
];

export default function Services() {
  return (
    <>
      <section className="relative pt-32 md:pt-40 pb-14 md:pb-20 px-6 text-center overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[60vh] bg-[radial-gradient(ellipse_at_center_top,rgba(201,169,110,0.10),transparent_60%)]" />
        <Reveal className="relative">
          <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-bordeaux/70 mb-4 md:mb-5">
            <span className="h-px w-8 bg-gold/70" />
            <span>Wir für Sie</span>
            <span className="h-px w-8 bg-gold/70" />
          </div>
          <h1 className="font-display text-[clamp(44px,8vw,96px)] leading-[1.02] tracking-tightest text-bordeaux-ink">
            Services
          </h1>
        </Reveal>
      </section>

      <section className="pb-20 md:pb-32 px-6">
        <div className="max-w-6xl mx-auto space-y-16 md:space-y-24">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={60}>
              <article className={`group grid md:grid-cols-2 gap-6 md:gap-12 items-center ${i % 2 ? "md:[&>div:first-child]:order-2" : ""}`}>
                <div className="card-lift relative rounded-3xl overflow-hidden aspect-[4/3] shadow-card hover:shadow-cardHover">
                  <Image src={`/images/${s.img}`} alt={s.title} fill className="object-cover transition-transform duration-[1800ms] ease-silk group-hover:scale-[1.04]" sizes="(min-width: 768px) 50vw, 100vw" />
                  <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gold/10 rounded-3xl" />
                </div>
                <div className="space-y-4 md:space-y-5 md:px-6">
                  <div className="text-[11px] uppercase tracking-[0.35em] text-gold-deep">0{i + 1}</div>
                  <h2 className="font-display text-[clamp(28px,4.5vw,52px)] tracking-tightest text-bordeaux-ink leading-[1.08]">{s.title}</h2>
                  <p className="text-[15px] md:text-[18px] leading-relaxed text-bordeaux-ink/80 whitespace-pre-line">{s.text}</p>
                  <a href="tel:+4968347829820" className="link-underline inline-block mt-2 md:mt-3 text-[14px] text-bordeaux hover:text-bordeaux-deep transition-colors duration-500 ease-silk">
                    Jetzt Anrufen →
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
