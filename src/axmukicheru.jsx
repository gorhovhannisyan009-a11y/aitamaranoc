import React, { useState } from "react";

const CATEGORIES = [
  { id: 1, name: "Առանձնատներ", icon: "🏡" },
  { id: 2, name: "Frame houses", icon: "⛺" },
  { id: 3, name: "Տնակներ", icon: "🛖" },
  { id: 4, name: "Փակ լողավազան", icon: "🏊" },
  { id: 5, name: "Աղմուկից հեռու", icon: "🌲" },
  { id: 6, name: "Շքեղ տեսարան", icon: "🏔️" },
  { id: 7, name: "Պահանջված", icon: "🔥" },
  { id: 8, name: "Լճի ափին", icon: "🌊" },
  { id: 9, name: "Գետի ափին", icon: "🏞️" },
  { id: 10, name: "Տաղավար", icon: "⛱️" },
  { id: 11, name: "Հյուրանոցներ", icon: "🏨" },
  { id: 12, name: "Դիզայն", icon: "✨" },
  { id: 13, name: "Նոր", icon: "🆕" },
  { id: 14, name: "Բնակարաններ", icon: "🏢" },
];

const REGIONS = [
  { name: "Դիլիջան", count: 179 },
  { name: "Ծաղկաձոր", count: 104 },
  { name: "Աշտարակ", count: 36 },
  { name: "Գառնի", count: 35 },
  { name: "Ջերմուկ", count: 25 },
  { name: "Երևան", count: 24 },
  { name: "Գյուլագարակ", count: 24 },
  { name: "Ձորաղբյուր", count: 21 },
  { name: "Բյուրական", count: 20 },
  { name: "Ստեփանավան", count: 18 },
  { name: "Սևան", count: 16 },
  { name: "Աղվերան", count: 5 },
];

const OFFERS_DATA = [
  {
    id: 1,
    section: "best",
    region: "Դիլիջան",
    price: 45000,
    guests: 6,
    rooms: 3,
    pool: "Առանց լողավազանի",
    rating: 5,
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    section: "best",
    region: "Բջնի",
    price: 45000,
    guests: 4,
    rooms: 1,
    pool: "Առանց լողավազանի",
    rating: 5,
    image: "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    section: "best",
    region: "Գառնի",
    price: 70000,
    guests: 30,
    rooms: 4,
    pool: "Բաց, Տաքացվող",
    rating: 5,
    image: "https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    section: "best",
    region: "Ծաղկաձոր",
    price: 35000,
    guests: 6,
    rooms: 4,
    pool: "Առանց լողավազանի",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    section: "regular",
    region: "Գյուլագարակ",
    price: 45000,
    guests: 6,
    rooms: 3,
    pool: "Առանց լողավազանի",
    rating: 5,
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    section: "regular",
    region: "Դիլիջան",
    price: 25000,
    guests: 6,
    rooms: 3,
    pool: "Առանց լողավազանի",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 7,
    section: "regular",
    region: "Աղվերան",
    price: 70000,
    guests: 3,
    rooms: 2,
    pool: "Առանց լողավազանի",
    rating: 5,
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 8,
    section: "regular",
    region: "Ջերմուկ",
    price: 38000,
    guests: 2,
    rooms: 1,
    pool: "Առանց լողավազանի",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1505843513577-22bb7d21e455?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 9,
    section: "regular",
    region: "Ապարան",
    price: 58000,
    guests: 2,
    rooms: 1,
    pool: "Առանց լողավազանի",
    rating: 5,
    image: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 10,
    section: "regular",
    region: "Դիլիջան",
    price: 150000,
    guests: 20,
    rooms: 6,
    pool: "Բաց, Տաքացվող",
    rating: 5,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Axmukicheru() {
  // Նախնական ակտիվ բաժինը՝ 5 ("Աղմուկից հեռու")
  const [activeCategory, setActiveCategory] = useState(5);
  const [selectedRegions, setSelectedRegions] = useState([]);
  const [currency, setCurrency] = useState("֏");
  const [guestsCount, setGuestsCount] = useState(1);
  const [overnight, setOvernight] = useState("Բոլորը");
  const [roomsCount, setRoomsCount] = useState("Բոլորը");
  const [poolType, setPoolType] = useState("Բոլորը");
  const [currentPage, setCurrentPage] = useState(1);
  const [favorites, setFavorites] = useState([]);

  const toggleRegion = (regionName) => {
    setSelectedRegions((prev) =>
      prev.includes(regionName)
        ? prev.filter((r) => r !== regionName)
        : [...prev, regionName]
    );
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const convertPrice = (amdPrice) => {
    if (currency === "$") return `${Math.round(amdPrice / 390)} $`;
    if (currency === "€") return `${Math.round(amdPrice / 420)} €`;
    if (currency === "₽") return `${Math.round(amdPrice / 4.2)} ₽`;
    return `${amdPrice.toLocaleString()} ֏`;
  };

  // Ֆիլտրման տրամաբանություն
  const filteredOffers = OFFERS_DATA.filter((offer) => {
    if (selectedRegions.length > 0 && !selectedRegions.includes(offer.region)) {
      return false;
    }
    if (offer.guests < guestsCount) return false;
    if (roomsCount !== "Բոլորը") {
      if (roomsCount === "6 և ավելի" && offer.rooms < 6) return false;
      if (roomsCount !== "6 և ավելի" && offer.rooms !== Number(roomsCount))
        return false;
    }
    if (poolType !== "Բոլորը" && !offer.pool.includes(poolType)) {
      return false;
    }
    return true;
  });

  const bestOffers = filteredOffers.filter((o) => o.section === "best");
  const regularOffers = filteredOffers.filter((o) => o.section === "regular");

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-gray-800 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center text-white font-bold text-xl">
              A
            </div>
            <span className="text-xl font-extrabold tracking-tight text-gray-900">
              AMARANOC<span className="text-orange-500">.AM</span>
            </span>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
            <a href="#home" className="text-orange-500 font-semibold">
              Գլխավոր
            </a>
            <a href="#discounts" className="hover:text-orange-500 transition">
              Զեղչեր
            </a>
            <a href="#services" className="hover:text-orange-500 transition">
              Ծառայություններ
            </a>
            <a href="#about" className="hover:text-orange-500 transition">
              Մեր մասին
            </a>
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-gray-500">
              <button className="text-gray-900 font-bold">հայ</button>
              <span>|</span>
              <button className="hover:text-gray-900">en</button>
              <span>|</span>
              <button className="hover:text-gray-900">ру</button>
            </div>
            <button className="p-2 rounded-full hover:bg-gray-100 transition">
              ❤️
            </button>
            <button className="px-4 py-2 rounded-full border border-gray-300 text-sm font-medium hover:border-orange-500 hover:text-orange-500 transition">
              Մուտք
            </button>
          </div>
        </div>
      </header>

      {/* Top Categories Bar */}
      <div className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar pb-1">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex flex-col items-center gap-1.5 min-w-fit pb-2 border-b-2 transition-all ${isActive
                    ? "border-orange-500 text-orange-500 font-semibold"
                    : "border-transparent text-gray-500 hover:text-gray-800"
                    }`}
                >
                  <span className="text-2xl">{cat.icon}</span>
                  <span className="text-xs whitespace-nowrap">{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Sidebar Filters */}
          <aside className="w-full lg:w-[290px] shrink-0 bg-white rounded-2xl border border-gray-200 p-5 h-fit space-y-6">
            {/* Տարածաշրջան */}
            <div>
              <h3 className="font-bold text-sm text-gray-900 mb-3">
                Տարածաշրջան
              </h3>
              <div className="max-h-52 overflow-y-auto space-y-2 pr-2">
                {REGIONS.map((region) => (
                  <label
                    key={region.name}
                    className="flex items-center justify-between text-sm cursor-pointer hover:text-orange-500"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={selectedRegions.includes(region.name)}
                        onChange={() => toggleRegion(region.name)}
                        className="rounded text-orange-500 focus:ring-orange-500"
                      />
                      <span>{region.name}</span>
                    </div>
                    <span className="text-xs text-gray-400">{region.count}</span>
                  </label>
                ))}
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* Արժեք */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-sm text-gray-900">Արժեք</h3>
                <div className="flex gap-1">
                  {["֏", "$", "€", "₽"].map((cur) => (
                    <button
                      key={cur}
                      onClick={() => setCurrency(cur)}
                      className={`w-7 h-7 rounded-full text-xs font-semibold transition ${currency === cur
                        ? "bg-orange-500 text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                    >
                      {cur}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  placeholder="Սկսած"
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500"
                />
                <span className="text-gray-400">-</span>
                <input
                  type="number"
                  placeholder="Մինչև"
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500"
                />
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* Մարդկանց թույլատրելի քանակ */}
            <div>
              <h3 className="font-bold text-sm text-gray-900 mb-3">
                Մարդկանց թույլատրելի քանակ
              </h3>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setGuestsCount(Math.max(1, guestsCount - 1))}
                  className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 font-bold"
                >
                  -
                </button>
                <span className="w-12 text-center font-semibold text-sm">
                  {guestsCount}
                </span>
                <button
                  onClick={() => setGuestsCount(guestsCount + 1)}
                  className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 font-bold"
                >
                  +
                </button>
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* Գիշերակացի առկայություն */}
            <div>
              <h3 className="font-bold text-sm text-gray-900 mb-3">
                Գիշերակացի առկայություն
              </h3>
              <div className="flex flex-wrap gap-2">
                {["Բոլորը", "Այո", "Ոչ"].map((item) => (
                  <button
                    key={item}
                    onClick={() => setOvernight(item)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition ${overnight === item
                      ? "bg-gray-900 text-white border-gray-900"
                      : "bg-white text-gray-700 border-gray-200 hover:border-gray-400"
                      }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* Սենյակների քանակ */}
            <div>
              <h3 className="font-bold text-sm text-gray-900 mb-3">
                Սենյակների քանակ
              </h3>
              <div className="flex flex-wrap gap-2">
                {["Բոլորը", "1", "2", "3", "4", "5", "6 և ավելի"].map((room) => (
                  <button
                    key={room}
                    onClick={() => setRoomsCount(room)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${roomsCount === room
                      ? "bg-gray-900 text-white border-gray-900"
                      : "bg-white text-gray-700 border-gray-200 hover:border-gray-400"
                      }`}
                  >
                    {room}
                  </button>
                ))}
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* Լողավազան */}
            <div>
              <h3 className="font-bold text-sm text-gray-900 mb-3">
                Լողավազան
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "Բոլորը",
                  "Բաց",
                  "Փակ",
                  "Տաքացվող",
                  "Առանց լողավազանի",
                ].map((pool) => (
                  <button
                    key={pool}
                    onClick={() => setPoolType(pool)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${poolType === pool
                      ? "bg-gray-900 text-white border-gray-900"
                      : "bg-white text-gray-700 border-gray-200 hover:border-gray-400"
                      }`}
                  >
                    {pool}
                  </button>
                ))}
              </div>
            </div>

            {/* Reset Filters */}
            <button
              onClick={() => {
                setSelectedRegions([]);
                setGuestsCount(1);
                setOvernight("Բոլորը");
                setRoomsCount("Բոլորը");
                setPoolType("Բոլորը");
              }}
              className="w-full py-2.5 rounded-xl bg-orange-50 text-orange-600 text-xs font-semibold hover:bg-orange-100 transition"
            >
              Մաքրել ֆիլտրերը
            </button>
          </aside>

          {/* Right Offers Section */}
          <div className="flex-1 space-y-10">
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="px-4 py-2 rounded-full bg-orange-500 text-white text-xs font-semibold">
                  🌲 Աղմուկից հեռու
                </span>
                <span className="text-sm text-gray-500">
                  ({filteredOffers.length} առաջարկ)
                </span>
              </div>

              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-xs font-semibold hover:border-orange-500 transition">
                <span>🗺️</span>
                <span>Քարտեզ</span>
              </button>
            </div>

            {/* Լավագույն առաջարկներ */}
            {bestOffers.length > 0 && (
              <section>
                <h2 className="text-lg font-bold text-gray-900 mb-5">
                  Լավագույն առաջարկներ
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {bestOffers.map((offer) => (
                    <OfferCard
                      key={offer.id}
                      offer={offer}
                      priceText={convertPrice(offer.price)}
                      isFavorite={favorites.includes(offer.id)}
                      onToggleFavorite={() => toggleFavorite(offer.id)}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Սովորական առաջարկներ */}
            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-5">
                Սովորական առաջարկներ
              </h2>
              {regularOffers.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {regularOffers.map((offer) => (
                    <OfferCard
                      key={offer.id}
                      offer={offer}
                      priceText={convertPrice(offer.price)}
                      isFavorite={favorites.includes(offer.id)}
                      onToggleFavorite={() => toggleFavorite(offer.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-2xl p-10 text-center text-gray-500 border border-gray-200">
                  Ընտրված ֆիլտրերով առաջարկներ չեն գտնվել։
                </div>
              )}
            </section>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 pt-6">
              {[1, 2, 3, "...", 31].map((page, idx) => (
                <button
                  key={idx}
                  onClick={() => typeof page === "number" && setCurrentPage(page)}
                  className={`w-9 h-9 rounded-full text-sm font-medium transition ${currentPage === page
                    ? "bg-orange-500 text-white"
                    : "bg-white border border-gray-200 text-gray-700 hover:border-orange-500"
                    }`}
                >
                  {page}
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

/* Առանձին քարտի կոմպոնենտ */
function OfferCard({ offer, priceText, isFavorite, onToggleFavorite }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-lg transition group">
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={offer.image}
          alt={offer.region}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />
        <button
          onClick={onToggleFavorite}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition"
        >
          {isFavorite ? "❤️" : "🤍"}
        </button>
        <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-black/60 text-white text-xs font-medium backdrop-blur-sm">
          Աղմուկից հեռու
        </span>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-sm font-semibold text-gray-800">
            <span>📍</span>
            <span>{offer.region}</span>
          </div>
          <div className="flex items-center gap-1 text-xs font-bold bg-orange-50 text-orange-600 px-2 py-1 rounded-lg">
            <span>⭐</span>
            <span>{offer.rating}</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-xs text-gray-500 pt-1 border-t border-gray-100">
          <div className="flex items-center gap-1" title="Մարդկանց քանակ">
            <span>👥</span>
            <span>{offer.guests}</span>
          </div>
          <div className="flex items-center gap-1" title="Սենյակների քանակ">
            <span>🛏️</span>
            <span>{offer.rooms}</span>
          </div>
          <div className="flex items-center gap-1 truncate" title={offer.pool}>
            <span>🏊</span>
            <span className="truncate">{offer.pool}</span>
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between">
          <div>
            <span className="text-lg font-extrabold text-orange-500">
              {priceText}
            </span>
            <span className="text-xs text-gray-400"> / օր</span>
          </div>
          <button className="px-3.5 py-1.5 rounded-xl bg-gray-900 text-white text-xs font-semibold hover:bg-orange-500 transition">
            Դիտել
          </button>
        </div>
      </div>
    </div>
  );
}
