import { Check, Music, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { MENU_ITEMS, RESTAURANT_INFO } from '../data/blazeMenu';
import { DishImage } from './DishImage';

const QUALITY_PILLARS = [
  'Healthy oils used in all kitchen dishes',
  '100% teff injera fermented & baked daily on-site',
  'Artisan bakery cakes, croissants & cookies baked fresh',
  'Spacious lounge hosting 60+ guests for birthdays & weddings',
];

const EASE = [0.16, 1, 0.3, 1] as const;

export function AboutAndCatering() {
  return (
    <section id="about" className="py-14 sm:py-16 bg-[#FAF9F6]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Asymmetric Editorial Story + Overlapping Dual-Photo Collage */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
        >
          {/* Left Story Copy & Stats */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold text-[#E0441F] tracking-wide">
              Our Story &amp; Space
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-semibold text-[#141618] mt-1.5 leading-tight text-balance">
              Where Ethiopian Tradition Meets Modern Cafe Craft
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] text-[#4A524E] leading-relaxed max-w-xl">
              Located at 24 Kebele, Megenagna—just minutes from the New Adey Ababa Stadium—Blaze
              Addis brings together traditional Ethiopian cooking, quick modern cafe classics, and
              an in-house patisserie under one roof.
            </p>

            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {QUALITY_PILLARS.map((pillar) => (
                <li key={pillar} className="flex items-start gap-2.5 text-sm text-[#141618]">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#141618] text-white flex items-center justify-center shrink-0">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span className="leading-snug">{pillar}</span>
                </li>
              ))}
            </ul>

            {/* Editorial Culinary Stats Row */}
            <div className="mt-8 pt-6 border-t border-[#141618]/10 grid grid-cols-3 gap-4">
              <div>
                <p className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-semibold text-[#E0441F] tabular-nums">
                  {MENU_ITEMS.length}
                </p>
                <p className="text-xs text-[#545C58] mt-0.5">Kitchen &amp; Bakery Items</p>
              </div>
              <div>
                <p className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-semibold text-[#141618] tabular-nums">
                  60+
                </p>
                <p className="text-xs text-[#545C58] mt-0.5 flex items-center gap-1">
                  <Users className="h-3 w-3 text-[#E0441F] shrink-0" aria-hidden="true" />
                  <span>Lounge Capacity</span>
                </p>
              </div>
              <div>
                <p className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-semibold text-[#141618] tabular-nums">
                  100%
                </p>
                <p className="text-xs text-[#545C58] mt-0.5 flex items-center gap-1">
                  <Music className="h-3 w-3 text-[#E0441F] shrink-0" aria-hidden="true" />
                  <span>Daily Teff Injera</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Overlapping Dual-Photo Collage */}
          <div className="lg:col-span-6">
            <div className="relative pb-10 sm:pb-14 pr-6 sm:pr-12">
              <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/3] w-[84%] bg-[#EAE6DC]">
                <DishImage
                  imageKey="habeshan"
                  alt="Authentic Ethiopian Habeshan combo platter served on fresh 100% teff injera"
                  variant="feature"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute right-0 bottom-0 w-[56%] aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border-4 border-[#FAF9F6] bg-[#EAE6DC]">
                <DishImage
                  imageKey="bakery"
                  alt="Freshly baked croissants, layered torta cakes, and butter cookies at Blaze Addis bakery"
                  variant="card"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Guest Voices */}
        <div className="pt-12 border-t border-[#141618]/10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.38, ease: EASE }}
            className="flex flex-wrap items-end justify-between gap-4 mb-7"
          >
            <div>
              <p className="text-xs font-semibold text-[#E0441F]">Guest Voices</p>
              <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-semibold text-[#141618]">
                What Addis Guests Say
              </h2>
            </div>
            <p className="text-xs text-[#545C58]">
              Dining, morning coffee &amp; private celebrations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {RESTAURANT_INFO.reviews.map((review, idx) => (
              <motion.blockquote
                key={review.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.38, delay: idx * 0.08, ease: EASE }}
                className="bg-white rounded-2xl border border-[#141618]/10 p-6 flex flex-col justify-between shadow-xs"
              >
                <p className="text-sm text-[#2E3431] leading-relaxed">“{review.quote}”</p>
                <footer className="mt-5 pt-4 border-t border-[#141618]/8">
                  <p className="text-sm font-semibold text-[#141618]">{review.guest}</p>
                  <p className="text-xs text-[#545C58] mt-0.5">
                    {review.role} · Favorite: {review.dishOrdered}
                  </p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
