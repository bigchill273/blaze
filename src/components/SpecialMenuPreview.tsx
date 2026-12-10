import { useState } from 'react';
import { ArrowRight, Clock, Leaf } from 'lucide-react';
import { motion } from 'motion/react';
import { MENU_ITEMS, type MenuItem } from '../data/blazeMenu';
import { formatBirr, getHomeSpecials, getVariantPrice } from '../utils/menuUtils';
import { DishImage } from './DishImage';

interface SpecialMenuPreviewProps {
  onOpenMenuPage: () => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

function SpecialDishCard({ dish, index }: { dish: MenuItem; index: number }) {
  const [selectedVariantId, setSelectedVariantId] = useState(dish.variants[0]?.id ?? 'regular');
  const activePrice = getVariantPrice(dish, selectedVariantId);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.07, ease: EASE }}
      whileHover={{ y: -4 }}
      className="group bg-[#1C1F22] rounded-2xl border border-white/10 overflow-hidden flex flex-col transition-shadow hover:shadow-xl hover:border-white/20"
    >
      <div className="relative aspect-[4/3] bg-[#24282C] overflow-hidden">
        <DishImage
          imageKey={dish.imageKey}
          alt={`${dish.name} — ${dish.amharic}`}
          className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300 ease-out"
        />
        {dish.tag && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#141618]/90 text-[#F0B443] border border-white/10 text-[11px] font-medium">
            {dish.tag}
          </span>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white leading-snug tracking-wide">
              {dish.name}
            </h3>
            <span className="text-sm font-bold text-[#F0B443] whitespace-nowrap shrink-0 tabular-nums mt-0.5">
              {formatBirr(activePrice)}
            </span>
          </div>

          <p className="text-xs text-[#9AA19D] mt-0.5">{dish.amharic}</p>

          <p className="text-sm text-[#CBD0CD] mt-2.5 line-clamp-2 leading-relaxed">
            {dish.description}
          </p>

          {dish.variants.length > 1 && (
            <div
              className="mt-4 flex flex-wrap gap-1.5"
              role="group"
              aria-label={`Portion options for ${dish.name}`}
            >
              {dish.variants.map((variant) => {
                const isSelected = variant.id === selectedVariantId;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    aria-pressed={isSelected}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0441F] ${
                      isSelected
                        ? 'bg-[#E0441F] text-white'
                        : 'bg-[#262A2E] text-[#B8BEB9] hover:text-white'
                    }`}
                  >
                    {variant.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-xs text-[#9AA19D]">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{dish.prepMinutes} min</span>
            <span aria-hidden="true">·</span>
            <span>{dish.categoryLabel}</span>
          </span>
          {dish.isFasting && (
            <span className="inline-flex items-center gap-1 text-[#7DD3A8] font-medium whitespace-nowrap">
              <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Fasting</span>
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function SpecialMenuPreview({ onOpenMenuPage }: SpecialMenuPreviewProps) {
  const specials = getHomeSpecials(MENU_ITEMS);

  return (
    <section id="specials" className="py-16 bg-[#141618] text-white">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9"
        >
          <div>
            <p className="text-xs font-semibold text-[#F0B443] tracking-wide">
              Kitchen &amp; Bakery Highlights
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-semibold text-white mt-1 text-balance">
              Signature House Specials
            </h2>
            <p className="text-sm text-[#B8BEB9] mt-1.5 max-w-xl">
              A curated tasting of our most-loved Habeshan plates, morning breakfast, wood-fired
              pizzas, and daily pastries.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenMenuPage}
            className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E0441F] hover:bg-[#C63817] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>See All {MENU_ITEMS.length} Menu Items</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {specials.map((dish, idx) => (
            <SpecialDishCard key={dish.id} dish={dish} index={idx} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="mt-10 flex justify-center"
        >
          <button
            type="button"
            onClick={onOpenMenuPage}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl border border-white/20 bg-[#1C1F22] hover:bg-[#E0441F] hover:border-[#E0441F] text-sm font-semibold text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Browse Full Menu &amp; Search All {MENU_ITEMS.length} Dishes</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
