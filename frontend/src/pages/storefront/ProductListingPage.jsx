import React, { useState, useEffect } from 'react';
import {
  Filter, SlidersHorizontal, Star,
  ArrowUpDown, ChevronLeft, ChevronRight, Sparkles, Check, X
} from 'lucide-react';
import ProductCard from '../../components/ProductCard';
import { api } from '../../api';

/** Compact, reusable filter sidebar body shared across desktop sidebar and mobile drawer. */
function FilterSidebarContent({
  categories,
  brands,
  draftCategory,
  setDraftCategory,
  draftBrands,
  toggleDraftBrand,
  clearDraftBrands,
  draftMinPrice,
  setDraftMinPrice,
  draftMaxPrice,
  setDraftMaxPrice,
  draftMinRating,
  setDraftMinRating,
  draftInStockOnly,
  setDraftInStockOnly,
  draftFlashSale,
  setDraftFlashSale,
  onApply,
  onClearAll,
  onCloseMobile,
}) {
  return (
    <div className="space-y-4 text-xs text-[#252B2A]">
      <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#37413F] flex items-center gap-1.5">
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#566E4E]" /> Filter Catalog
        </span>
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close filters"
            className="md:hidden p-1 text-[#5F6967] hover:text-[#252B2A] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* 1. Flash Deals Only */}
      <label
        className={`flex items-center justify-between px-3 py-2 rounded-lg border transition-colors cursor-pointer ${
          draftFlashSale
            ? 'bg-[#F0F4EB] border-[#C1C8B3] text-[#252B2A] font-bold'
            : 'bg-white border-slate-200 text-[#37413F] font-semibold hover:border-slate-300'
        }`}
      >
        <span className="flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#566E4E]" />
          <span>Flash Deals Only</span>
        </span>
        <input
          type="checkbox"
          checked={draftFlashSale}
          onChange={(e) => setDraftFlashSale(e.target.checked)}
          className="w-3.5 h-3.5 accent-[#566E4E] rounded cursor-pointer"
        />
      </label>

      {/* 2. Category / Department */}
      <div className="space-y-1.5 pt-2 border-t border-slate-100">
        <h4 className="text-[11px] font-bold text-[#37413F] uppercase tracking-wider">
          Category / Department
        </h4>
        <div className="space-y-0.5 max-h-48 overflow-y-auto pr-1">
          <button
            type="button"
            onClick={() => setDraftCategory('')}
            className={`w-full text-left px-2.5 py-1.5 rounded-md text-xs transition-colors cursor-pointer ${
              !draftCategory
                ? 'bg-[#566E4E] text-white font-semibold'
                : 'text-[#5F6967] hover:bg-[#FAF6EE] hover:text-[#252B2A]'
            }`}
          >
            All Departments
          </button>

          {categories.map((c) => {
            const isSelected = String(draftCategory) === String(c.id);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setDraftCategory(c.id)}
                className={`w-full text-left px-2.5 py-1.5 rounded-md text-xs truncate transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#566E4E] text-white font-semibold'
                    : 'text-[#5F6967] hover:bg-[#FAF6EE] hover:text-[#252B2A]'
                }`}
              >
                {c.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Brand (Multi-Select) */}
      <div className="space-y-1.5 pt-2 border-t border-slate-100">
        <h4 className="text-[11px] font-bold text-[#37413F] uppercase tracking-wider">
          Brand
        </h4>
        <div className="space-y-0.5 max-h-44 overflow-y-auto pr-1">
          <button
            type="button"
            onClick={clearDraftBrands}
            className={`w-full text-left px-2.5 py-1.5 rounded-md text-xs transition-colors cursor-pointer ${
              draftBrands.length === 0
                ? 'bg-[#566E4E] text-white font-semibold'
                : 'text-[#5F6967] hover:bg-[#FAF6EE] hover:text-[#252B2A]'
            }`}
          >
            All Brands
          </button>

          {brands.map((b) => {
            const isChecked = draftBrands.includes(String(b.id));
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => toggleDraftBrand(String(b.id))}
                className={`w-full text-left px-2.5 py-1.5 rounded-md text-xs flex items-center gap-2 transition-colors cursor-pointer ${
                  isChecked
                    ? 'bg-[#566E4E] text-white font-semibold'
                    : 'text-[#5F6967] hover:bg-[#FAF6EE] hover:text-[#252B2A]'
                }`}
              >
                <span
                  className={`w-3.5 h-3.5 rounded-xs border flex items-center justify-center shrink-0 ${
                    isChecked
                      ? 'bg-white border-white text-[#566E4E]'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  {isChecked && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                </span>
                <span className="truncate">{b.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Price Range */}
      <div className="space-y-1.5 pt-2 border-t border-slate-100">
        <h4 className="text-[11px] font-bold text-[#37413F] uppercase tracking-wider">
          Price Range (৳)
        </h4>
        <div className="flex items-center gap-1.5">
          <input
            type="number"
            min="0"
            placeholder="Min ৳"
            value={draftMinPrice}
            onChange={(e) => setDraftMinPrice(e.target.value)}
            className="w-1/2 bg-white border border-slate-200 rounded-md px-2 py-1.5 text-xs text-[#252B2A] placeholder:text-[#9AA3A0] outline-none focus:border-[#566E4E] font-medium"
          />
          <span className="text-[#858E8B]">–</span>
          <input
            type="number"
            min="0"
            placeholder="Max ৳"
            value={draftMaxPrice}
            onChange={(e) => setDraftMaxPrice(e.target.value)}
            className="w-1/2 bg-white border border-slate-200 rounded-md px-2 py-1.5 text-xs text-[#252B2A] placeholder:text-[#9AA3A0] outline-none focus:border-[#566E4E] font-medium"
          />
        </div>
      </div>

      {/* Customer Rating */}
      <div className="space-y-1.5 pt-2 border-t border-slate-100">
        <h4 className="text-[11px] font-bold text-[#37413F] uppercase tracking-wider">
          Customer Rating
        </h4>
        <div className="space-y-0.5">
          {[4, 3, 2].map((r) => {
            const active = draftMinRating === String(r);
            return (
              <button
                key={r}
                type="button"
                onClick={() => setDraftMinRating(active ? '' : String(r))}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#566E4E] text-white font-semibold'
                    : 'text-[#5F6967] hover:bg-[#FAF6EE] hover:text-[#252B2A]'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <Star className={`w-3.5 h-3.5 ${active ? 'fill-white text-white' : 'fill-amber-400 text-amber-400'}`} />
                  <span>{r} Stars &amp; above</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* In-Stock Only */}
      <div className="pt-2 border-t border-slate-100">
        <label className="flex items-center gap-2 text-xs font-semibold text-[#37413F] cursor-pointer">
          <input
            type="checkbox"
            checked={draftInStockOnly}
            onChange={(e) => setDraftInStockOnly(e.target.checked)}
            className="rounded accent-[#566E4E] w-3.5 h-3.5 cursor-pointer"
          />
          <span>In-Stock Items Only</span>
        </label>
      </div>

      {/* Pending Action Buttons */}
      <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
        <button
          type="button"
          onClick={onApply}
          className="w-full bg-[#566E4E] hover:bg-[#465B3F] text-white font-bold py-2 px-3 rounded-lg text-xs transition-colors cursor-pointer shadow-2xs"
        >
          Apply Filters
        </button>
        <button
          type="button"
          onClick={onClearAll}
          className="w-full bg-white hover:bg-slate-50 text-[#37413F] border border-slate-200 font-semibold py-2 px-3 rounded-lg text-xs transition-colors cursor-pointer"
        >
          Clear All
        </button>
      </div>
    </div>
  );
}

export default function ProductListingPage({ initialParams = {}, onNavigate }) {
  const initialBrands = initialParams.brand_id ? [String(initialParams.brand_id)] : [];

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  // Pending (draft) filter UI selections — applied only on "Apply Filters"
  const [draftCategory, setDraftCategory] = useState(initialParams.category_id || '');
  const [draftBrands, setDraftBrands] = useState(initialBrands);
  const [draftMinPrice, setDraftMinPrice] = useState('');
  const [draftMaxPrice, setDraftMaxPrice] = useState('');
  const [draftMinRating, setDraftMinRating] = useState('');
  const [draftInStockOnly, setDraftInStockOnly] = useState(false);
  const [draftFlashSale, setDraftFlashSale] = useState(Boolean(initialParams.is_flash_sale));

  // Committed applied filters sent to backend API
  const [appliedFilters, setAppliedFilters] = useState({
    category: initialParams.category_id || '',
    brands: initialBrands,
    minPrice: '',
    maxPrice: '',
    minRating: '',
    inStockOnly: false,
    isFlashSale: Boolean(initialParams.is_flash_sale),
    isFeatured: Boolean(initialParams.is_featured),
    search: initialParams.search || '',
  });

  const [sortBy, setSortBy] = useState(initialParams.sort_by || 'popularity');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    Promise.all([api.getCategories(), api.getBrands()])
      .then(([c, b]) => {
        setCategories(c || []);
        setBrands(b || []);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = {
      page: currentPage,
      limit: 12,
      sort_by: sortBy,
    };
    if (appliedFilters.category) params.category_id = appliedFilters.category;
    if (appliedFilters.brands.length === 1) {
      params.brand_id = appliedFilters.brands[0];
    } else if (appliedFilters.brands.length > 1) {
      params.brand_ids = appliedFilters.brands.join(',');
    }
    if (appliedFilters.search) params.search = appliedFilters.search;
    if (appliedFilters.minPrice) params.min_price = appliedFilters.minPrice;
    if (appliedFilters.maxPrice) params.max_price = appliedFilters.maxPrice;
    if (appliedFilters.minRating) params.min_rating = appliedFilters.minRating;
    if (appliedFilters.inStockOnly) params.in_stock_only = true;
    if (appliedFilters.isFlashSale) params.is_flash_sale = true;
    if (appliedFilters.isFeatured) params.is_featured = true;

    api.getProducts(params)
      .then((res) => {
        setProducts(res.items || []);
        setTotal(res.total || 0);
        setPages(res.pages || 1);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [appliedFilters, sortBy, currentPage]);

  const toggleDraftBrand = (brandIdStr) => {
    setDraftBrands((prev) =>
      prev.includes(brandIdStr)
        ? prev.filter((id) => id !== brandIdStr)
        : [...prev, brandIdStr]
    );
  };

  const applyPendingFilters = () => {
    setAppliedFilters((prev) => ({
      ...prev,
      category: draftCategory,
      brands: [...draftBrands],
      minPrice: draftMinPrice,
      maxPrice: draftMaxPrice,
      minRating: draftMinRating,
      inStockOnly: draftInStockOnly,
      isFlashSale: draftFlashSale,
    }));
    setCurrentPage(1);
    setMobileFilterOpen(false);
  };

  const resetFilters = () => {
    setDraftCategory('');
    setDraftBrands([]);
    setDraftMinPrice('');
    setDraftMaxPrice('');
    setDraftMinRating('');
    setDraftInStockOnly(false);
    setDraftFlashSale(false);
    setAppliedFilters({
      category: '',
      brands: [],
      minPrice: '',
      maxPrice: '',
      minRating: '',
      inStockOnly: false,
      isFlashSale: false,
      isFeatured: false,
      search: '',
    });
    setCurrentPage(1);
    setMobileFilterOpen(false);
  };

  const getActiveCategoryName = () => {
    if (!appliedFilters.category) return null;
    const found = categories.find((c) => String(c.id) === String(appliedFilters.category));
    return found ? found.name : null;
  };

  const sharedSidebarProps = {
    categories,
    brands,
    draftCategory,
    setDraftCategory,
    draftBrands,
    toggleDraftBrand,
    clearDraftBrands: () => setDraftBrands([]),
    draftMinPrice,
    setDraftMinPrice,
    draftMaxPrice,
    setDraftMaxPrice,
    draftMinRating,
    setDraftMinRating,
    draftInStockOnly,
    setDraftInStockOnly,
    draftFlashSale,
    setDraftFlashSale,
    onApply: applyPendingFilters,
    onClearAll: resetFilters,
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6">
      {/* Breadcrumb & Title Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-[#858E8B] mb-1">
            <span onClick={() => onNavigate('home')} className="hover:text-[#566E4E] cursor-pointer">
              Home
            </span>
            <span>/</span>
            <span
              onClick={resetFilters}
              className="hover:text-[#566E4E] cursor-pointer"
            >
              Catalog
            </span>
            {getActiveCategoryName() && (
              <>
                <span>/</span>
                <span className="text-[#37413F] font-semibold">{getActiveCategoryName()}</span>
              </>
            )}
            {appliedFilters.search && <span>/ Search: &quot;{appliedFilters.search}&quot;</span>}
          </div>
          <h1 className="text-2xl font-black text-[#252B2A] tracking-tight">
            {appliedFilters.isFlashSale
              ? '⚡ Flash Sale Deals'
              : appliedFilters.isFeatured
              ? 'Featured Products'
              : getActiveCategoryName()
              ? `${getActiveCategoryName()} Aisles`
              : appliedFilters.search
              ? `Search Results for "${appliedFilters.search}"`
              : 'All Everyday Essentials'}
          </h1>
          <p className="text-xs text-[#858E8B] mt-0.5">
            Showing {products.length} of {total} products found
          </p>
        </div>

        {/* Sorting & Compact Mobile Filter Button */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="md:hidden flex items-center gap-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-[#252B2A] px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer shadow-2xs"
          >
            <Filter className="w-3.5 h-3.5 text-[#566E4E]" />
            <span>Filter</span>
          </button>

          <div className="flex items-center gap-2 bg-white border border-slate-200 px-3 py-1.5 rounded-lg shadow-2xs">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#858E8B]" />
            <span className="text-xs text-[#858E8B] font-medium">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setCurrentPage(1);
              }}
              className="text-xs font-bold text-[#37413F] bg-transparent outline-none cursor-pointer"
            >
              <option value="popularity">Most Popular</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="best_rating">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Desktop Narrow Sidebar + Wide Product Listing */}
      <div className="flex flex-col md:flex-row items-start gap-6">
        {/* Desktop Sidebar (~220px) */}
        <aside className="hidden md:block w-[220px] shrink-0 bg-white p-4 rounded-xl border border-slate-200 shadow-2xs h-fit">
          <FilterSidebarContent {...sharedSidebarProps} />
        </aside>

        {/* Mobile Filter Drawer */}
        {mobileFilterOpen && (
          <div
            className="fixed inset-0 z-50 md:hidden bg-slate-900/50 backdrop-blur-xs flex"
            onClick={() => setMobileFilterOpen(false)}
          >
            <div
              className="w-72 max-w-[85vw] h-full bg-white p-4 overflow-y-auto shadow-2xl border-r border-slate-200"
              onClick={(e) => e.stopPropagation()}
            >
              <FilterSidebarContent
                {...sharedSidebarProps}
                onCloseMobile={() => setMobileFilterOpen(false)}
              />
            </div>
          </div>
        )}

        {/* Product Grid Area */}
        <div className="flex-1 min-w-0 w-full space-y-6">
          {loading ? (
            <div className="py-24 text-center text-[#858E8B] font-medium">Loading catalog items...</div>
          ) : products.length === 0 ? (
            <div className="bg-white rounded-xl p-12 text-center border border-slate-200">
              <div className="w-16 h-16 bg-slate-100 rounded-lg flex items-center justify-center mx-auto mb-3 text-[#858E8B]">
                <SlidersHorizontal className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-[#37413F]">No matching products found</h3>
              <p className="text-xs text-[#5F6967] mt-1 max-w-sm mx-auto">
                Try widening your price range, clearing active filters, or selecting another department.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 bg-[#566E4E] hover:bg-[#465B3F] text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors cursor-pointer"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3.5 sm:gap-4">
              {products.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          )}

          {/* Pagination */}
          {pages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                className="p-2 border border-slate-200 rounded-lg disabled:opacity-30 hover:bg-slate-100 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {[...Array(pages)].map((_, i) => (
                <button
                  key={i + 1}
                  type="button"
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-9 h-9 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    currentPage === i + 1
                      ? 'bg-[#566E4E] text-white shadow-2xs'
                      : 'border border-slate-200 hover:bg-slate-100 text-[#5F6967]'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                type="button"
                disabled={currentPage >= pages}
                onClick={() => setCurrentPage((prev) => Math.min(pages, prev + 1))}
                className="p-2 border border-slate-200 rounded-lg disabled:opacity-30 hover:bg-slate-100 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
