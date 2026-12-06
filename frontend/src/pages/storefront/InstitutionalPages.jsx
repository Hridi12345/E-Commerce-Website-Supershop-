import React, { useState, useEffect } from 'react';
import {
  MapPin, Phone, Clock, ChevronDown, Search,
  Mail, ShoppingCart, PackageCheck, Heart, UserCheck, Compass, Sparkles
} from 'lucide-react';
import { api } from '../../api';

// Dedicated About Us Section with visual banner, story, overview, ordering steps, and site guide
function AboutUsView({ onNavigate }) {
  const orderSteps = [
    {
      step: '01',
      title: 'Browse or Search Essentials',
      desc: 'Explore the Category Slider, homepage deals, or use the top search bar and Products filters to locate groceries by category, brand, or price.',
    },
    {
      step: '02',
      title: 'Add to Your Cart',
      desc: 'Hover over any product card and click Add to Cart, or open a product page to pick quantities, check product specs, and add items to your basket.',
    },
    {
      step: '03',
      title: 'Complete Express Checkout',
      desc: 'Proceed as a member or Guest Checkout, enter your delivery address, apply any promo code, and pay via Cash on Delivery, bKash, Nagad, Rocket, Cards, or BNPL.',
    },
    {
      step: '04',
      title: 'Receive & Track Doorstep Delivery',
      desc: 'Orders of ৳1,000+ qualify for free delivery (৳60 standard below ৳1,000). Follow real-time order milestones inside My Orders & Tracking.',
    },
  ];

  const siteTips = [
    {
      icon: Search,
      title: 'Smart Search & Filtering',
      desc: 'Type in the top search bar for instant product previews, or open Products to filter by department, brand, price range, rating, and in-stock status.',
    },
    {
      icon: Heart,
      title: 'Wishlist & Mini Cart Drawer',
      desc: 'Save everyday staples using the heart icon on any card, and open your Cart drawer anytime to adjust quantities or see how close you are to free delivery.',
    },
    {
      icon: UserCheck,
      title: 'Customer Portal & Returns',
      desc: 'Sign in to manage saved Dhaka and regional addresses, repeat past grocery baskets, view available coupons, and request 7-day RMA returns if anything arrives damaged.',
    },
    {
      icon: Compass,
      title: 'Help, FAQs & Store Hubs',
      desc: 'Visit Contact Us & FAQ for direct support (9:00 AM – 11:00 PM daily) via phone, email, or WhatsApp, or check Store Locator for nearby fulfillment hubs.',
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-12">
      {/* Uploaded About Us Hero Visual */}
      <div className="rounded-xl overflow-hidden border border-slate-200/90 shadow-xs bg-white">
        <img
          src="/images/about-us-banner.jpg"
          alt="SuShop Supershop — Wide Product Range, Quality Assured, Fast & Reliable Service"
          className="w-full h-auto object-cover block"
        />
      </div>

      {/* How SuShop Started & What SuShop Supershop Is */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">
        <section className="space-y-3 bg-white p-6 sm:p-7 rounded-xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
            <Sparkles className="w-4 h-4" />
            <span>Our Story</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#252B2A] tracking-tight">
            How SuShop Supershop Started
          </h1>
          <p className="text-sm text-[#5F6967] leading-relaxed">
            SuShop Supershop began with a simple everyday observation: households were spending too much time navigating traffic, crowded aisles, and uncertain product freshness just to buy daily groceries. We set out to build a modern neighborhood supershop that connects farm-fresh produce and trusted household brands directly with your kitchen.
          </p>
          <p className="text-sm text-[#5F6967] leading-relaxed">
            Starting from temperature-controlled fulfillment hubs in Dhaka—such as Banani, Dhanmondi, and Uttara—and expanding to regional hubs like Chattogram, SuShop combines careful local sourcing with fast doorstep logistics so families receive clean, fresh essentials right on schedule.
          </p>
        </section>

        <section className="space-y-3 bg-white p-6 sm:p-7 rounded-xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
            <PackageCheck className="w-4 h-4" />
            <span>Who We Are</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#252B2A] tracking-tight">
            What SuShop Supershop Is
          </h2>
          <p className="text-sm text-[#5F6967] leading-relaxed">
            SuShop Supershop is your one-stop online destination for everyday essentials. Our catalog brings together organic fresh fruits, farm vegetables, pasteurized dairy, rice &amp; cooking staples, tea &amp; beverages, personal care, baby care, and household cleaning supplies from reliable local and international brands.
          </p>
          <p className="text-sm text-[#5F6967] leading-relaxed">
            Every order is quality-checked before dispatch, backed by transparent BDT pricing, flexible digital and cash payment options, 60–120 minute express delivery across Dhaka Metropolitan areas, and a 7-day hassle-free return policy.
          </p>
        </section>
      </div>

      {/* How to Order */}
      <section className="space-y-5">
        <div className="border-b border-slate-200 pb-4">
          <h2 className="text-xl sm:text-2xl font-black text-[#252B2A] tracking-tight">
            How to Order
          </h2>
          <p className="text-xs sm:text-sm text-[#5F6967] mt-1">
            Place your grocery order in four quick steps from any phone or computer.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {orderSteps.map((item) => (
            <div
              key={item.step}
              className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-2xs space-y-2.5 flex flex-col"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#F0F4EB] text-emerald-800 font-black text-xs border border-slate-200/70">
                {item.step}
              </span>
              <h3 className="text-sm font-bold text-[#37413F]">{item.title}</h3>
              <p className="text-xs text-[#5F6967] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About This Website */}
      <section className="space-y-5">
        <div className="border-b border-slate-200 pb-4">
          <h2 className="text-xl sm:text-2xl font-black text-[#252B2A] tracking-tight">
            About This Website
          </h2>
          <p className="text-xs sm:text-sm text-[#5F6967] mt-1">
            Helpful features built into SuShop to make weekly shopping faster and easier.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {siteTips.map((tip) => {
            const Icon = tip.icon;
            return (
              <div
                key={tip.title}
                className="bg-[#F0F4EB]/70 p-5 rounded-xl border border-slate-200/90 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 text-emerald-700 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-[#37413F]">{tip.title}</h3>
                  <p className="text-xs sm:text-[13px] text-[#5F6967] leading-relaxed">{tip.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {onNavigate && (
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('plp')}
              className="bg-[#566E4E] hover:bg-[#465B3F] text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer shadow-xs"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Start Shopping</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('faq')}
              className="bg-white hover:bg-slate-50 text-[#37413F] border border-slate-200 text-xs sm:text-sm font-bold px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
            >
              Visit Contact Us &amp; FAQ
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

// Standard CMS document viewer for policy pages
function PolicyDocumentView({ slug }) {
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.getPage(slug)
      .then(p => setPage(p))
      .catch(() => { })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="py-24 text-center text-[#858E8B]">Loading document...</div>;
  if (!page) return <div className="py-24 text-center text-[#5F6967]">Document not found.</div>;

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-2xl sm:text-3xl font-black text-[#252B2A] tracking-tight">{page.title}</h1>
        <p className="text-xs text-[#858E8B] mt-1">Official Policy Document • SuShop Everyday Essentials</p>
      </div>

      <div
        className="prose prose-slate max-w-none text-xs text-[#5F6967] leading-relaxed"
        dangerouslySetInnerHTML={{ __html: page.content }}
      />
    </div>
  );
}

// 1. Content Page Viewer (Privacy, Terms, Returns, Timelines, About)
export function ContentPageView({ slug, onNavigate }) {
  if (slug === 'about-us') {
    return <AboutUsView onNavigate={onNavigate} />;
  }
  return <PolicyDocumentView slug={slug} />;
}

// 2. Store & Warehouse Locator with interactive cards & service badges
export function StoreLocatorView({ onNavigate }) {
  const [stores, setStores] = useState([]);
  const [searchCity, setSearchCity] = useState('');

  useEffect(() => {
    api.getStoreLocations().then(s => setStores(s || []));
  }, []);

  const filtered = stores.filter(s =>
    s.city.toLowerCase().includes(searchCity.toLowerCase()) ||
    s.name.toLowerCase().includes(searchCity.toLowerCase())
  );

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="max-w-xl">
        <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded uppercase tracking-wider">
          Physical Presence
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-[#252B2A] mt-1">Store & Warehouse Locator</h1>
        <p className="text-xs text-[#5F6967] mt-1">
          Find your nearest SuShop Mega Central Hub, Cold Storage Warehouse, or Express Pickup Point.
        </p>

        <div className="relative mt-4">
          <input
            type="text"
            placeholder="Search by city or area (e.g. Banani, Uttara, Mirpur, Chattogram)..."
            value={searchCity}
            onChange={(e) => setSearchCity(e.target.value)}
            className="w-full bg-white border border-slate-200 pl-9 pr-3 py-2.5 rounded-lg text-xs text-[#252B2A] placeholder:text-[#9AA3A0] outline-none focus:border-emerald-500 font-semibold shadow-xs"
          />
          <Search className="w-4 h-4 text-[#858E8B] absolute left-3 top-3" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((s) => (
          <div key={s.id} className="bg-white p-5 rounded-lg border border-slate-200 shadow-xs space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-emerald-700 mb-1">
                <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {s.city}</span>
                <span className="text-[10px] bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded">Hub #{s.id}</span>
              </div>
              <h3 className="text-sm font-black text-[#37413F]">{s.name}</h3>
              <p className="text-xs text-[#5F6967] mt-1 leading-relaxed">{s.address}</p>
            </div>

            <div className="pt-3 border-t border-slate-100 text-xs space-y-1.5 text-[#858E8B]">
              <p className="flex items-center gap-2 font-medium"><Clock className="w-3.5 h-3.5 text-[#858E8B]" /> {s.hours}</p>
              <p className="flex items-center gap-2 font-mono"><Phone className="w-3.5 h-3.5 text-[#858E8B]" /> {s.phone}</p>
              <div className="flex flex-wrap gap-1 pt-1">
                {s.services?.map((srv, idx) => (
                  <span key={idx} className="text-[10px] bg-slate-100 text-[#5F6967] px-2 py-0.5 rounded font-semibold">
                    {srv}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Business contact details aligned with Store Locator's primary hub (#1)
const CONTACT_DETAILS = {
  address: 'SuShop Central Hub & Mega Supermarket, Plot 24, Road 11, Banani, Dhaka-1213',
  phoneDisplay: '+880 9610-SUSHOP',
  phoneHref: 'tel:+8809610787467',
  email: 'support@sushop.com',
  whatsappDisplay: '[+880 1711-111111]',
  whatsappHref: 'https://wa.me/8801000000000?text=Hello%20SuShop,%20I%20have%20a%20question.',
  hours: '9:00 AM – 11:00 PM (Open 7 Days a Week)',
};

// Interactive FAQ items aligned with current SuShop policies & operations
const DEFAULT_FAQS = [
  {
    q: 'What areas do you deliver to?',
    a: 'We deliver across Dhaka Metropolitan areas (including Banani, Gulshan, Dhanmondi, Uttara, Mirpur, Mohammadpur, and Bashundhara), Dhaka suburbs (Savar, Gazipur, Narayanganj), and major regional hubs including Chattogram, Sylhet, Rajshahi, Khulna, Barishal, Rangpur, Mymensingh, Cumilla, Bogura, and Cox’s Bazar.',
  },
  {
    q: 'How can I place an order?',
    a: 'Browse our aisles or use the search bar to find your groceries, click Add to Cart on the items you need, and open your cart to review quantities. You can complete your order anytime through Express Checkout using either a registered account or Guest Checkout.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept Cash on Delivery (COD), mobile wallets (bKash, Nagad, Rocket), debit and credit cards (Visa, Mastercard, Amex via SSLCommerz), and Buy Now Pay Later (BNPL).',
  },
  {
    q: 'How much are the delivery charges?',
    a: 'Delivery is free on all orders of ৳1,000 or more. Orders below ৳1,000 carry a standard delivery fee of ৳60 (express delivery surcharges apply where selected).',
  },
  {
    q: 'How long does delivery take?',
    a: 'Express doorstep delivery within Dhaka Metropolitan areas takes 60 to 120 minutes. Standard same-day delivery completes within 6 hours, while deliveries to outer suburbs and regional hubs typically arrive the next day.',
  },
  {
    q: 'Can I modify or cancel my order?',
    a: 'Yes. Orders may be cancelled or adjusted free of charge prior to warehouse picking. Once your order has been picked or dispatched, please reach out to our support team right away or request a return after delivery.',
  },
  {
    q: 'What should I do if I receive a damaged or incorrect product?',
    a: 'If any item arrives damaged, expired, or incorrect, please contact us on WhatsApp or phone immediately, or submit a Return Merchandise Authorization (RMA) request from your Customer Portal within 7 days so our courier can pick it up.',
  },
  {
    q: 'Are the products fresh and authentic?',
    a: 'Yes. Our fresh fruits, vegetables, and dairy are sourced daily and kept in temperature-controlled storage before dispatch, while all packaged food and household items come strictly from authorized brands.',
  },
  {
    q: 'Can I return or exchange a product?',
    a: 'Eligible damaged, expired, or incorrect groceries can be returned within 7 days of delivery through your Customer Portal. Refunds are processed within 1–3 business days for digital payments, or as instant credit/bank transfer for Cash on Delivery. [Add any specific exchange conditions here if applicable.]',
  },
  {
    q: 'How can I track my order?',
    a: 'Once your order is placed, you can track its real-time preparation stages and courier tracking details anytime from the My Orders & Tracking section of your Customer Portal.',
  },
  {
    q: 'How can I contact customer support?',
    a: 'Our support team is available daily from 9:00 AM – 11:00 PM. You can call +880 9610-SUSHOP, email support@sushop.com, or chat with us directly on WhatsApp using the contact details on this page.',
  },
];

// 3. Clean Two-Column Contact Us & Interactive FAQ Section
export function FAQHubView() {
  const [openIndex, setOpenIndex] = useState(null);
  const [primaryStore, setPrimaryStore] = useState(null);

  useEffect(() => {
    api.getStoreLocations()
      .then((stores) => {
        if (Array.isArray(stores) && stores.length > 0) {
          setPrimaryStore(stores[0]);
        }
      })
      .catch(() => { });
  }, []);

  const primaryAddress = primaryStore
    ? `${primaryStore.name}, ${primaryStore.address}`
    : CONTACT_DETAILS.address;

  const toggleQuestion = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* ================= LEFT COLUMN: CONTACT WITH US ================= */}
        <section className="space-y-7">
          <div className="space-y-3 border-b border-slate-200 pb-6">
            <h1 className="text-2xl sm:text-3xl font-black text-[#252B2A] tracking-tight">
              Contact with Us
            </h1>
            <p className="text-sm text-[#5F6967] leading-relaxed">
              Have questions about your orders, products, or delivery? We&apos;re here to help. Feel free to reach out to us through any of the following channels.
            </p>
          </div>

          <div className="divide-y divide-slate-200/80 border-b border-slate-200">
            {/* Address */}
            <div className="py-4 first:pt-0 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#F0F4EB] border border-slate-200/80 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="space-y-0.5 min-w-0">
                <span className="text-xs font-bold uppercase tracking-wider text-[#858E8B] block">
                  Address
                </span>
                <p className="text-sm font-semibold text-[#37413F] leading-snug">
                  {primaryAddress}
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="py-4 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#F0F4EB] border border-slate-200/80 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                <Phone className="w-4 h-4" />
              </div>
              <div className="space-y-0.5 min-w-0">
                <span className="text-xs font-bold uppercase tracking-wider text-[#858E8B] block">
                  Phone
                </span>
                <a
                  href={CONTACT_DETAILS.phoneHref}
                  className="text-sm font-semibold text-[#37413F] hover:text-emerald-700 transition-colors inline-block"
                >
                  {CONTACT_DETAILS.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="py-4 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#F0F4EB] border border-slate-200/80 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                <Mail className="w-4 h-4" />
              </div>
              <div className="space-y-0.5 min-w-0">
                <span className="text-xs font-bold uppercase tracking-wider text-[#858E8B] block">
                  Email
                </span>
                <a
                  href={`mailto:${CONTACT_DETAILS.email}`}
                  className="text-sm font-semibold text-[#37413F] hover:text-emerald-700 transition-colors inline-block break-all"
                >
                  {CONTACT_DETAILS.email}
                </a>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="py-4 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#F0F4EB] border border-slate-200/80 flex items-center justify-center shrink-0 mt-0.5">
                <img
                  src="/images/whatsapp-icon.png"
                  alt="WhatsApp"
                  className="w-5 h-5 object-contain"
                />
              </div>
              <div className="space-y-0.5 min-w-0">
                <span className="text-xs font-bold uppercase tracking-wider text-[#858E8B] block">
                  WhatsApp
                </span>
                <a
                  href={CONTACT_DETAILS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-[#37413F] hover:text-emerald-700 transition-colors inline-flex items-center gap-2"
                >
                  <span>{CONTACT_DETAILS.whatsappDisplay}</span>
                  <span className="text-xs font-bold text-emerald-700 underline underline-offset-2">
                    Chat Now
                  </span>
                </a>
              </div>
            </div>

            {/* Business Hours */}
            <div className="py-4 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#F0F4EB] border border-slate-200/80 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                <Clock className="w-4 h-4" />
              </div>
              <div className="space-y-0.5 min-w-0">
                <span className="text-xs font-bold uppercase tracking-wider text-[#858E8B] block">
                  Business Hours
                </span>
                <p className="text-sm font-semibold text-[#37413F] leading-snug">
                  {CONTACT_DETAILS.hours}
                </p>
              </div>
            </div>
          </div>

          <p className="text-sm text-[#5F6967] leading-relaxed pt-1">
            We&apos;re always happy to assist you. Your satisfaction matters to us!
          </p>
        </section>

        {/* ================= RIGHT COLUMN: FREQUENTLY ASKED QUESTIONS ================= */}
        <section className="space-y-6">
          <div className="border-b border-slate-200 pb-6">
            <h2 className="text-2xl sm:text-3xl font-black text-[#252B2A] tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border-b border-slate-200">
            {DEFAULT_FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleQuestion(idx)}
                    className="w-full py-3.5 text-left flex items-center justify-between gap-4 cursor-pointer group focus:outline-none"
                  >
                    <span className={`text-sm font-bold leading-snug transition-colors ${isOpen ? 'text-emerald-700' : 'text-[#37413F] group-hover:text-emerald-700'
                      }`}>
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-emerald-700' : 'text-[#858E8B] group-hover:text-emerald-700'
                        }`}
                    />
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-4 pr-6 text-xs sm:text-sm text-[#5F6967] leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
