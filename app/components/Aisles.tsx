import Image from "next/image";
import Reveal from "./Reveal";

type Aisle = {
  label: string;
  desc: string;
  from: string;
  img: string;
  alt: string;
  span: string; // tailwind col/row span at md
  feature?: boolean;
};

const AISLES: Aisle[] = [
  {
    label: "Household",
    desc: "Storage, kitchen basics, batteries, the stuff you always run out of.",
    from: "$1",
    img: "/img/home-goods.jpg",
    alt: "Home and household goods",
    span: "md:col-span-5 md:row-span-2",
    feature: true,
  },
  {
    label: "Cleaning",
    desc: "Sprays, gloves, sponges and refills.",
    from: "$1",
    img: "/img/household-cleaning.jpg",
    alt: "Cleaning supplies, gloves and spray bottle",
    span: "md:col-span-4",
  },
  {
    label: "Beauty",
    desc: "Cosmetics, nail color, fragrance, daily care.",
    from: "$1",
    img: "/img/beauty-fragrance.jpg",
    alt: "Perfume and beauty products",
    span: "md:col-span-3 md:row-span-2",
  },
  {
    label: "Party",
    desc: "Balloons, candles, wrap and tableware for the next celebration.",
    from: "$1",
    img: "/img/party-cake.jpg",
    alt: "Birthday cake and party supplies",
    span: "md:col-span-4",
  },
  {
    label: "Gifts & Wrap",
    desc: "Bags, bows, cards and little extras.",
    from: "$1",
    img: "/img/gifts-wrap.jpg",
    alt: "Wrapped gift boxes with ribbon",
    span: "md:col-span-4",
  },
  {
    label: "Phone & Tech",
    desc: "Cables, chargers, earbuds and accessories.",
    from: "$2",
    img: "/img/phone-tech.jpg",
    alt: "Charging cable and phone accessories",
    span: "md:col-span-4",
  },
  {
    label: "Toys & Kids",
    desc: "Craft kits, games and after-school fun.",
    from: "$1",
    img: "/img/toys-kids.jpg",
    alt: "Children playing with craft supplies",
    span: "md:col-span-5",
  },
  {
    label: "Home & Bath",
    desc: "Soaps, towels, candles and tidy upgrades.",
    from: "$1",
    img: "/img/home-bath.jpg",
    alt: "Bathroom soap, candle and towel",
    span: "md:col-span-3",
  },
];

export default function Aisles() {
  return (
    <section id="aisles" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--blue)]">
              The aisle index
            </p>
            <h2 className="mt-2 font-display text-3xl font-black leading-tight tracking-tight sm:text-5xl">
              Eight aisles.
              <br className="hidden sm:block" /> One honest price floor.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-[var(--ink-2)]">
            Every category opens at a dollar. Some shelves climb into the{" "}
            <span className="font-semibold text-[var(--ink)]">Plus</span>, never
            into nonsense.
          </p>
        </div>

        {/* bento mosaic */}
        <div className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:gap-4 md:grid-cols-12">
          {AISLES.map((a, i) => (
            <Reveal
              key={a.label}
              d={Math.min(i * 0.05, 0.3)}
              className={`group relative overflow-hidden rounded-2xl border border-[var(--line)] ${a.span} ${
                a.feature ? "col-span-2 row-span-2" : ""
              }`}
            >
              <Image
                src={a.img}
                alt={a.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
              />
              {/* cool unifying grade + readable scrim */}
              <div className="absolute inset-0 bg-[var(--ink)]/15 mix-blend-multiply" />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/85 via-[var(--ink)]/15 to-transparent" />

              {/* price chip */}
              <div className="absolute right-3 top-3 rounded-full bg-[var(--paper-2)] px-2.5 py-1 shadow-sm">
                <span className="chip-price text-[var(--blue)]">
                  <span className="text-[10px] font-semibold not-italic">from&nbsp;</span>
                  <span className="text-base">{a.from}</span>
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4 text-[var(--paper)]">
                <h3 className="font-display text-lg font-black leading-none sm:text-xl">
                  {a.label}
                </h3>
                <p
                  className={`mt-1 text-[12.5px] leading-snug text-[var(--paper)]/75 ${
                    a.feature ? "max-w-[26ch]" : "max-w-[24ch] line-clamp-2"
                  }`}
                >
                  {a.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
