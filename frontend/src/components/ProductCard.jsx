import React from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function ProductCard({ product, onNavigate }) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const p = product;
  const inWishlist = isInWishlist(p.id);
  const effectivePrice = p.sale_price || p.base_price;
  const hasDiscount = p.sale_price && p.base_price && p.sale_price < p.base_price;
  const discountPct = p.flash_sale_discount_pct
    ? Math.round(p.flash_sale_discount_pct)
    : hasDiscount
    ? Math.round(((p.base_price - p.sale_price) / p.base_price) * 100)
    : 0;

  const handleOpenProduct = () => {
    if (onNavigate && p.slug) {
      onNavigate('pdp', { slug: p.slug });
    }
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(p, null, 1);
  };

  return (
    <div className="bg-[#C1C8B3] rounded-lg border border-[#ADB59E] hover:border-emerald-700 shadow-2xs hover:shadow-md transition-all duration-200 h-full flex flex-col justify-between overflow-hidden group">
      {/* Upper Image Area (Clean, No Overlay Button) */}
      <div
        className="relative aspect-[5/4] w-full bg-white overflow-hidden cursor-pointer"
        onClick={handleOpenProduct}
      >
        <img
          src={p.thumbnail || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400'}
          alt={p.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain p-2.5 group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />

        {/* Discount Badge - Upper Left (-XX%) */}
        {discountPct > 0 && (
          <span className="absolute top-2 left-2 z-10 bg-rose-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider shadow-xs">
            -{discountPct}%
          </span>
        )}

        {/* Wishlist Heart Button - Upper Right */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(p);
          }}
          className={`absolute top-2 right-2 z-10 w-7 h-7 rounded-md flex items-center justify-center border transition-colors cursor-pointer shadow-xs ${
            inWishlist
              ? 'bg-rose-50 text-rose-600 border-rose-200'
              : 'bg-white/95 text-[#858E8B] hover:text-rose-600 hover:bg-rose-50 border-slate-200/80'
          }`}
          title={inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
          aria-label={inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart className={`w-3.5 h-3.5 ${inWishlist ? 'fill-current text-rose-500' : ''}`} />
        </button>
      </div>

      {/* Lower Details & Hover-Reveal Add to Cart Area Below Product Name & Price */}
      <div className="p-3 flex flex-col flex-1 justify-between">
        <div>
          <h3
            onClick={handleOpenProduct}
            className="text-xs sm:text-[13px] font-bold text-[#252B2A] line-clamp-2 min-h-[32px] leading-snug hover:text-emerald-900 transition-colors cursor-pointer"
          >
            {p.name}
          </h3>

          {/* Pricing Row: High-Contrast Charcoal on Sage Card */}
          <div className="flex items-baseline gap-2 mt-1.5 flex-wrap">
            <span className="text-[15px] font-black text-[#252B2A]">
              ৳{effectivePrice}
            </span>
            {hasDiscount && (
              <span className="text-xs text-[#4F5856] line-through">
                ৳{p.base_price}
              </span>
            )}
          </div>
        </div>

        {/* Add to Cart Button below price: reveals on card hover, switches to Cart Icon ONLY on button hover */}
        <div className="mt-2 h-8 opacity-100 sm:opacity-0 sm:translate-y-1.5 sm:pointer-events-none sm:group-hover:opacity-100 sm:group-hover:translate-y-0 sm:group-hover:pointer-events-auto sm:group-focus-within:opacity-100 sm:group-focus-within:translate-y-0 sm:group-focus-within:pointer-events-auto transition-all duration-200 ease-out">
          <button
            type="button"
            onClick={handleAddToCart}
            aria-label="Add to Cart"
            className="group/cartbtn relative w-full h-full bg-[#566E4E] hover:bg-[#465B3F] text-white text-xs font-bold rounded-md transition-colors duration-200 flex items-center justify-center overflow-hidden cursor-pointer shadow-xs"
          >
            <span className="transition-all duration-200 group-hover/cartbtn:opacity-0 group-hover/cartbtn:scale-75">
              Add to Cart
            </span>
            <ShoppingCart className="w-4 h-4 text-white absolute opacity-0 scale-75 transition-all duration-200 group-hover/cartbtn:opacity-100 group-hover/cartbtn:scale-100" />
          </button>
        </div>
      </div>
    </div>
  );
}
