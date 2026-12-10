import React, { useState, useMemo } from "react";

const INITIAL_OFFERS = [
  {
    id: 1645,
    title: "Առանձնատուն Աշտարակում՝ փակ տաքացվող լողավազանով",
    region: "Աշտարակ",
    pricePerDay: 75000,
    currency: "֏",
    guests: 15,
    bedrooms: 3,
    heatedPool: true,
    poolSize: "5x3 մ",
    isPopular: true,
    image:
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1000&q=80",
    amenities: [
      "Փակ տաքացվող լողավազան",
      "Փակ տաղավար",
      "Մանղալ, շամփուր",
      "Wi-Fi",
      "TV",
      "Նվագարկիչ",
      "Օդորակիչ",
    ],
    url: "https://amaranoc.am/am/offers/1645",
  },
  {
    id: 1469,
    title: "Շքեղ առանձնատուն Սևանում՝ լողավազանով և ջակուզիով",
    region: "Սևան",
    pricePerDay: 110000,
    currency: "֏",
    guests: 20,
    bedrooms: 4,
    heatedPool: true,
    poolSize: "6x4 մ",
    isPopular: true,
    image:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=80",
    amenities: [
      "Փակ տաքացվող լողավազան",
      "Բաց լողավազան",
      "Շոգեբաղնիք",
      "Ջակուզի",
      "Փակ տաղավար",
      "Մանղալ, շամփուր",
    ],
    url: "https://amaranoc.am/am/offers/1469",
  },
  {
    id: 1489,
    title: "Հանգստի տուն փակ լողավազանով և շոգեբաղնիքով",
    region: "Ծաղկաձոր",
    pricePerDay: 95000,
    currency: "֏",
    guests: 12,
    bedrooms: 3,
    heatedPool: false,
    poolSize: "4.5x3 մ",
    isPopular: false,
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80",
    amenities: [
      "Փակ լողավազան",
      "Բաց լողավազան",
      "Շոգեբաղնիք",
      "Բաց տաղավար",
      "Սպասք",
      "Մանղալ, շամփուր",
      "Նվագարկիչ",
    ],
    url: "https://amaranoc.am/am/offers/1489",
  },
  {
    id: 544,
    title: "Ընդարձակ առանձնատուն տաղավարով և փակ լողավազանով",
    region: "Աբովյան",
    pricePerDay: 85000,
    currency: "֏",
    guests: 35,
    bedrooms: 3,
    heatedPool: true,
    poolSize: "4x6 մ",
    isPopular: true,
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
    amenities: [
      "Փակ տաքացվող լողավազան",
      "Տաղավար (մինչև 40 անձ)",
      "Մանղալ, շամփուր",
      "Սպասք",
      "Wi-Fi",
    ],
    url: "https://amaranoc.am/am/offers/544",
  },
  {
    id: 453,
    title: "Հարմարավետ ամառանոց՝ ամբողջ տարին գործող լողավազանով",
    region: "Դիլիջան",
    pricePerDay: 70000,
    currency: "֏",
    guests: 10,
    bedrooms: 2,
    heatedPool: true,
    poolSize: "4.5x3 մ",
    isPopular: false,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
    amenities: [
      "Փակ տաքացվող լողավազան",
      "Մանղալ, շամփուր",
      "Wi-Fi",
      "Ավտոկայանատեղի",
    ],
    url: "https://amaranoc.am/am/offers/453",
  },
  {
    id: 1702,
    title: "Ժամանակակից վիլլա՝ փակ լողավազանով և մաքուր օդում",
    region: "Երևան (Ձորաղբյուր)",
    pricePerDay: 120000,
    currency: "֏",
    guests: 18,
    bedrooms: 4,
    heatedPool: true,
    poolSize: "7x3.5 մ",
    isPopular: true,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
    amenities: [
      "Փակ տաքացվող լողավազան",
      "Շոգեբաղնիք",
      "Տաղավար",
      "Մանղալ, շամփուր",
      "Wi-Fi",
      "TV",
    ],
    url: "https://amaranoc.am/am/offers/1702",
  },
];

const REGIONS = [
  "Բոլորը",
  "Աշտարակ",
  "Սևան",
  "Ծաղկաձոր",
  "Աբովյան",
  "Դիլիջան",
  "Երևան (Ձորաղբյուր)",
];

const ITEMS_PER_PAGE = 6;

export default function Pakloxavazan({ offers = INITIAL_OFFERS }) {
  const [selectedRegion, setSelectedRegion] = useState("Բոլորը");
  const [maxPrice, setMaxPrice] = useState(150000);
  const [minGuests, setMinGuests] = useState(0);
  const [onlyHeated, setOnlyHeated] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredOffers = useMemo(() => {
    const list = offers.filter((item) => {
      const matchRegion =
        selectedRegion === "Բոլորը" || item.region === selectedRegion;
      const matchPrice = item.pricePerDay <= maxPrice;
      const matchGuests = item.guests >= minGuests;
      const matchHeated = !onlyHeated || item.heatedPool;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q) ||
        item.amenities.some((a) => a.toLowerCase().includes(q));

      return (
        matchRegion && matchPrice && matchGuests && matchHeated && matchSearch
      );
    });

    if (sortBy === "price_asc") {
      return [...list].sort((a, b) => a.pricePerDay - b.pricePerDay);
    }
    if (sortBy === "price_desc") {
      return [...list].sort((a, b) => b.pricePerDay - a.pricePerDay);
    }
    if (sortBy === "guests_desc") {
      return [...list].sort((a, b) => b.guests - a.guests);
    }
    return list;
  }, [
    offers,
    selectedRegion,
    maxPrice,
    minGuests,
    onlyHeated,
    searchQuery,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredOffers.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedOffers = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredOffers.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredOffers, safePage]);

  const resetFilters = () => {
    setSelectedRegion("Բոլորը");
    setMaxPrice(150000);
    setMinGuests(0);
    setOnlyHeated(false);
    setSearchQuery("");
    setSortBy("default");
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Վերին բաժին / Վերնագիր */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex items-center gap-2 text-sm text-sky-600 font-medium">
                <span>Amaranoc</span>
                <span>/</span>
                <span>Բաժին #4</span>
              </div>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Փակ լողավազանով առանձնատներ և ամառանոցներ
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Գտեք հարմարավետ տարբերակներ փակ և տաքացվող լողավազաններով՝ հանգստի և միջոցառումների համար
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="rounded-full bg-sky-50 px-3.5 py-1.5 text-sm font-semibold text-sky-700 border border-sky-200">
                Առկա է՝ {filteredOffers.length} հայտարարություն
              </span>
            </div>
          </div>

          {/* Ֆիլտրման վահանակ */}
          <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl bg-slate-50 p-4 border border-slate-200 sm:grid-cols-2 lg:grid-cols-5">
            {/* Որոնում */}
            <div className="lg:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                Որոնում ըստ անվան կամ հարմարության
              </label>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Օրինակ՝ շոգեբաղնիք, տաղավար, Սևան..."
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </div>

            {/* Տարածաշրջան */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                Տարածաշրջան
              </label>
              <select
                value={selectedRegion}
                onChange={(e) => {
                  setSelectedRegion(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              >
                {REGIONS.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </select>
            </div>

            {/* Նվազագույն հյուրեր */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                Հյուրերի քանակ (առնվազն)
              </label>
              <select
                value={minGuests}
                onChange={(e) => {
                  setMinGuests(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              >
                <option value={0}>Ցանկացած</option>
                <option value={10}>10+ անձ</option>
                <option value={15}>15+ անձ</option>
                <option value={20}>20+ անձ</option>
                <option value={30}>30+ անձ</option>
              </select>
            </div>

            {/* Դասավորում */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                Դասավորել ըստ
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              >
                <option value="default">Առաջարկվող</option>
                <option value="price_asc">Գին՝ ցածրից բարձր</option>
                <option value="price_desc">Գին՝ բարձրից ցածր</option>
                <option value="guests_desc">Հյուրերի քանակ՝ նվազման</option>
              </select>
            </div>
          </div>

          {/* Լրացուցիչ ֆիլտրեր՝ տաքացվող լողավազան և առավելագույն գին */}
          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-slate-700 select-none">
              <input
                type="checkbox"
                checked={onlyHeated}
                onChange={(e) => {
                  setOnlyHeated(e.target.checked);
                  setCurrentPage(1);
                }}
                className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
              />
              <span>Միայն տաքացվող փակ լողավազանով</span>
            </label>

            <div className="flex flex-1 max-w-md items-center gap-3">
              <span className="text-xs font-medium text-slate-600 whitespace-nowrap">
                Առավելագույն գին՝{" "}
                <strong className="text-slate-900">
                  {maxPrice.toLocaleString()} ֏
                </strong>
              </span>
              <input
                type="range"
                min={30000}
                max={200000}
                step={5000}
                value={maxPrice}
                onChange={(e) => {
                  setMaxPrice(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="w-full accent-sky-600 cursor-pointer"
              />
            </div>

            <button
              type="button"
              onClick={resetFilters}
              className="text-sm font-medium text-sky-600 hover:text-sky-700 underline underline-offset-4 self-start sm:self-auto"
            >
              Մաքրել ֆիլտրերը
            </button>
          </div>
        </div>
      </header>

      {/* Հայտարարությունների ցանկ */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {paginatedOffers.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <h2 className="text-lg font-semibold text-slate-900">
              Համապատասխան հայտարարություններ չգտնվեցին
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Փորձեք փոխել գնային սահմանը, տարածաշրջանը կամ մաքրել ֆիլտրերը։
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center rounded-xl bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700 transition"
            >
              Ցույց տալ բոլորը
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {paginatedOffers.map((offer) => {
              const isFav = favorites.includes(offer.id);
              return (
                <article
                  key={offer.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  {/* Նկար և պիտակներ */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src={offer.image}
                      alt={offer.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />

                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {offer.heatedPool && (
                        <span className="rounded-lg bg-amber-500/95 px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
                          Տաքացվող լողավազան
                        </span>
                      )}
                      {offer.isPopular && (
                        <span className="rounded-lg bg-sky-600/95 px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
                          Պահանջված
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleFavorite(offer.id)}
                      aria-label="Պահպանել ընտրյալներում"
                      className={`absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-sm transition ${isFav
                          ? "border-rose-500 bg-rose-500 text-white"
                          : "border-white/70 bg-white/85 text-slate-700 hover:bg-white"
                        }`}
                    >
                      {isFav ? "♥" : "♡"}
                    </button>

                    <div className="absolute bottom-3 left-3 rounded-lg bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      {offer.region} • Լողավազան՝ {offer.poolSize}
                    </div>
                  </div>

                  {/* Բովանդակություն */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="text-base font-bold text-slate-900 line-clamp-2">
                          {offer.title}
                        </h2>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-600">
                        <span>Մինչև {offer.guests} անձ</span>
                        <span>•</span>
                        <span>{offer.bedrooms} ննջասենյակ</span>
                        <span>•</span>
                        <span>ID: #{offer.id}</span>
                      </div>

                      {/* Հարմարություններ */}
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {offer.amenities.slice(0, 4).map((amenity) => (
                          <span
                            key={amenity}
                            className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-700"
                          >
                            {amenity}
                          </span>
                        ))}
                        {offer.amenities.length > 4 && (
                          <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-500">
                            +{offer.amenities.length - 4}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Գին և կոճակ */}
                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                      <div>
                        <span className="text-xs text-slate-400 block">
                          Օրավարձ
                        </span>
                        <span className="text-lg font-extrabold text-slate-900">
                          {offer.pricePerDay.toLocaleString()} {offer.currency}
                        </span>
                      </div>

                      <a
                        href={offer.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700"
                      >
                        Դիտել
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Էջակալում (Pagination - page=1, 2...) */}
        {totalPages > 1 && (
          <nav
            aria-label="Էջերի նավիգացիա"
            className="mt-10 flex items-center justify-center gap-2"
          >
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 disabled:opacity-40 hover:bg-slate-50"
            >
              Նախորդ
            </button>

            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
              (pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => setCurrentPage(pageNum)}
                  className={`h-10 w-10 rounded-xl text-sm font-semibold transition ${safePage === pageNum
                      ? "bg-sky-600 text-white shadow-sm"
                      : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                >
                  {pageNum}
                </button>
              )
            )}

            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 disabled:opacity-40 hover:bg-slate-50"
            >
              Հաջորդ
            </button>
          </nav>
        )}
      </main>
    </div>
  );
}