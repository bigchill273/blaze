import { ArrowRight, CakeSlice, Flame, MapPin, Phone, UtensilsCrossed, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { RESTAURANT_INFO } from '../data/blazeMenu';
import { DishImage } from './DishImage';

const HOSPITALITY_CARDS = [
  {
    icon: UtensilsCrossed,
    title: '100% Teff Injera',
    detail: 'Fermented and baked fresh on-site every morning for Habeshan classics.',
  },
  {
    icon: Flame,
    title: 'Wood-Fired Kitchen',
    detail: 'Blistered artisan pizzas, flame-seared burgers, and lake fish grill.',
  },
  {
    icon: CakeSlice,
    title: 'Artisan Daily Bakery',
    detail: 'Flaky croissants, layered Torta celebration cakes, and butter cookies.',
  },
  {
    icon: Users,
    title: '60+ Guest Lounge',
    detail: 'Spacious event dining in 24 Kebele near New Adey Ababa Stadium.',
  },
];

interface HeroSectionProps {
  onOpenMenuPage: () => void;
  onScrollToVisit: () => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function HeroSection({ onOpenMenuPage, onScrollToVisit }: HeroSectionProps) {
  return (
    <section id="home" className="relative">
      {/* Dark Atmospheric Hero Band */}
      <div className="relative bg-[#141618] text-white overflow-hidden pt-10 pb-24 sm:pt-12 sm:pb-28 lg:pt-14 lg:pb-32">
        {/* Subtle warm ambient radial glow behind showcase */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[620px] h-[620px] rounded-full bg-[#E0441F]/12 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-10 w-[420px] h-[420px] rounded-full bg-[#F0B443]/8 blur-[110px]"
        />

        <div className="relative max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: EASE }}
              className="lg:col-span-6"
            >
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.06, ease: EASE }}
                className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-1 sm:gap-2 text-xs text-[#B8BEB9] tracking-wide mb-5"
              >
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#F0B443] shrink-0" aria-hidden="true" />
                  <span>24 Kebele, Megenagna</span>
                </span>
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
                <span>{RESTAURANT_INFO.hours}</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.12, ease: EASE }}
                className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.08] tracking-tight text-balance"
              >
                Ethiopian Heritage, Wood-Fired Kitchen{' '}
                <span className="text-[#E0441F]">&amp; Daily Bakery.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.18, ease: EASE }}
                className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#C7CCC8] max-w-xl"
              >
                From daily 100% teff injera and sizzling Lamb Tibs to blistered artisan pizzas and
                flaky morning croissants—crafted fresh in Addis Ababa for relaxed dining, morning
                coffee, and 60+ guest celebrations.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.24, ease: EASE }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <button
                  type="button"
                  onClick={onOpenMenuPage}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E0441F] hover:bg-[#C63817] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Explore Full Menu</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onScrollToVisit}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/20 hover:bg-white/10 text-white text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Phone className="h-4 w-4 text-[#F0B443]" aria-hidden="true" />
                  <span>Visit &amp; Contact</span>
                </button>
              </motion.div>
            </motion.div>

            {/* Right Elevated Dish Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-2xl overflow-hidden border border-white/12 shadow-2xl aspect-[16/10] bg-[#1C1F22]">
                <DishImage
                  imageKey="hero"
                  alt="Blaze Addis table spread with Ethiopian Lamb Tibs on teff injera, wood-fired mushroom pizza, and golden croissants"
                  variant="feature"
                  priority
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none"
                />
                <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-2 text-white">
                  <div>
                    <p className="text-xs text-[#F0B443] font-medium">Signature Table · ብሌዝ አዲስ</p>
                    <p className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-medium">
                      Blaze Special Combo &amp; Wood-Fired Pizza
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Overlapping Light Cards Bridging Dark Hero & Light Canvas */}
      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 -mt-14 sm:-mt-16 pb-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HOSPITALITY_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.18 + idx * 0.06, ease: EASE }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl border border-[#141618]/8 shadow-md p-5 flex flex-col justify-between transition-shadow hover:shadow-lg"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FAF9F6] border border-[#141618]/8 flex items-center justify-center text-[#E0441F] mb-3.5">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#141618]">
                    {card.title}
                  </h2>
                  <p className="text-xs text-[#545C58] mt-1 leading-relaxed">{card.detail}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
