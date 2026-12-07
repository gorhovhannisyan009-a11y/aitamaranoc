import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';

const CURRENCIES = {
  AMD: { symbol: '֏', rate: 1 },
  USD: { symbol: '$', rate: 0.0025 },
  RUB: { symbol: '₽', rate: 0.24 },
};

// Կատեգորիաները որպես առանձին էջերի հղումներ
const CATEGORY_LINKS = [
  { id: 'all', label: 'Գլխավոր', icon: '✨', path: '/' },
  { id: 'amaranoc', label: 'Առանձնատներ', icon: '🏡', path: '/amaranoc' },
  { id: 'framehouses', label: 'Frame houses', icon: '⛺', path: '/framehouses' },
  { id: 'tnakner', label: 'Տնակներ', icon: '🌲', path: '/tnakner' },
  { id: 'pakloxavazan', label: 'Փակ լողավազան', icon: '🏊', path: '/pakloxavazan' },
  { id: 'axmukicheru', label: 'Աղմուկից հեռու', icon: '🍃', path: '/axmukicheru' },
  { id: 'shqextesaran', label: 'Շքեղ տեսարան', icon: '⛰️', path: '/shqextesaran' },
  { id: 'pahanjvac', label: 'Պահանջված', icon: '🔥', path: '/pahanjvac' },
  { id: 'lchiapin', label: 'Լճի ափին', icon: '🌊', path: '/lchiapin' },
];

const REGIONS = [
  { id: 'all', name: 'Բոլորը', count: 142 },
  { id: 'dilijan', name: 'Դիլիջան', count: 48 },
  { id: 'tsaghkadzor', name: 'Ծաղկաձոր', count: 35 },
  { id: 'aghveran', name: 'Աղվերան', count: 22 },
  { id: 'stepanavan', name: 'Ստեփանավան', count: 14 },
  { id: 'sevan', name: 'Սևան', count: 15 },
  { id: 'jermuk', name: 'Ջերմուկ', count: 8 },
];

const AMENITIES = [
  { id: 'wifi', label: 'Wi-Fi' },
  { id: 'pool', label: 'Լողավազան' },
  { id: 'parking', label: 'Կայանատեղի' },
  { id: 'bbq', label: 'Մանղալ / Տաղավար' },
  { id: 'breakfast', label: 'Նախաճաշ' },
  { id: 'pets', label: 'Կենդանիներով' },
];

const CABINS_DATA = [
  {
    id: 1,
    title: 'A-Frame Forest Retreat',
    region: 'dilijan',
    regionName: 'Դիլիջան',
    priceAMD: 45000,
    guests: 4,
    bedrooms: 1,
    poolType: 'none',
    rating: 4.95,
    reviews: 34,
    isBest: true,
    amenities: ['wifi', 'parking', 'bbq'],
    images: [
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
    ],
  },
  {
    id: 2,
    title: 'Դիլիջան Վուդ Հաուս (Wood House)',
    region: 'dilijan',
    regionName: 'Դիլիջան',
    priceAMD: 55000,
    guests: 6,
    bedrooms: 2,
    poolType: 'heated',
    rating: 4.88,
    reviews: 51,
    isBest: true,
    amenities: ['wifi', 'pool', 'parking', 'bbq'],
    images: [
      'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1518732714860-b62714ce0c59?auto=format&fit=crop&w=800&q=80',
    ],
  },
  {
    id: 3,
    title: 'Panoramic Villa & Heated Pool',
    region: 'tsaghkadzor',
    regionName: 'Ծաղկաձոր',
    priceAMD: 85000,
    guests: 8,
    bedrooms: 3,
    poolType: 'heated',
    rating: 4.98,
    reviews: 62,
    isBest: true,
    amenities: ['wifi', 'pool', 'parking', 'bbq', 'breakfast'],
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    ],
  },
  {
    id: 4,
    title: 'Աղվերան Պարկ Քոթեջ',
    region: 'aghveran',
    regionName: 'Աղվերան',
    priceAMD: 38000,
    guests: 4,
    bedrooms: 2,
    poolType: 'none',
    rating: 4.79,
    reviews: 19,
    isBest: false,
    amenities: ['wifi', 'parking', 'bbq', 'pets'],
    images: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1505843513577-22bb7d21e455?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=80',
    ],
  },
  {
    id: 5,
    title: 'Eco Glass Cabin Stepanavan',
    region: 'stepanavan',
    regionName: 'Ստեփանավան',
    priceAMD: 50000,
    guests: 2,
    bedrooms: 1,
    poolType: 'none',
    rating: 4.92,
    reviews: 28,
    isBest: true,
    amenities: ['wifi', 'parking', 'breakfast'],
    images: [
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=800&q=80',
    ],
  },
  {
    id: 6,
    title: 'Sevan Shore A-Frame',
    region: 'sevan',
    regionName: 'Սևան',
    priceAMD: 40000,
    guests: 4,
    bedrooms: 1,
    poolType: 'none',
    rating: 4.84,
    reviews: 41,
    isBest: false,
    amenities: ['wifi', 'parking', 'bbq', 'pets'],
    images: [
      'https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1475855581690-80accde3ae2b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=800&q=80',
    ],
  },
  {
    id: 7,
    title: 'Ծաղկաձոր Լյուքս Առանձնատուն',
    region: 'tsaghkadzor',
    regionName: 'Ծաղկաձոր',
    priceAMD: 70000,
    guests: 6,
    bedrooms: 3,
    poolType: 'outdoor',
    rating: 4.91,
    reviews: 37,
    isBest: true,
    amenities: ['wifi', 'pool', 'parking', 'bbq'],
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80',
    ],
  },
  {
    id: 8,
    title: 'Dilijan Jacuzzi & Pine Cabin',
    region: 'dilijan',
    regionName: 'Դիլիջան',
    priceAMD: 60000,
    guests: 2,
    bedrooms: 1,
    poolType: 'none',
    rating: 4.97,
    reviews: 73,
    isBest: true,
    amenities: ['wifi', 'parking', 'breakfast'],
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
    ],
  },
  {
    id: 9,
    title: 'Jermuk Mountain View Lodge',
    region: 'jermuk',
    regionName: 'Ջերմուկ',
    priceAMD: 48000,
    guests: 5,
    bedrooms: 2,
    poolType: 'none',
    rating: 4.86,
    reviews: 22,
    isBest: false,
    amenities: ['wifi', 'parking', 'bbq', 'breakfast'],
    images: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=80',
    ],
  },
];

function CabinCard({ cabin, currency, isFavorite, onToggleFavorite, onSelect }) {
  const [currentImg, setCurrentImg] = useState(0);

  const formattedPrice = useMemo(() => {
    const val = Math.round(cabin.priceAMD * CURRENCIES[currency].rate);
    return `${val.toLocaleString()} ${CURRENCIES[currency].symbol}`;
  }, [cabin.priceAMD, currency]);

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImg((prev) => (prev + 1) % cabin.images.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImg((prev) => (prev - 1 + cabin.images.length) % cabin.images.length);
  };

  return (
    <div
      onClick={() => onSelect(cabin)}
      className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
        <img
          src={cabin.images[currentImg]}
          alt={cabin.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-white/25 font-bold tracking-[0.25em] text-lg uppercase select-none">
            AMARANOC
          </span>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(cabin.id);
          }}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition"
        >
          <span className={isFavorite ? 'text-orange-500 text-sm' : 'text-white text-sm'}>
            {isFavorite ? '❤️' : '🤍'}
          </span>
        </button>

        {cabin.isBest && (
          <div className="absolute top-3 left-3 bg-white/95 text-gray-900 text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-sm">
            ⭐ Լավագույն առաջարկ
          </div>
        )}

        <button
          onClick={prevImage}
          className="opacity-0 group-hover:opacity-100 absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/90 hover:bg-white text-gray-800 flex items-center justify-center shadow text-xs font-bold transition"
        >
          ‹
        </button>
        <button
          onClick={nextImage}
          className="opacity-0 group-hover:opacity-100 absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/90 hover:bg-white text-gray-800 flex items-center justify-center shadow text-xs font-bold transition"
        >
          ›
        </button>

        <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
          {cabin.images.map((_, idx) => (
            <span
              key={idx}
              className={`h-1.5 rounded-full transition-all ${
                idx === currentImg ? 'w-4 bg-white' : 'w-1.5 bg-white/60'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
            <span className="font-medium text-gray-600">📍 {cabin.regionName}</span>
            <span className="font-semibold text-gray-800">
              ⭐ {cabin.rating}{' '}
              <span className="text-gray-400 font-normal">({cabin.reviews})</span>
            </span>
          </div>

          <h3 className="font-semibold text-gray-900 text-[15px] truncate group-hover:text-orange-600 transition">
            {cabin.title}
          </h3>

          <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
            <span>👥 Մինչև {cabin.guests} հյուր</span>
            <span>•</span>
            <span>🛏️ {cabin.bedrooms} ննջասենյակ</span>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
          <div>
            <span className="text-base font-bold text-gray-900">{formattedPrice}</span>
            <span className="text-xs text-gray-500"> / օրը</span>
          </div>
          <span className="text-xs font-medium text-orange-600 bg-orange-50 px-3 py-1.5 rounded-lg group-hover:bg-orange-500 group-hover:text-white transition">
            Ամրագրել
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Glxavor() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [currency, setCurrency] = useState('AMD');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [guestCount, setGuestCount] = useState(1);
  const [roomCount, setRoomCount] = useState(0);
  const [poolFilter, setPoolFilter] = useState('all');
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [favorites, setFavorites] = useState([1, 3]);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [selectedCabin, setSelectedCabin] = useState(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const [adName, setAdName] = useState('');
  const [adPhone, setAdPhone] = useState('');
  const [adLocation, setAdLocation] = useState('');
  const [adSubmitted, setAdSubmitted] = useState(false);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAmenity = (id) => {
    setSelectedAmenities((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetFilters = () => {
    setSelectedRegion('all');
    setMinPrice('');
    setMaxPrice('');
    setGuestCount(1);
    setRoomCount(0);
    setPoolFilter('all');
    setSelectedAmenities([]);
    setSearchQuery('');
    setShowFavoritesOnly(false);
  };

  const filteredCabins = useMemo(() => {
    return CABINS_DATA.filter((cabin) => {
      if (showFavoritesOnly && !favorites.includes(cabin.id)) return false;
      if (selectedRegion !== 'all' && cabin.region !== selectedRegion) return false;
      if (
        searchQuery.trim() !== '' &&
        !cabin.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !cabin.regionName.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }

      const convertedPrice = cabin.priceAMD * CURRENCIES[currency].rate;
      if (minPrice !== '' && convertedPrice < Number(minPrice)) return false;
      if (maxPrice !== '' && convertedPrice > Number(maxPrice)) return false;

      if (cabin.guests < guestCount) return false;
      if (roomCount > 0 && cabin.bedrooms < roomCount) return false;
      if (poolFilter !== 'all' && cabin.poolType !== poolFilter) return false;

      if (
        selectedAmenities.length > 0 &&
        !selectedAmenities.every((am) => cabin.amenities.includes(am))
      ) {
        return false;
      }

      return true;
    });
  }, [
    showFavoritesOnly,
    favorites,
    selectedRegion,
    searchQuery,
    currency,
    minPrice,
    maxPrice,
    guestCount,
    roomCount,
    poolFilter,
    selectedAmenities,
  ]);

  const handleAdSubmit = (e) => {
    e.preventDefault();
    if (!adName || !adPhone) return;
    setAdSubmitted(true);
    setTimeout(() => {
      setAdSubmitted(false);
      setAdName('');
      setAdPhone('');
      setAdLocation('');
    }, 4000);
  };

  const renderFilters = () => (
    <div className="space-y-6 text-sm text-gray-700">
      <div>
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-semibold text-gray-900">Տարածաշրջան</h4>
          {selectedRegion !== 'all' && (
            <button
              onClick={() => setSelectedRegion('all')}
              className="text-xs text-orange-500 hover:underline"
            >
              Մաքրել
            </button>
          )}
        </div>
        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          {REGIONS.map((region) => (
            <label
              key={region.id}
              className="flex items-center justify-between cursor-pointer group py-0.5"
            >
              <div className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={selectedRegion === region.id}
                  onChange={() => setSelectedRegion(region.id)}
                  className="w-4 h-4 rounded border-gray-300 accent-orange-500 cursor-pointer"
                />
                <span
                  className={`group-hover:text-orange-600 transition ${
                    selectedRegion === region.id
                      ? 'font-medium text-gray-900'
                      : 'text-gray-600'
                  }`}
                >
                  {region.name}
                </span>
              </div>
              <span className="text-xs text-gray-400">{region.count}</span>
            </label>
          ))}
        </div>
      </div>

      <hr className="border-gray-100" />

      <div>
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-semibold text-gray-900">Արժեք</h4>
          <div className="flex items-center gap-1 bg-gray-100 p-0.5 rounded-lg">
            {Object.keys(CURRENCIES).map((curr) => (
              <button
                key={curr}
                onClick={() => setCurrency(curr)}
                className={`px-2 py-0.5 text-xs font-medium rounded-md transition ${
                  currency === curr
                    ? 'bg-gray-900 text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {CURRENCIES[curr].symbol}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Սկսած"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500"
          />
          <input
            type="number"
            placeholder="Մինչև"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500"
          />
        </div>
      </div>

      <hr className="border-gray-100" />

      <div>
        <h4 className="font-semibold text-gray-900 mb-3">Մարդկանց քանակ</h4>
        <div className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-xl border border-gray-100">
          <button
            onClick={() => setGuestCount((prev) => Math.max(1, prev - 1))}
            className="w-7 h-7 rounded-lg bg-white border border-gray-200 flex items-center justify-center font-bold text-gray-700 hover:bg-gray-100"
          >
            -
          </button>
          <span className="font-semibold text-gray-900">{guestCount} հյուր</span>
          <button
            onClick={() => setGuestCount((prev) => prev + 1)}
            className="w-7 h-7 rounded-lg bg-white border border-gray-200 flex items-center justify-center font-bold text-gray-700 hover:bg-gray-100"
          >
            +
          </button>
        </div>
      </div>

      <hr className="border-gray-100" />

      <div>
        <h4 className="font-semibold text-gray-900 mb-3">Սենյակների քանակ</h4>
        <div className="flex flex-wrap gap-1.5">
          {[
            { val: 0, label: 'Բոլորը' },
            { val: 1, label: '1' },
            { val: 2, label: '2' },
            { val: 3, label: '3+' },
          ].map((item) => (
            <button
              key={item.val}
              onClick={() => setRoomCount(item.val)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition ${
                roomCount === item.val
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <hr className="border-gray-100" />

      <div>
        <h4 className="font-semibold text-gray-900 mb-3">Լողավազան</h4>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'Բոլորը' },
            { id: 'heated', label: 'Տաքացվող' },
            { id: 'outdoor', label: 'Բացօթյա' },
            { id: 'none', label: 'Առանց' },
          ].map((pool) => (
            <button
              key={pool.id}
              onClick={() => setPoolFilter(pool.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                poolFilter === pool.id
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
              }`}
            >
              {pool.label}
            </button>
          ))}
        </div>
      </div>

      <hr className="border-gray-100" />

      <div>
        <h4 className="font-semibold text-gray-900 mb-3">Առավելություններ</h4>
        <div className="space-y-2">
          {AMENITIES.map((item) => {
            const checked = selectedAmenities.includes(item.id);
            return (
              <label
                key={item.id}
                className="flex items-center gap-2.5 cursor-pointer py-0.5 group"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleAmenity(item.id)}
                  className="w-4 h-4 rounded border-gray-300 accent-orange-500"
                />
                <span className="text-gray-600 group-hover:text-gray-900 text-xs">
                  {item.label}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      <button
        onClick={resetFilters}
        className="w-full py-2.5 rounded-xl border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition"
      >
        Մաքրել ֆիլտրերը
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-gray-800 flex flex-col">
      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link
            to="/"
            onClick={resetFilters}
            className="flex items-center gap-2 cursor-pointer shrink-0"
          >
            <div className="w-8 h-8 rounded-xl bg-orange-500 flex items-center justify-center text-white font-bold shadow-sm">
              🏡
            </div>
            <span className="font-extrabold text-lg tracking-wider text-gray-900">
              AMARANOC<span className="text-orange-500">.AM</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
            <Link
              to="/"
              className="relative py-5 text-orange-500 font-semibold border-b-2 border-orange-500"
            >
              Գլխավոր
            </Link>
            <Link to="/zexcher" className="py-5 text-gray-600 hover:text-gray-900 transition">
              Զեղչեր
            </Link>
            <Link
              to="/carayutyunner"
              className="py-5 text-gray-600 hover:text-gray-900 transition"
            >
              Ծառայություններ
            </Link>
            <Link to="/mermasin" className="py-5 text-gray-600 hover:text-gray-900 transition">
              Մեր մասին
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="relative hidden sm:block">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Որոնել..."
                className="w-44 md:w-56 pl-3.5 pr-8 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:border-orange-500 focus:bg-white transition"
              />
              <span className="text-gray-400 text-xs absolute right-3 top-1/2 -translate-y-1/2">
                🔍
              </span>
            </div>

            <button
              onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
              title="Նախընտրելիներ"
              className={`relative w-9 h-9 rounded-full border flex items-center justify-center transition ${
                showFavoritesOnly
                  ? 'bg-orange-50 border-orange-200 text-orange-500'
                  : 'border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              <span className="text-sm">{showFavoritesOnly ? '❤️' : '🤍'}</span>
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-orange-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </button>

            <button className="w-9 h-9 rounded-full border border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center justify-center text-sm transition">
              🌐
            </button>

            <button className="w-9 h-9 rounded-full border border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center justify-center text-sm transition">
              👤
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 flex-1">
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Ձախ ֆիլտրեր */}
          <aside className="hidden lg:block w-64 shrink-0 bg-white rounded-2xl border border-gray-100 p-5 shadow-sm sticky top-20">
            {renderFilters()}
          </aside>

          {/* Աջ հիմնական հատված */}
          <div className="flex-1 min-w-0 w-full">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-gray-200 text-xs font-semibold shadow-sm"
                >
                  ⚙️ Ֆիլտրեր
                </button>

                <Link
                  to="/qartez"
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 hover:border-gray-300 text-xs font-semibold text-gray-800 shadow-sm transition"
                >
                  <span>Քարտեզ</span>
                  <span>🗺️</span>
                </Link>
              </div>

              <div className="text-xs text-gray-500">
                Գտնվել է <span className="font-bold text-gray-900">{filteredCabins.length}</span>{' '}
                առաջարկ
              </div>
            </div>

            {/* Կատեգորիաների շարք -> Տանում է առանձին էջեր */}
            <div className="bg-white rounded-2xl border border-gray-100 p-3 mb-6 shadow-sm">
              <div className="flex items-center gap-2 overflow-x-auto py-1">
                {CATEGORY_LINKS.map((cat) => {
                  const isCurrent = cat.path === '/';
                  return (
                    <Link
                      key={cat.id}
                      to={cat.path}
                      className={`flex flex-col items-center justify-center min-w-[92px] px-3 py-2 rounded-xl transition shrink-0 ${
                        isCurrent
                          ? 'bg-orange-50 text-orange-600 font-semibold ring-1 ring-orange-200'
                          : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      <span className="text-lg mb-1">{cat.icon}</span>
                      <span className="text-[11px] whitespace-nowrap">{cat.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base sm:text-lg font-bold text-gray-900">
                {showFavoritesOnly ? 'Նախընտրելի առաջարկներ' : 'Լավագույն առաջարկներ'}
              </h2>
            </div>

            {/* Տնակների ցանց */}
            {filteredCabins.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
                <p className="text-gray-500 text-sm mb-3">
                  Ձեր ընտրած ֆիլտրերով առաջարկներ չեն գտնվել։
                </p>
                <button
                  onClick={resetFilters}
                  className="px-5 py-2 rounded-full bg-orange-500 text-white text-xs font-semibold hover:bg-orange-600 transition"
                >
                  Մաքրել բոլոր ֆիլտրերը
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredCabins.map((cabin) => (
                  <CabinCard
                    key={cabin.id}
                    cabin={cabin}
                    currency={currency}
                    isFavorite={favorites.includes(cabin.id)}
                    onToggleFavorite={toggleFavorite}
                    onSelect={(item) => {
                      setSelectedCabin(item);
                      setBookingSuccess(false);
                    }}
                  />
                ))}
              </div>
            )}

            {/* Էջակալում */}
            {filteredCabins.length > 0 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-100">
                  ‹
                </button>
                <button className="w-8 h-8 rounded-full bg-orange-500 text-white text-xs font-bold shadow-sm">
                  1
                </button>
                <button className="w-8 h-8 rounded-full hover:bg-gray-100 text-gray-600 text-xs font-medium">
                  2
                </button>
                <button className="w-8 h-8 rounded-full hover:bg-gray-100 text-gray-600 text-xs font-medium">
                  3
                </button>
                <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100">
                  ›
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* FOOTER BANNER */}
      <footer className="relative mt-12 bg-gray-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1600&q=80"
          alt="Forest background"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/60" />

        <div className="relative max-w-5xl mx-auto px-4 py-14">
          <div className="bg-black/45 backdrop-blur-md border border-white/15 rounded-2xl p-6 sm:p-10 text-center shadow-2xl">
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-wide uppercase mb-2">
              ՏԵՂԱԴՐԵԼ ՀԱՅՏԱՐԱՐՈՒԹՅՈՒՆ
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto mb-7">
              Մուտքագրեք Ձեր տվյալները նշված դաշտերում և մենք կկապվենք Ձեզ հետ՝ Ձեր ամառանոցը հարթակում տեղադրելու համար
            </p>

            {adSubmitted ? (
              <div className="inline-flex items-center gap-2 bg-green-500/20 border border-green-400/40 text-green-300 px-6 py-3 rounded-full text-sm font-medium">
                ✓ Շնորհակալություն։ Ձեր հայտը հաջողությամբ ուղարկվել է։
              </div>
            ) : (
              <form
                onSubmit={handleAdSubmit}
                className="flex flex-col md:flex-row items-stretch gap-3 max-w-4xl mx-auto"
              >
                <input
                  type="text"
                  required
                  placeholder="Անուն Ազգանուն"
                  value={adName}
                  onChange={(e) => setAdName(e.target.value)}
                  className="flex-1 bg-white/10 border border-white/25 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-300 focus:outline-none focus:border-orange-500"
                />
                <input
                  type="tel"
                  required
                  placeholder="Հեռախոսահամար"
                  value={adPhone}
                  onChange={(e) => setAdPhone(e.target.value)}
                  className="flex-1 bg-white/10 border border-white/25 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-300 focus:outline-none focus:border-orange-500"
                />
                <input
                  type="text"
                  placeholder="Տարածաշրջան / Հասցե"
                  value={adLocation}
                  onChange={(e) => setAdLocation(e.target.value)}
                  className="flex-1 bg-white/10 border border-white/25 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-300 focus:outline-none focus:border-orange-500"
                />
                <button
                  type="submit"
                  className="bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm px-7 py-3 rounded-xl shadow-lg transition shrink-0"
                >
                  Ուղարկել
                </button>
              </form>
            )}
          </div>

          <div className="mt-8 text-center text-xs text-gray-400">
            © {new Date().getFullYear()} AMARANOC.AM — Բոլոր իրավունքները պաշտպանված են
          </div>
        </div>
      </footer>

      {/* MOBILE FILTERS DRAWER */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-end lg:hidden">
          <div className="w-80 max-w-full bg-white h-full p-5 overflow-y-auto">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-gray-100">
              <h3 className="font-bold text-gray-900">Ֆիլտրեր</h3>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center font-bold"
              >
                ✕
              </button>
            </div>
            {renderFilters()}
          </div>
        </div>
      )}

      {/* BOOKING MODAL */}
      {selectedCabin && (
        <div
          onClick={() => setSelectedCabin(null)}
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl"
          >
            <div className="relative h-60">
              <img
                src={selectedCabin.images[0]}
                alt={selectedCabin.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedCabin(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70"
              >
                ✕
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                <span className="font-medium text-orange-600">
                  📍 {selectedCabin.regionName}
                </span>
                <span className="font-semibold text-gray-800">
                  ⭐ {selectedCabin.rating} ({selectedCabin.reviews} կարծիք)
                </span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-2">{selectedCabin.title}</h3>
              <p className="text-xs text-gray-500 mb-4">
                Նախատեսված է մինչև {selectedCabin.guests} հյուրի համար • {selectedCabin.bedrooms}{' '}
                ննջասենյակ
              </p>

              <div className="flex items-center justify-between bg-gray-50 p-4 rounded-2xl mb-5">
                <div>
                  <span className="text-xs text-gray-500 block">Արժեքը 1 օրվա համար</span>
                  <span className="text-xl font-extrabold text-gray-900">
                    {Math.round(
                      selectedCabin.priceAMD * CURRENCIES[currency].rate
                    ).toLocaleString()}{' '}
                    {CURRENCIES[currency].symbol}
                  </span>
                </div>

                {bookingSuccess ? (
                  <span className="text-xs font-semibold text-green-600 bg-green-50 px-4 py-2.5 rounded-xl">
                    ✓ Ամրագրված է
                  </span>
                ) : (
                  <button
                    onClick={() => setBookingSuccess(true)}
                    className="px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold shadow-md transition"
                  >
                    Հաստատել ամրագրումը
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}