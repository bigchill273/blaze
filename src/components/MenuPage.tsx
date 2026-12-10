import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Leaf,
  MapPin,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  RESTAURANT_INFO,
  type MenuCategoryId,
  type MenuItem,
} from '../data/blazeMenu';
import {
  filterMenuItems,
  formatBirr,
  getVariantPrice,
  type SortOption,
} from '../utils/menuUtils';
import { DishImage } from './DishImage';

interface MenuPageProps {
  onBackHome: () => void;
  onGoToVisit: () => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

function FullMenuCard({ dish }: { dish: MenuItem }) {
  const [selectedVariantId, setSelectedVariantId] = useState(dish.variants[0]?.id ?? 'regular');
  const activePrice = getVariantPrice(dish, selectedVariantId);

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: EASE }}
      whileHover={{ y: -3 }}
      className="group bg-white rounded-2xl border border-[#141618]/10 overflow-hidden flex flex-col transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-[4/3] bg-[#EDEAE2] overflow-hidden">
        <DishImage
          imageKey={dish.imageKey}
          alt={`${dish.name} — ${dish.amharic}`}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 ease-out"
        />
        {dish.tag && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#141618]/90 text-[#F0B443] text-[11px] font-medium">
            {dish.tag}
          </span>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2.5">
            <h2 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-semibold text-[#141618] leading-snug">
              {dish.name}
            </h2>
            <span className="text-sm font-bold text-[#E0441F] whitespace-nowrap shrink-0 tabular-nums mt-0.5">
              {formatBirr(activePrice)}
            </span>
          </div>

          <p className="text-xs text-[#545C58] mt-0.5">{dish.amharic}</p>

          <p className="text-xs sm:text-sm text-[#4A524E] mt-2 line-clamp-2 leading-relaxed">
            {dish.description}
          </p>

          {dish.variants.length > 1 && (
            <div
              className="mt-3.5 flex flex-wrap gap-1.5"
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
                        ? 'bg-[#141618] text-white'
                        : 'bg-[#FAF9F6] text-[#4A524E] hover:text-[#141618]'
                    }`}
                  >
                    {variant.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-[#141618]/8 flex items-center justify-between gap-2 text-xs text-[#545C58]">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{dish.prepMinutes} min</span>
            <span aria-hidden="true">·</span>
            <span>{dish.categoryLabel}</span>
          </span>

          {dish.isFasting && (
            <span className="inline-flex items-center gap-1 text-[#15803D] font-medium whitespace-nowrap">
              <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Fasting</span>
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function MenuPage({ onBackHome, onGoToVisit }: MenuPageProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [fastingOnly, setFastingOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredItems = useMemo(
    () =>
      filterMenuItems(MENU_ITEMS, {
        category: activeCategory,
        query: searchQuery,
        fastingOnly,
        sort: sortBy,
      }),
    [activeCategory, searchQuery, fastingOnly, sortBy]
  );

  function handleResetFilters() {
    setActiveCategory('all');
    setSearchQuery('');
    setFastingOnly(false);
    setSortBy('featured');
  }

  return (
    <div>
      {/* Dark Atmospheric Menu Header + Search Band */}
      <div className="bg-[#141618] text-white pt-8 pb-10 border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div>
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F0B443] hover:underline mb-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0B443] rounded-sm"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Home</span>
              </button>

              <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-semibold text-white tracking-tight text-balance">
                Complete Kitchen &amp; Bakery Menu
              </h1>
              <p className="text-sm sm:text-[15px] text-[#B8BEB9] mt-1.5 max-w-2xl">
                Explore all Ethiopian Habeshan classics, fasting platters, morning breakfast,
                wood-fired pizzas, burgers, and fresh daily bakery items in Birr.
              </p>
            </div>

            <p className="text-xs font-medium text-[#B8BEB9] tabular-nums shrink-0">
              Showing {filteredItems.length} of {MENU_ITEMS.length}{' '}
              {filteredItems.length === 1 ? 'dish' : 'dishes'}
            </p>
          </div>

          {/* Search + Dietary + Sort Row */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1">
              <label htmlFor="menu-search" className="sr-only">
                Search Blaze Addis dishes in English or Amharic
              </label>
              <Search
                className="h-4 w-4 text-[#9AA19D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes in English or Amharic (e.g. Shiro, Pizza, Tibs, ኬክ)..."
                className="w-full h-11 pl-10 pr-9 rounded-xl bg-[#1C1F22] border border-white/15 text-sm text-white placeholder:text-[#8D9490] focus:outline-none focus:border-[#F0B443] focus:ring-2 focus:ring-[#F0B443]/20 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#9AA19D] hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setFastingOnly((f) => !f)}
                aria-pressed={fastingOnly}
                className={`h-11 px-3.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0441F] ${
                  fastingOnly
                    ? 'bg-[#E0441F] text-white border-[#E0441F]'
                    : 'bg-[#1C1F22] text-white border-white/15 hover:border-white/35'
                }`}
              >
                <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Fasting / Vegan</span>
              </button>

              <div className="relative">
                <label htmlFor="menu-sort" className="sr-only">
                  Sort dishes
                </label>
                <SlidersHorizontal
                  className="h-3.5 w-3.5 text-[#9AA19D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  id="menu-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="h-11 pl-8 pr-7 rounded-xl bg-[#1C1F22] border border-white/15 text-xs font-medium text-white focus:outline-none focus:border-[#F0B443] cursor-pointer"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="prep-asc">Prep Time: Fastest</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Light Editorial Menu Canvas */}
      <div className="bg-[#FAF9F6] py-8 sm:py-10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex flex-wrap items-center gap-1.5 mb-7"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0441F] ${
                    isActive
                      ? 'text-white'
                      : 'bg-white text-[#4A524E] border border-[#141618]/12 hover:border-[#141618]/35 hover:text-[#141618]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="menu-category-tab"
                      transition={{ duration: 0.2, ease: EASE }}
                      className="absolute inset-0 rounded-lg bg-[#141618]"
                    />
                  )}
                  <span className="relative z-10">{category.label}</span>
                </button>
              );
            })}
          </div>

          {/* Menu Grid or Empty State */}
          {filteredItems.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#141618]/10 p-10 text-center">
              <p className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#141618]">
                No matching dishes found
              </p>
              <p className="text-sm text-[#545C58] mt-1.5 max-w-md mx-auto">
                Try clearing your search filter or switching back to all categories to view our full
                Addis Ababa menu.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 px-4 py-2 rounded-lg bg-[#141618] hover:bg-[#24282C] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((dish) => (
                <FullMenuCard key={dish.id} dish={dish} />
              ))}
            </div>
          )}

          {/* Dark Visit CTA Strip */}
          <div className="mt-12 rounded-2xl bg-[#141618] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div>
              <p className="text-xs font-semibold text-[#F0B443] inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{RESTAURANT_INFO.address}</span>
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-semibold mt-1">
                Ready to dine with us in Megenagna?
              </h2>
              <p className="text-sm text-[#B8BEB9] mt-1">
                Open {RESTAURANT_INFO.hours}. Call {RESTAURANT_INFO.phones[0].display} or send a
                table inquiry.
              </p>
            </div>
            <button
              type="button"
              onClick={onGoToVisit}
              className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E0441F] hover:bg-[#C63817] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <span>View Location &amp; Contact</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
