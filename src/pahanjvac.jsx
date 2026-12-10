// export default function Pahanjvac() {
//   return (
//     <div>
//       <h1>Pahanjvac</h1>
//     </div>
//   );
// }










import React, { useState } from "react";

const regions = [
  { name: "Դիլիջան", count: 12 },
  { name: "Աղվերան", count: 6 },
  { name: "Ծաղկաձոր", count: 6 },
  { name: "Աշտարակ", count: 3 },
  { name: "Աբովյան", count: 2 },
];

const categories = [
  { name: "Առանձնատներ", icon: "⌂" },
  { name: "Frame houses", icon: "△" },
  { name: "Տնակներ", icon: "⌂" },
  { name: "Փակ լողավազան", icon: "♨" },
  { name: "Աղմուկից հեռու", icon: "⌁" },
  { name: "Շքեղ տեսարան", icon: "♧" },
  { name: "Պահանջված", icon: "♨" },
];

const houses = [
  {
    id: 1,
    title: "Luxury Pool House",
    location: "Բջնի",
    price: 75000,
    guests: 25,
    rating: 5,
    region: "Դիլիջան",
    image:
      "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?w=900",
    images: [
      "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?w=900",
      "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=900",
    ],
    features: ["Փակ լողավազան", "Ջակուզի", "Շոգեբաղնիք"],
  },
  {
    id: 2,
    title: "Modern Villa",
    location: "Ծաղկաձոր",
    price: 35000,
    guests: 6,
    rating: 5,
    region: "Ծաղկաձոր",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",
    ],
    features: ["Ջակուզի", "Բացօթյա տաղավար"],
  },
  {
    id: 3,
    title: "Premium Residence",
    location: "Աշտարակ",
    price: 85000,
    guests: 40,
    rating: 5,
    region: "Աշտարակ",
    image:
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900",
    images: [
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900",
    ],
    features: ["Փակ լողավազան", "Մանղալ"],
  },
  {
    id: 4,
    title: "Forest Villa",
    location: "Դիլիջան",
    price: 65000,
    guests: 12,
    rating: 5,
    region: "Դիլիջան",
    image:
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=900",
    images: [
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=900",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
    ],
    features: ["Կանաչապատ այգի", "Բուխարի"],
  },
  {
    id: 5,
    title: "Mountain House",
    location: "Աղվերան",
    price: 55000,
    guests: 15,
    rating: 5,
    region: "Աղվերան",
    image:
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=900",
    images: [
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=900",
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=900",
    ],
    features: ["Բացօթյա տաղավար", "Մանղալ"],
  },
  {
    id: 6,
    title: "Elegant Villa",
    location: "Բջնի",
    price: 95000,
    guests: 30,
    rating: 5,
    region: "Աբովյան",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900",
    images: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",
    ],
    features: ["Փակ լողավազան", "Շոգեբաղնիք"],
  },
];

const advantages = [
  "Շոգեբաղնիք",
  "Ջակուզի",
  "Բիլիարդ",
  "Սեղանի թենիս",
  "Բացօթյա տաղավար",
  "Փակ տաղավար",
  "Մանղալ",
  "Թոնիր",
  "Ամառային խոհանոց",
  "Նվագարկիչ",
  "Ճոճանակ",
  "Կինոթատրոն",
  "WiFi",
  "Smart հեռուստացույց",
  "Օդորակիչ",
  "Կանաչապատ այգի",
  "Սպասք",
  "Լվացքի մեքենա",
  "Աման լվացող մեքենա",
  "Կայանատեղի",
  "Առանձին մուտք",
  "Բուխարի",
  "Վարսահարդարիչ",
  "Playstation",
  "Վոլեյբոլ",
  "Խարույկ",
  "Տապչաններ",
  "Սեղանի խաղեր",
  "Մանկական խաղահրապարակ",
  "Բատուտ",
  "Բար",
];

function SectionTitle({ children }) {
  return (
    <h3 className="mb-4 text-[15px] font-semibold text-[#171c26]">
      {children}
    </h3>
  );
}

function Counter({ value, setValue }) {
  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => setValue(Math.max(0, value - 1))}
        className="h-11 w-11 rounded-full bg-gray-100 text-lg hover:bg-gray-200"
      >
        -
      </button>

      <span className="flex h-11 w-16 items-center justify-center rounded-xl border border-gray-300">
        {value}
      </span>

      <button
        onClick={() => setValue(value + 1)}
        className="h-11 w-11 rounded-full bg-gray-100 text-lg hover:bg-gray-200"
      >
        +
      </button>
    </div>
  );
}

function HouseCard({ house, currency, favorites, toggleFavorite }) {
  const [photo, setPhoto] = useState(0);

  const currencies = {
    "֏": 1,
    "$": 0.0025,
    "€": 0.0023,
    "₽": 0.23,
  };

  const price = Math.round(house.price * currencies[currency]);

  return (
    <div className="group min-w-0 overflow-hidden rounded-xl bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-[290px] overflow-hidden rounded-xl">
        <img
          src={house.images[photo]}
          alt={house.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <button
          onClick={() => toggleFavorite(house.id)}
          className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-xl shadow-sm backdrop-blur hover:bg-white"
        >
          {favorites.includes(house.id) ? (
            <span className="text-red-500">♥</span>
          ) : (
            <span>♡</span>
          )}
        </button>

        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
          {house.images.map((_, index) => (
            <button
              key={index}
              onClick={() => setPhoto(index)}
              className={`h-2 w-2 rounded-full border border-white ${
                photo === index ? "bg-white" : "bg-transparent"
              }`}
            />
          ))}
        </div>

        <span className="absolute left-4 top-4 rounded-md bg-white/90 px-3 py-1 text-xs font-semibold text-gray-800">
          {house.title}
        </span>
      </div>

      <div className="p-4">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-medium">
            <span className="text-[#eea23c]">♧</span>
            {house.location}
          </div>

          <div className="flex items-center gap-2 text-sm">
            <span className="text-[#eea23c]">♙</span>
            {house.guests}
          </div>

          <span className="rounded-lg bg-[#f5a33e] px-3 py-1 text-sm font-semibold text-white">
            ★ {house.rating}
          </span>
        </div>

        <div className="mb-3 flex items-center gap-2">
          <span className="text-lg text-[#eda84e]">◇</span>
          <span className="text-xl font-bold text-[#535b66]">
            {price.toLocaleString("en-US")} {currency}
          </span>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-gray-100 pt-3">
          {house.features.map((feature) => (
            <span
              key={feature}
              className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600"
            >
              {feature}
            </span>
          ))}
        </div>

        <button className="mt-4 w-full rounded-lg bg-[#111923] py-3 text-sm font-medium text-white transition hover:bg-[#f5a33e]">
          Տեսնել ավելին →
        </button>
      </div>
    </div>
  );
}

export default function Pahanjvac() {
  const [currency, setCurrency] = useState("֏");
  const [guests, setGuests] = useState(1);
  const [selectedRegions, setSelectedRegions] = useState([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [overnight, setOvernight] = useState("Բոլորը");
  const [favorites, setFavorites] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedAdvantages, setSelectedAdvantages] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("Պահանջված");
  const [layout, setLayout] = useState(3);
  const [showAllAdvantages, setShowAllAdvantages] = useState(false);

  const toggleRegion = (region) => {
    setSelectedRegions((old) =>
      old.includes(region)
        ? old.filter((item) => item !== region)
        : [...old, region]
    );
  };

  const toggleFavorite = (id) => {
    setFavorites((old) =>
      old.includes(id)
        ? old.filter((item) => item !== id)
        : [...old, id]
    );
  };

  const toggleAdvantage = (item) => {
    setSelectedAdvantages((old) =>
      old.includes(item)
        ? old.filter((x) => x !== item)
        : [...old, item]
    );
  };

  const filteredHouses = houses.filter((house) => {
    const regionMatch =
      selectedRegions.length === 0 ||
      selectedRegions.includes(house.region);

    const guestMatch = house.guests >= guests;

    const minMatch =
      minPrice === "" || house.price >= Number(minPrice);

    const maxMatch =
      maxPrice === "" || house.price <= Number(maxPrice);

    const searchMatch =
      house.location.toLowerCase().includes(search.toLowerCase()) ||
      house.title.toLowerCase().includes(search.toLowerCase());

    const advantageMatch =
      selectedAdvantages.length === 0 ||
      selectedAdvantages.every((item) =>
        house.features.includes(item)
      );

    return (
      regionMatch &&
      guestMatch &&
      minMatch &&
      maxMatch &&
      searchMatch &&
      advantageMatch
    );
  });

  return (
    <div className="min-h-screen bg-white font-sans text-[#151a22]">

      {/* HEADER */}

      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">
        <div className="mx-auto flex h-[105px] max-w-[1500px] items-center justify-between gap-8 px-6 lg:px-12">

          <a href="#" className="shrink-0">
            <div className="text-[23px] font-light tracking-[5px]">
              AMARAN<span className="font-bold">O</span>C
              <span className="text-xs tracking-normal text-[#e5a65b]">
                .AM
              </span>
            </div>
            <div className="ml-14 text-[7px] tracking-widest text-[#d5a46b]">
              BY HASCE.AM
            </div>
          </a>

          <nav className="hidden items-center gap-12 lg:flex">
            {["Գլխավոր", "Զեղչեր", "Ծառայություններ", "Մեր մասին"].map(
              (item, index) => (
                <a
                  key={item}
                  href="#"
                  className={`relative py-3 text-[16px] font-medium transition hover:text-[#eea23c] ${
                    index === 0
                      ? "after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#efa33d]"
                      : ""
                  }`}
                >
                  {item}
                </a>
              )
            )}
          </nav>

          <div className="flex items-center gap-5">
            <button className="hidden text-xl md:block">◎</button>
            <button className="hidden text-xl md:block">♙</button>

            <div className="flex h-12 w-52 items-center rounded-full border border-gray-300 px-4 focus-within:border-[#e8a34b]">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Որոնում"
                className="w-full bg-transparent text-sm outline-none"
              />
              <span>⌕</span>
            </div>

            <button className="text-2xl lg:hidden">☰</button>
          </div>
        </div>
      </header>

      {/* MAIN */}

      <main className="mx-auto max-w-[1500px] px-5 py-10 lg:px-12">

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[310px_minmax(0,1fr)]">

          {/* FILTER SIDEBAR */}

          <aside className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

            {/* REGION */}

            <section className="border-b border-gray-100 pb-7">
              <SectionTitle>Տարածաշրջան</SectionTitle>

              <div className="space-y-4">
                {regions.map((region) => (
                  <label
                    key={region.name}
                    className="flex cursor-pointer items-center justify-between text-sm text-gray-600 hover:text-black"
                  >
                    <span className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={selectedRegions.includes(region.name)}
                        onChange={() => toggleRegion(region.name)}
                        className="h-[18px] w-[18px] accent-[#eea23c]"
                      />
                      {region.name}
                    </span>
                    <span>{region.count}</span>
                  </label>
                ))}
              </div>
            </section>

            {/* PRICE */}

            <section className="border-b border-gray-100 py-7">
              <SectionTitle>Արժեք</SectionTitle>

              <div className="mb-5 flex gap-2">
                {["֏", "$", "€", "₽"].map((item) => (
                  <button
                    key={item}
                    onClick={() => setCurrency(item)}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border text-sm transition ${
                      currency === item
                        ? "border-[#111923] bg-[#111923] text-white"
                        : "border-gray-300 hover:border-[#eea23c]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="number"
                  placeholder="Սկսած"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-1/2 rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-[#eea23c]"
                />
                <span>-</span>
                <input
                  type="number"
                  placeholder="Մինչև"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-1/2 rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-[#eea23c]"
                />
              </div>
            </section>

            {/* GUESTS */}

            <section className="border-b border-gray-100 py-7">
              <SectionTitle>
                Մարդկանց թույլատրելի քանակ
              </SectionTitle>
              <Counter value={guests} setValue={setGuests} />
            </section>

            {/* OVERNIGHT */}

            <section className="border-b border-gray-100 py-7">
              <SectionTitle>Գիշերակացի առկայություն</SectionTitle>

              <div className="flex flex-wrap gap-2">
                {["Բոլորը", "Այո", "Ոչ"].map((item) => (
                  <button
                    key={item}
                    onClick={() => setOvernight(item)}
                    className={`rounded-full px-5 py-3 text-sm transition ${
                      overnight === item
                        ? "bg-[#111923] text-white"
                        : "border border-gray-300 text-gray-600 hover:border-[#eea23c]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </section>

            {/* ROOMS */}

            <section className="border-b border-gray-100 py-7">
              <SectionTitle>Սենյակների քանակ</SectionTitle>

              <div className="flex flex-wrap gap-2">
                {["Բոլորը", "1", "2", "3", "4", "5", "6+"].map(
                  (item) => (
                    <button
                      key={item}
                      className="rounded-lg border border-gray-200 px-3 py-2 text-sm transition hover:border-[#eea23c] hover:bg-orange-50"
                    >
                      {item}
                    </button>
                  )
                )}
              </div>
            </section>

            {/* BATHROOMS */}

            <section className="border-b border-gray-100 py-7">
              <SectionTitle>Սանհանգույցների քանակ</SectionTitle>

              <div className="flex gap-2">
                {["Բոլորը", "1", "2", "3+"].map((item) => (
                  <button
                    key={item}
                    className="rounded-lg border border-gray-200 px-3 py-2 text-sm hover:border-[#eea23c]"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </section>

            {/* POOL */}

            <section className="border-b border-gray-100 py-7">
              <SectionTitle>Լողավազան</SectionTitle>

              <div className="space-y-3">
                {[
                  "Բոլորը",
                  "Բաց",
                  "Փակ",
                  "Տաքացվող",
                  "Առանց լողավազանի",
                ].map((item) => (
                  <label
                    key={item}
                    className="flex cursor-pointer items-center gap-3 text-sm text-gray-600"
                  >
                    <input
                      type="radio"
                      name="pool"
                      className="accent-[#eea23c]"
                    />
                    {item}
                  </label>
                ))}
              </div>
            </section>

            {/* ADVANTAGES */}

            <section className="py-7">
              <SectionTitle>Առավելություններ</SectionTitle>

              <div className="space-y-3">
                {(showAllAdvantages
                  ? advantages
                  : advantages.slice(0, 12)
                ).map((item) => (
                  <label
                    key={item}
                    className="flex cursor-pointer items-center gap-3 text-sm text-gray-600 hover:text-black"
                  >
                    <input
                      type="checkbox"
                      checked={selectedAdvantages.includes(item)}
                      onChange={() => toggleAdvantage(item)}
                      className="h-4 w-4 accent-[#eea23c]"
                    />
                    {item}
                  </label>
                ))}
              </div>

              <button
                onClick={() => setShowAllAdvantages(!showAllAdvantages)}
                className="mt-5 text-sm font-semibold text-[#eaa047] hover:underline"
              >
                {showAllAdvantages ? "Ցույց տալ քիչ" : "Տեսնել բոլորը ↓"}
              </button>
            </section>

            <button
              onClick={() => {
                setSelectedRegions([]);
                setSelectedAdvantages([]);
                setMinPrice("");
                setMaxPrice("");
                setGuests(1);
                setSearch("");
                setOvernight("Բոլորը");
              }}
              className="w-full rounded-xl bg-[#111923] py-4 text-sm font-semibold text-white transition hover:bg-[#efa33d]"
            >
              Մաքրել ֆիլտրերը
            </button>
          </aside>

          {/* RIGHT CONTENT */}

          <section className="min-w-0">

            {/* MAP AND CALENDAR */}

            <div className="mb-6 flex items-center gap-3">
              <button className="flex items-center gap-3 rounded-full border border-gray-400 px-6 py-3 text-sm font-medium hover:bg-gray-100">
                Քարտեզ
                <span className="text-lg">♧</span>
              </button>

              <button className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-400 text-xl hover:bg-gray-100">
                ▦
              </button>
            </div>

            {/* CATEGORY NAVIGATION */}

            <div className="mb-8 flex items-center gap-5 overflow-x-auto border-y border-gray-100 py-5">
              {categories.map((category) => (
                <button
                  key={category.name}
                  onClick={() => setSelectedCategory(category.name)}
                  className={`relative flex min-w-[105px] shrink-0 flex-col items-center gap-2 py-1 text-center transition ${
                    selectedCategory === category.name
                      ? "text-[#111923]"
                      : "text-gray-600 hover:text-[#efa33d]"
                  }`}
                >
                  <span className="text-[30px] font-light">
                    {category.icon}
                  </span>

                  <span className="text-sm font-medium">
                    {category.name}
                  </span>

                  {selectedCategory === category.name && (
                    <span className="absolute -bottom-[21px] h-[3px] w-9 rounded-full bg-[#efa33d]" />
                  )}
                </button>
              ))}

              <button className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gray-300 text-xl hover:bg-gray-100">
                →
              </button>
            </div>

            {/* RESULTS HEADER */}

            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-xl font-bold">
                  Պահանջված առաջարկներ
                </h1>

                <p className="mt-2 text-sm text-gray-400">
                  Գտնվել է {filteredHouses.length} առաջարկ
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setLayout(2)}
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border text-xl ${
                    layout === 2
                      ? "border-[#111923] bg-[#111923] text-white"
                      : "border-gray-300"
                  }`}
                >
                  ▥
                </button>

                <button
                  onClick={() => setLayout(3)}
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border text-xl ${
                    layout === 3
                      ? "border-[#111923] bg-[#111923] text-white"
                      : "border-gray-300"
                  }`}
                >
                  ▦
                </button>
              </div>
            </div>

            {/* HOUSE CARDS */}

            {filteredHouses.length > 0 ? (
              <div
                className={`grid gap-5 ${
                  layout === 3
                    ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
                    : "grid-cols-1 sm:grid-cols-2"
                }`}
              >
                {filteredHouses.map((house) => (
                  <HouseCard
                    key={house.id}
                    house={house}
                    currency={currency}
                    favorites={favorites}
                    toggleFavorite={toggleFavorite}
                  />
                ))}
              </div>
            ) : (
              <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-gray-200 text-center">
                <span className="text-5xl text-gray-300">⌕</span>
                <h2 className="mt-5 text-xl font-semibold">
                  Առաջարկներ չեն գտնվել
                </h2>
                <p className="mt-2 text-sm text-gray-400">
                  Փորձիր փոխել որոնման կամ ֆիլտրերի պայմանները։
                </p>
              </div>
            )}

            {/* PAGINATION */}

            <div className="mt-12 flex items-center justify-center gap-3">
              <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200">
                ←
              </button>

              {[1, 2, 3, 4, 5].map((page) => (
                <button
                  key={page}
                  className={`h-10 w-10 rounded-lg text-sm ${
                    page === 1
                      ? "bg-[#111923] text-white"
                      : "border border-gray-200 hover:border-[#efa33d]"
                  }`}
                >
                  {page}
                </button>
              ))}

              <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200">
                →
              </button>
            </div>
          </section>
        </div>
      </main>

      {/* CONTACT BUTTONS */}

      <div className="fixed right-0 top-[72%] z-40 flex flex-col overflow-hidden rounded-l-xl bg-[#f5a33e] shadow-lg">
        <a
          href="tel:+37444611611"
          className="flex h-12 w-12 items-center justify-center text-xl text-white transition hover:bg-[#e18b26]"
        >
          ♧
        </a>

        <a
          href="mailto:amaranoc.info@gmail.com"
          className="flex h-12 w-12 items-center justify-center text-xl text-white transition hover:bg-[#e18b26]"
        >
          ✉
        </a>
      </div>

      {/* FOOTER */}

      <footer className="mt-16 bg-[#111923] px-6 py-14 text-white">
        <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-4">

          <div>
            <h2 className="text-2xl font-light tracking-[5px]">
              AMARANOC
              <span className="text-[#efa33d]">.AM</span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-gray-400">
              Գտիր քո կատարյալ հանգիստը Amaranoc.am-ի միջոցով։
            </p>
          </div>

          <div>
            <h3 className="mb-5 font-semibold">Տեղեկատվություն</h3>
            <div className="space-y-3 text-sm text-gray-400">
              <p>Մեր մասին</p>
              <p>Ծառայություններ</p>
              <p>Զեղչեր</p>
              <p>Կապ մեզ հետ</p>
            </div>
          </div>

          <div>
            <h3 className="mb-5 font-semibold">Օգտակար հղումներ</h3>
            <div className="space-y-3 text-sm text-gray-400">
              <p>Առանձնատներ</p>
              <p>Տնակներ</p>
              <p>Հյուրանոցներ</p>
              <p>Պահանջված առաջարկներ</p>
            </div>
          </div>

          <div>
            <h3 className="mb-5 font-semibold">Կապ</h3>
            <div className="space-y-3 text-sm text-gray-400">
              <p>+374 44 611 611</p>
              <p>amaranoc.info@gmail.com</p>
              <p>Երևան, Հայաստան</p>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-[1400px] border-t border-gray-700 pt-7 text-center text-xs text-gray-500">
          © 2026 Amaranoc.am. Բոլոր իրավունքները պաշտպանված են։
        </div>
      </footer>
    </div>
  );
}
