import React, { useState, useEffect } from 'react';
import {
  Apple,
  Coffee,
  SprayCan,
  Sparkles,
  CupSoda,
  Baby,
  Shirt,
  Carrot,
  Wheat,
  Milk,
  ShoppingBag
} from 'lucide-react';
import { api } from '../api';

const ICON_MAP = {
  apple: Apple,
  coffee: Coffee,
  'spray-can': SprayCan,
  sparkles: Sparkles,
  'cup-soda': CupSoda,
  baby: Baby,
  shirt: Shirt,
  carrot: Carrot,
  wheat: Wheat,
  milk: Milk,
  'shopping-bag': ShoppingBag
};

export default function CategorySlider({ onNavigate }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    api.getCategories().then((cats) => setCategories(cats || [])).catch(() => {});
  }, []);

  if (!categories.length) return null;

  // Repeat categories within each half so a single half always exceeds wide viewports
  const repeatCount = Math.max(2, Math.ceil(16 / categories.length));
  const halfTrackItems = Array.from({ length: repeatCount }, () => categories).flat();
  const durationSeconds = Math.max(30, halfTrackItems.length * 2.2);

  const renderCategoryItem = (cat, key) => {
    const IconComponent = ICON_MAP[cat.icon] || ShoppingBag;
    return (
      <button
        key={key}
        type="button"
        onClick={() => onNavigate('plp', { category_id: cat.id })}
        className="group inline-flex items-center gap-2 py-1 text-xs sm:text-[13px] font-semibold text-[#37413F] hover:text-emerald-700 whitespace-nowrap transition-colors cursor-pointer shrink-0 bg-transparent"
      >
        <IconComponent className="w-4 h-4 text-emerald-600 group-hover:text-emerald-700 transition-colors shrink-0" />
        <span>{cat.name}</span>
      </button>
    );
  };

  return (
    <div className="w-full bg-[#FAF6EE] border-b border-slate-200/80 py-2.5 select-none">
      <div className="category-marquee-wrapper">
        <div
          className="category-marquee-track"
          style={{ animationDuration: `${durationSeconds}s` }}
        >
          <div className="flex items-center gap-7 sm:gap-10 pr-7 sm:pr-10 shrink-0">
            {halfTrackItems.map((cat, idx) => renderCategoryItem(cat, `cat-a-${cat.id}-${idx}`))}
          </div>
          <div className="flex items-center gap-7 sm:gap-10 pr-7 sm:pr-10 shrink-0" aria-hidden="true">
            {halfTrackItems.map((cat, idx) => renderCategoryItem(cat, `cat-b-${cat.id}-${idx}`))}
          </div>
        </div>
      </div>
    </div>
  );
}
