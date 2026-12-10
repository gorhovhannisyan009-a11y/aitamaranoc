import React, { useState, useMemo } from "react";

// Real, high-resolution architectural & vacation house photographs from Unsplash
const LISTINGS_DATA = [
  {
    id: 1,
    location: "Ծաղկաձոր",
    region: "Kotayk",
    guests: 16,
    price: 40000,
    isTop: true,
    hasDiscount: false,
    amenities: ["Բուխարի", "Խորովածի տեղ", "Wi-Fi", "Կայանատեղի"],
    description:
      "Ընդարձակ և հարմարավետ ամառանոց Ծաղկաձորում՝ քարե բուխարիով, մեծ հյուրասենյակով և գեղեցիկ տեսարանով։ Հարմար է ընտանեկան հանգստի և միջոցառումների համար։",
    images: [
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=85",
    ],
  },
  {
    id: 2,
    location: "Օհանավան",
    region: "Aragatsotn",
    guests: 8,
    price: 100000,
    isTop: true,
    hasDiscount: false,
    amenities: ["Լողավազան", "Տաղավար", "Խորովածի տեղ", "Wi-Fi"],
    description:
      "Ժամանակակից առանձնատուն Օհանավանում՝ մեծ բացօթյա լողավազանով, տաղավարով և դեպի սարերը բացվող հիասքանչ տեսարանով։",
    images: [
      "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=85",
    ],
  },
  {
    id: 3,
    location: "Ջերմուկ",
    region: "Vayots Dzor",
    guests: 8,
    price: 30000,
    isTop: false,
    hasDiscount: true,
    amenities: ["A-Frame", "Լողավազան", "Կախովի ճոճանակ", "Wi-Fi"],
    description:
      "Յուրօրինակ A-Frame ոճի փայտե քոթեջ Ջերմուկի բնության գրկում՝ ընդարձակ պատշգամբով, կախովի ճոճանակով և լողավազանով։",
    images: [
      "https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=85",
    ],
  },
  {
    id: 4,
    location: "Աղվերան",
    region: "Kotayk",
    guests: 12,
    price: 65000,
    isTop: true,
    hasDiscount: true,
    amenities: ["Լողավազան", "Սաունա", "Խորովածի տեղ", "Անտառային տեսարան"],
    description:
      "Շքեղ հանգստյան տուն Աղվերանի սաղարթախիտ անտառներում՝ տաքացվող լողավազանով և բացօթյա հանգստի գոտիով։",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1575517111478-7f6afd0973db?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1598228723793-52759bba239c?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=800&q=85",
    ],
  },
  {
    id: 5,
    location: "Գառնի",
    region: "Kotayk",
    guests: 10,
    price: 70000,
    isTop: true,
    hasDiscount: false,
    amenities: ["Ջակուզի", "Տեսարան դեպի կիրճ", "Խորովածի տեղ"],
    description:
      "Բացառիկ հանգստյան տուն Գառնիում՝ բացօթյա տաք ջակուզիով և դեպի Ազատի կիրճ ու սարեր բացվող համայնապատկերով։",
    images: [
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=85",
    ],
  },
  {
    id: 6,
    location: "Արմավիր",
    region: "Armavir",
    guests: 14,
    price: 120000,
    isTop: false,
    hasDiscount: false,
    amenities: ["Մեծ լողավազան", "Տաղավար", "Երաժշտական համակարգ"],
    description:
      "Ընդարձակ վիլլա Արմավիրում՝ մեծ լողավազանով, կանաչապատ բակով և միջոցառումների համար նախատեսված սրահով։",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=85",
    ],
  },
];

// Map markers strictly matching the screenshot's positions, counts, and photo previews
const MAP_CLUSTERS = [
  { id: "c1", count: 97, top: "24%", left: "34%", region: "Ashtarak / Byurakan", avgPrice: 55000 },
  { id: "c2", count: 69, top: "21%", left: "63%", region: "Charentsavan / Abovyan", avgPrice: 60000 },
  { id: "c3", count: 39, top: "41%", left: "48%", region: "Yerevan North", avgPrice: 75000 },
  { id: "c4", count: 122, top: "41%", left: "61%", region: "Yerevan Center / East", avgPrice: 85000 },
  { id: "c5", count: 9, top: "42%", left: "31%", region: "Etchmiadzin", avgPrice: 50000 },
  { id: "c6", count: 2, top: "55%", left: "49%", region: "Masis", avgPrice: 45000 },
];

const MAP_PHOTO_PINS = [
  {
    id: "p1",
    price: "120,000֏",
    rawPrice: 120000,
    title: "Արմավիր Վիլլա",
    location: "Արմավիր",
    guests: 14,
    top: "40%",
    left: "2%",
    hasFire: false,
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "p2",
    price: "80,000֏",
    rawPrice: 80000,
    title: "Էջմիածին Ռեզորթ",
    location: "Էջմիածին",
    guests: 10,
    top: "51%",
    left: "27%",
    hasFire: false,
    image:
      "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "p3",
    price: "80,000֏",
    rawPrice: 80000,
    title: "Արտաշատ Ամառանոց",
    location: "Արտաշատ",
    guests: 12,
    top: "66%",
    left: "50%",
    hasFire: false,
    image:
      "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "p4",
    price: "70,000֏",
    rawPrice: 70000,
    title: "Գառնի Ջակուզի Հաուս",
    location: "Գառնի",
    guests: 10,
    top: "41%",
    left: "77%",
    hasFire: true,
    image:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "p5",
    price: "29,000֏",
    rawPrice: 29000,
    title: "Գեղամա Քոթեջ",
    location: "Գեղարքունիք",
    guests: 6,
    top: "31%",
    left: "94%",
    hasFire: false,
    image:
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=300&q=80",
  },
];

// Custom SVG Icons matching exact screenshot iconography
const PinIcon = () => (
  <svg
    className="w-[17px] h-[17px] text-[#FF8A00] shrink-0"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.1"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 21c-4.4-4.8-7-8.2-7-11.5a7 7 0 1 1 14 0c0 3.3-2.6 6.7-7 11.5z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

const GuestsIcon = () => (
  <svg
    className="w-[17px] h-[17px] text-[#FF8A00] shrink-0"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const PriceTagIcon = () => (
  <svg
    className="w-[17px] h-[17px] text-[#FF8A00] shrink-0"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
    <line x1="7" y1="7" x2="7.01" y2="7" />
  </svg>
);

const FilterSlidersIcon = () => (
  <svg
    className="w-4 h-4 text-[#4B5563]"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="4" y1="7" x2="20" y2="7" />
    <circle cx="9" cy="7" r="2.2" fill="white" />
    <line x1="4" y1="12" x2="20" y2="12" />
    <circle cx="15" cy="12" r="2.2" fill="white" />
    <line x1="4" y1="17" x2="20" y2="17" />
    <circle cx="10" cy="17" r="2.2" fill="white" />
  </svg>
);

const HeartIcon = ({ filled }) => (
  <svg
    className={`w-[17px] h-[17px] transition-transform duration-150 ${
      filled ? "text-[#FF4D4F] fill-[#FF4D4F] scale-110" : "text-[#4B5563] fill-none"
    }`}
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const ExpandArrowsIcon = () => (
  <svg
    className="w-4 h-4 text-[#374151]"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="15 3 21 3 21 9" />
    <polyline points="9 21 3 21 3 15" />
    <line x1="21" y1="3" x2="14" y2="10" />
    <line x1="3" y1="21" x2="10" y2="14" />
  </svg>
);

const FlameBadgeIcon = () => (
  <svg className="w-3.5 h-3.5 text-white fill-white" viewBox="0 0 24 24">
    <path d="M12 2c.5 3.2-1.5 5.3-3 7-1.7 1.9-2.5 3.6-2.5 5.5A5.5 5.5 0 0 0 12 20a5.5 5.5 0 0 0 5.5-5.5c0-2.5-1.5-4.8-3.2-6.8-.4 1.3-1.2 2.1-2.3 2.3.5-2.3.5-5.2 0-8z" />
  </svg>
);

function PropertyCard({ item, isFavorite, onToggleFavorite, onSelectProperty }) {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  const handleNextImage = (e) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev + 1) % item.images.length);
  };

  const handlePrevImage = (e) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev - 1 + item.images.length) % item.images.length);
  };

  return (
    <article
      onClick={() => onSelectProperty(item)}
      className="group flex flex-col sm:flex-row items-stretch sm:items-start gap-4 sm:gap-5 cursor-pointer rounded-2xl transition-colors duration-150 hover:bg-gray-50/80 p-1.5 -mx-1.5"
    >
      {/* Left Image Carousel Container */}
      <div className="relative w-full sm:w-[268px] md:w-[276px] h-[185px] sm:h-[172px] shrink-0 rounded-[14px] overflow-hidden bg-gray-100 select-none shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
        <img
          src={item.images[currentImgIndex]}
          alt={item.location}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          loading="lazy"
        />

        {/* Subtle bottom gradient for carousel pagination dots */}
        <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/45 via-black/15 to-transparent pointer-events-none" />

        {/* Left/Right Hover Carousel Controls */}
        {item.images.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrevImage}
              aria-label="Նախորդ նկարը"
              className="opacity-0 group-hover:opacity-100 transition-opacity duration-150 absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/90 hover:bg-white text-gray-800 flex items-center justify-center shadow-sm text-sm font-bold"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={handleNextImage}
              aria-label="Հաջորդ նկարը"
              className="opacity-0 group-hover:opacity-100 transition-opacity duration-150 absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/90 hover:bg-white text-gray-800 flex items-center justify-center shadow-sm text-sm font-bold"
            >
              ›
            </button>
          </>
        )}

        {/* Pagination Dots */}
        <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
          {item.images.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setCurrentImgIndex(idx);
              }}
              aria-label={`Նկար ${idx + 1}`}
              className={`rounded-full transition-all ${
                idx === currentImgIndex
                  ? "w-2 h-2 bg-white shadow-sm"
                  : "w-1.5 h-1.5 bg-white/60 hover:bg-white/90"
              }`}
            />
          ))}
        </div>

        {/* Bottom-Right Floating Heart Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(item.id);
          }}
          aria-label="Ավելացնել նախընտրելիներում"
          className="absolute bottom-2.5 right-2.5 w-[30px] h-[30px] rounded-full bg-white/95 hover:bg-white shadow-[0_2px_6px_rgba(0,0,0,0.18)] flex items-center justify-center transition-transform active:scale-90 z-10"
        >
          <HeartIcon filled={isFavorite} />
        </button>
      </div>

      {/* Right Property Details */}
      <div className="flex flex-col justify-start pt-1.5 sm:pt-2.5 pr-2 min-w-0">
        {/* Location */}
        <div className="flex items-center gap-2 text-[#1F2937] font-semibold text-[16px] leading-snug">
          <PinIcon />
          <span className="truncate">{item.location}</span>
        </div>

        {/* Guest Capacity */}
        <div className="flex items-center gap-2 text-[#4B5563] text-[14.5px] font-medium mt-2.5">
          <GuestsIcon />
          <span>{item.guests}</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 text-[#111827] font-bold text-[18px] tracking-[-0.01em] mt-4">
          <PriceTagIcon />
          <span>{item.price.toLocaleString("en-US")} ֏</span>
        </div>
      </div>
    </article>
  );
}

export default function Qartez() {
  // Filter & navigation state
  const [activeTab, setActiveTab] = useState("all"); // "all" | "top" | "discount"
  const [favorites, setFavorites] = useState([]);
  const [filterOpen, setFilterOpen] = useState(false);

  // Advanced filter values inside Filter modal
  const [searchQuery, setSearchQuery] = useState("");
  const [minGuests, setMinGuests] = useState(1);
  const [maxPrice, setMaxPrice] = useState(150000);
  const [selectedAmenity, setSelectedAmenity] = useState("");

  // Map interactive states
  const [isMapExpanded, setIsMapExpanded] = useState(false);
  const [showMap, setShowMap] = useState(true);
  const [mapZoom, setMapZoom] = useState(1);
  const [mapPan, setMapPan] = useState({ x: 0, y: 0 });
  const [isDraggingMap, setIsDraggingMap] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [selectedMapPin, setSelectedMapPin] = useState(null);
  const [selectedCluster, setSelectedCluster] = useState(null);

  // Property Detail & Booking Modal state
  const [activeProperty, setActiveProperty] = useState(null);
  const [bookingDate, setBookingDate] = useState("2026-12-15");
  const [bookingGuests, setBookingGuests] = useState(6);
  const [bookingPhone, setBookingPhone] = useState("");
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredListings = useMemo(() => {
    return LISTINGS_DATA.filter((item) => {
      if (activeTab === "top" && !item.isTop) return false;
      if (activeTab === "discount" && !item.hasDiscount) return false;
      if (
        searchQuery.trim() &&
        !item.location.toLowerCase().includes(searchQuery.trim().toLowerCase())
      ) {
        return false;
      }
      if (item.guests < minGuests) return false;
      if (item.price > maxPrice) return false;
      if (selectedAmenity && !item.amenities.includes(selectedAmenity)) {
        return false;
      }
      return true;
    });
  }, [activeTab, searchQuery, minGuests, maxPrice, selectedAmenity]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (searchQuery.trim()) count++;
    if (minGuests > 1) count++;
    if (maxPrice < 150000) count++;
    if (selectedAmenity) count++;
    return count;
  }, [searchQuery, minGuests, maxPrice, selectedAmenity]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setMinGuests(1);
    setMaxPrice(150000);
    setSelectedAmenity("");
    setActiveTab("all");
  };

  const handleZoomIn = () => {
    setMapZoom((z) => Math.min(z + 0.25, 2));
  };

  const handleZoomOut = () => {
    setMapZoom((z) => {
      const next = Math.max(z - 0.25, 1);
      if (next === 1) setMapPan({ x: 0, y: 0 });
      return next;
    });
  };

  const handleMouseDownMap = (e) => {
    if (e.target.closest("button")) return;
    setIsDraggingMap(true);
    setDragStart({ x: e.clientX - mapPan.x, y: e.clientY - mapPan.y });
  };

  const handleMouseMoveMap = (e) => {
    if (!isDraggingMap) return;
    const nextX = Math.max(-180, Math.min(180, e.clientX - dragStart.x));
    const nextY = Math.max(-140, Math.min(140, e.clientY - dragStart.y));
    setMapPan({ x: nextX, y: nextY });
  };

  const handleMouseUpMap = () => {
    setIsDraggingMap(false);
  };

  const openPropertyModal = (property) => {
    setActiveProperty(property);
    setBookingGuests(Math.min(6, property.guests));
    setBookingSubmitted(false);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!bookingPhone.trim()) return;
    setBookingSubmitted(true);
  };

  return (
    <div className="min-h-screen lg:h-screen w-full bg-white text-[#111827] flex flex-col lg:flex-row overflow-x-hidden lg:overflow-hidden font-sans antialiased">
      {/* LEFT PANEL: Filter Tabs + Scrollable Listings Feed */}
      <section
        className={`${
          isMapExpanded && showMap ? "hidden" : "flex"
        } ${
          showMap ? "w-full lg:w-[47.5%]" : "w-full max-w-5xl mx-auto"
        } flex-col h-full bg-white transition-all duration-200`}
      >
        {/* Top Filter Bar */}
        <header className="px-4 sm:px-6 pt-3.5 pb-3 flex items-center justify-between gap-2 bg-white sticky top-0 z-20">
          {/* Category Pills: Բոլորը | Թոփ | Զեղչված */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className={`px-4 py-[7px] rounded-full text-[13.5px] font-medium transition-all whitespace-nowrap ${
                activeTab === "all"
                  ? "bg-[#11142D] text-white shadow-xs"
                  : "bg-white text-[#374151] border border-[#E5E7EB] hover:border-gray-300 hover:bg-gray-50"
              }`}
            >
              Բոլորը
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("top")}
              className={`px-4 py-[7px] rounded-full text-[13.5px] font-medium transition-all whitespace-nowrap ${
                activeTab === "top"
                  ? "bg-[#11142D] text-white shadow-xs"
                  : "bg-white text-[#374151] border border-[#E5E7EB] hover:border-gray-300 hover:bg-gray-50"
              }`}
            >
              Թոփ
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("discount")}
              className={`px-4 py-[7px] rounded-full text-[13.5px] font-medium transition-all whitespace-nowrap ${
                activeTab === "discount"
                  ? "bg-[#11142D] text-white shadow-xs"
                  : "bg-white text-[#374151] border border-[#E5E7EB] hover:border-gray-300 hover:bg-gray-50"
              }`}
            >
              Զեղչված
            </button>
          </div>

          {/* Right Action Controls: Filter Button + Reopen Map Button (when map closed) */}
          <div className="flex items-center gap-2 shrink-0">
            {!showMap && (
              <button
                type="button"
                onClick={() => setShowMap(true)}
                className="px-3.5 py-[7px] rounded-full border border-[#E5E7EB] bg-white hover:bg-gray-50 text-[13.5px] font-medium text-[#1F2937] flex items-center gap-1.5 transition-colors"
              >
                <span>Քարտեզ</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setFilterOpen(true)}
              className="relative px-4 py-[7px] rounded-full border border-[#D1D5DB] bg-white hover:bg-gray-50 text-[13.5px] font-medium text-[#1F2937] flex items-center gap-2.5 transition-colors"
            >
              <span>Ֆիլտր</span>
              <FilterSlidersIcon />
              {activeFilterCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-[#FF8A00] text-white text-[11px] font-bold flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* Scrollable Property Cards Feed */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 pt-2 pb-8 space-y-5 relative">
          {filteredListings.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-gray-500 text-[15px] mb-3">
                Տվյալ պարամետրերով ամառանոցներ չեն գտնվել
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-4 py-2 rounded-full bg-[#11142D] text-white text-sm font-medium hover:opacity-90"
              >
                Մաքրել ֆիլտրերը
              </button>
            </div>
          ) : (
            filteredListings.map((item) => (
              <PropertyCard
                key={item.id}
                item={item}
                isFavorite={favorites.includes(item.id)}
                onToggleFavorite={toggleFavorite}
                onSelectProperty={openPropertyModal}
              />
            ))
          )}
        </div>
      </section>

      {/* RIGHT PANEL: Interactive Armenia Google-Style Map */}
      {showMap && (
        <section
          onMouseDown={handleMouseDownMap}
          onMouseMove={handleMouseMoveMap}
          onMouseUp={handleMouseUpMap}
          onMouseLeave={handleMouseUpMap}
          className={`${
            isMapExpanded ? "w-full" : "w-full lg:w-[52.5%]"
          } h-[520px] lg:h-full relative overflow-hidden select-none bg-[#5A6E58] ${
            isDraggingMap ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {/* Zoomable & Pannable Map Canvas */}
          <div
            style={{
              transform: `translate(${mapPan.x}px, ${mapPan.y}px) scale(${mapZoom})`,
              transformOrigin: "center center",
            }}
            className="w-full h-full relative transition-transform duration-150 ease-out"
          >
            {/* Detailed Cartographic Terrain & Road Map Layer matching screenshot */}
            <svg
              viewBox="0 0 1000 900"
              preserveAspectRatio="xMidYMid slice"
              className="w-full h-full block"
            >
              <defs>
                <radialGradient id="araratValley" cx="42%" cy="62%" r="48%">
                  <stop offset="0%" stopColor="#657D62" />
                  <stop offset="55%" stopColor="#586E56" />
                  <stop offset="100%" stopColor="#4A5D49" />
                </radialGradient>
                <radialGradient id="geghamMountains" cx="78%" cy="35%" r="42%">
                  <stop offset="0%" stopColor="#6B6756" />
                  <stop offset="60%" stopColor="#5B6350" />
                  <stop offset="100%" stopColor="#4B5D4A" />
                </radialGradient>
                <radialGradient id="aragatsSlope" cx="25%" cy="22%" r="36%">
                  <stop offset="0%" stopColor="#686454" />
                  <stop offset="100%" stopColor="#546853" />
                </radialGradient>
              </defs>

              {/* Base Terrain */}
              <rect width="1000" height="900" fill="url(#araratValley)" />
              <ellipse cx="780" cy="310" rx="340" ry="280" fill="url(#geghamMountains)" opacity="0.85" />
              <ellipse cx="220" cy="210" rx="280" ry="210" fill="url(#aragatsSlope)" opacity="0.75" />

              {/* Lake Sevan Top-Right Corner */}
              <path
                d="M 885 0 L 1000 0 L 1000 88 C 965 82, 922 54, 895 25 Z"
                fill="#4D7FA8"
                stroke="#3C688C"
                strokeWidth="2"
              />

              {/* Araks River & Border Line */}
              <path
                d="M 0 585 Q 150 565, 290 615 T 550 755 T 810 900"
                fill="none"
                stroke="#436B8A"
                strokeWidth="4"
                opacity="0.85"
              />
              <path
                d="M 0 588 Q 150 568, 290 618 T 550 758 T 810 903"
                fill="none"
                stroke="#7F917D"
                strokeWidth="1.5"
                strokeDasharray="6 4"
              />

              {/* Urban Area Shading (Yerevan, Armavir, Ashtarak, Hrazdan) */}
              <polygon
                points="460,400 565,390 595,465 555,525 475,515 445,455"
                fill="#677068"
                opacity="0.55"
              />
              <ellipse cx="105" cy="495" rx="36" ry="22" fill="#677068" opacity="0.45" />
              <ellipse cx="375" cy="335" rx="30" ry="20" fill="#677068" opacity="0.45" />

              {/* Major Highways (M1, M2, M3, M4, M5) */}
              <g fill="none" stroke="#6E7866" strokeWidth="4.5" strokeLinecap="round">
                {/* M4 Yerevan - Sevan */}
                <path d="M 545 435 C 610 340, 685 215, 765 95 L 885 35" />
                {/* M1 Yerevan - Ashtarak - Gyumri */}
                <path d="M 485 435 C 430 390, 390 350, 345 320 C 245 315, 130 315, 0 315" />
                {/* M3 Ashtarak - Aparan */}
                <path d="M 380 330 C 395 245, 415 140, 425 0" />
                {/* M5 Yerevan - Armavir */}
                <path d="M 475 460 C 350 475, 220 490, 0 495" />
                {/* M2 Yerevan - Artashat - Ararat */}
                <path d="M 515 485 C 525 565, 550 660, 615 745 C 665 810, 725 860, 775 900" />
                {/* Yerevan - Garni */}
                <path d="M 555 465 C 625 495, 685 520, 745 535" />
              </g>

              {/* Highway Center Highlights */}
              <g fill="none" stroke="#858E7C" strokeWidth="1.8" strokeLinecap="round">
                <path d="M 545 435 C 610 340, 685 215, 765 95 L 885 35" />
                <path d="M 485 435 C 430 390, 390 350, 345 320 C 245 315, 130 315, 0 315" />
                <path d="M 475 460 C 350 475, 220 490, 0 495" />
                <path d="M 515 485 C 525 565, 550 660, 615 745 C 665 810, 725 860, 775 900" />
              </g>

              {/* Highway Shields */}
              <g fontSize="9" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">
                <rect x="645" y="218" width="22" height="14" rx="3" fill="#3B5978" />
                <text x="656" y="228" fill="#DCE6F2">M4</text>

                <rect x="205" y="482" width="22" height="14" rx="3" fill="#3B5978" />
                <text x="216" y="492" fill="#DCE6F2">M5</text>

                <rect x="160" y="308" width="22" height="14" rx="3" fill="#3B5978" />
                <text x="171" y="318" fill="#DCE6F2">M1</text>

                <rect x="394" y="165" width="22" height="14" rx="3" fill="#3B5978" />
                <text x="405" y="175" fill="#DCE6F2">M3</text>
              </g>

              {/* Cartographic City & Landmark Labels (English + Armenian) */}
              <g fontFamily="sans-serif" fill="#232A22" opacity="0.88">
                {/* Country Label */}
                <text x="545" y="362" fontSize="19" fontWeight="700" fill="#1C221B">
                  Armenia
                </text>

                {/* Yerevan */}
                <text x="470" y="446" fontSize="17" fontWeight="700" fill="#1C221B">
                  Yerevan
                </text>
                <text x="472" y="468" fontSize="16" fontWeight="700" fill="#1C221B">
                  Երևան
                </text>

                {/* Hrazdan */}
                <text x="728" y="38" fontSize="12" fontWeight="600">Hrazdan</text>
                <text x="728" y="52" fontSize="11">Հրազդան</text>

                {/* Charentsavan */}
                <text x="615" y="198" fontSize="11" fontWeight="600">Charentsavan</text>
                <text x="615" y="211" fontSize="10.5">Չարենցավան</text>

                {/* Buzhakan */}
                <text x="495" y="138" fontSize="11" fontWeight="600">Buzhakan</text>
                <text x="495" y="151" fontSize="10.5">Բուժական</text>

                {/* Yeghvard */}
                <text x="475" y="292" fontSize="11" fontWeight="600">Yeghvard</text>
                <text x="475" y="305" fontSize="10.5">Եղվարդ</text>

                {/* Ashtarak */}
                <text x="342" y="340" fontSize="11.5" fontWeight="600">Ashtarak</text>
                <text x="342" y="353" fontSize="11">Աշտարակ</text>

                {/* Byurakan */}
                <text x="275" y="275" fontSize="11" fontWeight="600">Byurakan</text>
                <text x="275" y="288" fontSize="10.5">Բյուրական</text>

                {/* Ujan */}
                <text x="228" y="330" fontSize="11" fontWeight="600">Ujan</text>
                <text x="228" y="343" fontSize="10.5">Ուջան</text>

                {/* Nerkin Bazmaberd */}
                <text x="26" y="262" fontSize="10.5" fontWeight="600">Nerkin</text>
                <text x="26" y="274" fontSize="10.5" fontWeight="600">Bazmaberd</text>
                <text x="26" y="287" fontSize="10">Ներքին</text>
                <text x="26" y="299" fontSize="10">Բազմաբերդ</text>

                {/* Armavir */}
                <text x="58" y="485" fontSize="12" fontWeight="600">Armavir</text>
                <text x="58" y="499" fontSize="11">Արմավիր</text>

                {/* Masis */}
                <text x="438" y="592" fontSize="11.5" fontWeight="600">Masis</text>
                <text x="438" y="605" fontSize="11">Մասիս</text>

                {/* Artashat */}
                <text x="556" y="722" fontSize="11.5" fontWeight="600">Artashat</text>
                <text x="556" y="735" fontSize="11">Արտաշատ</text>

                {/* Garni */}
                <text x="655" y="538" fontSize="11.5" fontWeight="600">Garni</text>
                <text x="655" y="551" fontSize="11">Գառնի</text>

                {/* Geghard */}
                <text x="772" y="485" fontSize="11" fontWeight="600">Geghard</text>
                <text x="772" y="498" fontSize="10.5">Գեղարդ</text>

                {/* Ghegam Ridge */}
                <circle cx="745" cy="342" r="6" fill="#3B4739" />
                <polygon points="745,338 742,344 748,344" fill="#9EB09B" />
                <text x="756" y="346" fontSize="11.5" fontWeight="600" fill="#2A3429">
                  Ghegam Ridge
                </text>

                {/* Khosrov Forest State Reserve */}
                <text x="765" y="625" fontSize="11" fontWeight="600" fill="#2B3D29">
                  Khosrov
                </text>
                <text x="752" y="638" fontSize="11" fontWeight="600" fill="#2B3D29">
                  Forest State
                </text>
                <text x="762" y="651" fontSize="11" fontWeight="600" fill="#2B3D29">
                  Reserve
                </text>

                {/* Vedi & Ararat */}
                <text x="688" y="758" fontSize="11" fontWeight="600">Vedi</text>
                <text x="688" y="771" fontSize="10.5">Վեդի</text>
                <text x="628" y="822" fontSize="11" fontWeight="600">Ararat</text>
                <text x="628" y="835" fontSize="10.5">Արարատ</text>
              </g>

              {/* Subtle Google Watermark Pattern */}
              <g fontFamily="sans-serif" fontSize="13.5" fill="#FFFFFF" opacity="0.24">
                <text x="24" y="310">For development purposes only</text>
                <text x="348" y="310">For development purposes only</text>
                <text x="676" y="310">For development purposes only</text>
                <text x="24" y="625">For development purposes only</text>
                <text x="348" y="625">For development purposes only</text>
                <text x="676" y="625">For development purposes only</text>
              </g>
            </svg>

            {/* White Rounded Square Cluster Markers (97, 69, 39, 122, 9, 2) */}
            {MAP_CLUSTERS.map((cluster) => (
              <button
                key={cluster.id}
                type="button"
                onClick={() => {
                  setSelectedCluster(cluster);
                  setSelectedMapPin(null);
                  setMapZoom((z) => Math.min(z + 0.25, 1.75));
                }}
                style={{ top: cluster.top, left: cluster.left }}
                className="absolute z-10 w-[68px] h-[68px] sm:w-[74px] sm:h-[74px] rounded-[16px] bg-white hover:bg-gray-50 shadow-[0_4px_14px_rgba(0,0,0,0.22)] flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
              >
                <span className="text-[#111827] font-semibold text-[16px]">
                  {cluster.count}
                </span>
                {/* Bottom Speech-Bubble Pointer */}
                <span className="w-3 h-3 bg-white rotate-45 absolute -bottom-1.5 left-1/2 -translate-x-1/2 shadow-[2px_2px_4px_rgba(0,0,0,0.08)]" />
              </button>
            ))}

            {/* Photo + Price Map Pins (120,000֏, 80,000֏, 70,000֏, 29,000֏) */}
            {MAP_PHOTO_PINS.map((pin) => (
              <button
                key={pin.id}
                type="button"
                onClick={() => {
                  setSelectedMapPin(pin);
                  setSelectedCluster(null);
                }}
                style={{ top: pin.top, left: pin.left }}
                className={`absolute z-20 w-[112px] sm:w-[118px] bg-white rounded-[12px] p-1 shadow-[0_6px_18px_rgba(0,0,0,0.26)] transition-transform hover:scale-105 hover:z-30 ${
                  selectedMapPin?.id === pin.id ? "ring-2 ring-[#FF8A00] scale-105" : ""
                }`}
              >
                <div className="relative w-full h-[64px] sm:h-[68px] rounded-[9px] overflow-hidden bg-gray-200">
                  <img
                    src={pin.image}
                    alt={pin.price}
                    className="w-full h-full object-cover"
                  />
                  {pin.hasFire && (
                    <span className="absolute top-1.5 left-1.5 w-6 h-6 rounded-full bg-[#FF8A00] shadow-md flex items-center justify-center">
                      <FlameBadgeIcon />
                    </span>
                  )}
                </div>
                <div className="py-1 text-center text-[#111827] font-bold text-[12.5px] leading-tight">
                  {pin.price}
                </div>
                {/* Bottom Pointer */}
                <span className="w-2.5 h-2.5 bg-white rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2" />
              </button>
            ))}
          </div>

          {/* Top-Right Floating Map Controls: Մեծացնել | Փակել x */}
          <div className="absolute top-3.5 right-3.5 z-30 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsMapExpanded((prev) => !prev)}
              className="px-4 py-2.5 rounded-full bg-white hover:bg-gray-50 text-[#1F2937] text-[13.5px] font-medium shadow-[0_3px_12px_rgba(0,0,0,0.18)] flex items-center gap-2 transition-transform active:scale-95"
            >
              <span>{isMapExpanded ? "Փոքրացնել" : "Մեծացնել"}</span>
              <ExpandArrowsIcon />
            </button>

            <button
              type="button"
              onClick={() => {
                setShowMap(false);
                setIsMapExpanded(false);
              }}
              className="px-4 py-2.5 rounded-full bg-white hover:bg-gray-50 text-[#1F2937] text-[13.5px] font-medium shadow-[0_3px_12px_rgba(0,0,0,0.18)] flex items-center gap-2 transition-transform active:scale-95"
            >
              <span>Փակել</span>
              <span className="text-[15px] leading-none text-gray-600">×</span>
            </button>
          </div>

          {/* Interactive Selected Map Pin / Cluster Preview Toast */}
          {(selectedMapPin || selectedCluster) && (
            <div className="absolute bottom-9 left-4 z-30 bg-white rounded-2xl shadow-xl p-3.5 w-[275px] border border-gray-100 animate-fadeIn">
              {selectedMapPin ? (
                <div className="flex items-center gap-3">
                  <img
                    src={selectedMapPin.image}
                    alt={selectedMapPin.title}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <p className="text-xs font-semibold text-[#FF8A00] truncate">
                        {selectedMapPin.location}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSelectedMapPin(null)}
                        className="text-gray-400 hover:text-gray-700 text-sm px-1"
                      >
                        ×
                      </button>
                    </div>
                    <p className="text-sm font-bold text-gray-900 truncate">
                      {selectedMapPin.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Մինչև {selectedMapPin.guests} հյուր •{" "}
                      <span className="font-bold text-gray-900">{selectedMapPin.price}</span>
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500">{selectedCluster.region}</p>
                    <p className="text-sm font-bold text-gray-900">
                      {selectedCluster.count} հասանելի ամառանոց
                    </p>
                    <p className="text-xs text-[#FF8A00] font-medium mt-0.5">
                      Միջին գինը՝ {selectedCluster.avgPrice.toLocaleString("en-US")} ֏
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedCluster(null)}
                    className="text-gray-400 hover:text-gray-700 text-base px-1.5"
                  >
                    ×
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Bottom-Left Google Wordmark */}
          <div className="absolute bottom-2 left-2.5 z-20 pointer-events-none">
            <span
              className="text-white font-semibold text-[18px] tracking-tight"
              style={{ textShadow: "0 1px 3px rgba(0,0,0,0.65)" }}
            >
              Google
            </span>
          </div>

          {/* Bottom-Right Zoom Controls (+ / -) */}
          <div className="absolute bottom-6 right-2.5 z-30 flex flex-col bg-white rounded-[3px] shadow-[0_2px_6px_rgba(0,0,0,0.28)] overflow-hidden">
            <button
              type="button"
              onClick={handleZoomIn}
              aria-label="Մոտեցնել"
              className="w-[34px] h-[34px] flex items-center justify-center text-[#555] hover:text-black hover:bg-gray-50 text-xl font-medium border-b border-gray-200"
            >
              +
            </button>
            <button
              type="button"
              onClick={handleZoomOut}
              aria-label="Հեռացնել"
              className="w-[34px] h-[34px] flex items-center justify-center text-[#555] hover:text-black hover:bg-gray-50 text-xl font-medium"
            >
              −
            </button>
          </div>

          {/* Bottom-Right Map Attribution Bar */}
          <div className="absolute bottom-0 right-0 z-20 bg-white/75 backdrop-blur-[1px] px-2 py-[1px] text-[10px] text-[#333] flex items-center gap-2">
            <span>Keyboard shortcuts</span>
            <span>Map data ©2026 Google</span>
            <span>Terms</span>
            <span>Report a map error</span>
          </div>
        </section>
      )}

      {/* FILTER MODAL */}
      {filterOpen && (
        <div
          onClick={() => setFilterOpen(false)}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl space-y-5"
          >
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h2 className="text-lg font-bold text-[#111827]">Ֆիլտրել ամառանոցները</h2>
              <button
                type="button"
                onClick={() => setFilterOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-500 text-xl"
              >
                ×
              </button>
            </div>

            {/* Location Search */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Տարածաշրջան կամ քաղաք
              </label>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Օր․՝ Ծաղկաձոր, Օհանավան, Ջերմուկ..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-[#FF8A00]"
              />
            </div>

            {/* Minimum Guests */}
            <div>
              <div className="flex justify-between text-sm font-medium text-gray-700 mb-1.5">
                <span>Հյուրերի նվազագույն քանակ</span>
                <span className="text-[#FF8A00] font-bold">{minGuests} հյուր</span>
              </div>
              <input
                type="range"
                min="1"
                max="16"
                value={minGuests}
                onChange={(e) => setMinGuests(Number(e.target.value))}
                className="w-full accent-[#FF8A00]"
              />
            </div>

            {/* Maximum Price */}
            <div>
              <div className="flex justify-between text-sm font-medium text-gray-700 mb-1.5">
                <span>Առավելագույն արժեք (1 օր)</span>
                <span className="text-[#FF8A00] font-bold">
                  {maxPrice.toLocaleString("en-US")} ֏
                </span>
              </div>
              <input
                type="range"
                min="25000"
                max="150000"
                step="5000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#FF8A00]"
              />
            </div>

            {/* Quick Amenity Pills */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Հարմարություններ
              </label>
              <div className="flex flex-wrap gap-2">
                {["Լողավազան", "Բուխարի", "Տաղավար", "Ջակուզի", "A-Frame"].map((amenity) => (
                  <button
                    key={amenity}
                    type="button"
                    onClick={() =>
                      setSelectedAmenity((prev) => (prev === amenity ? "" : amenity))
                    }
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                      selectedAmenity === amenity
                        ? "bg-[#11142D] text-white border-[#11142D]"
                        : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    {amenity}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <button
                type="button"
                onClick={handleResetFilters}
                className="text-sm font-medium text-gray-500 hover:text-gray-800"
              >
                Մաքրել բոլորը
              </button>
              <button
                type="button"
                onClick={() => setFilterOpen(false)}
                className="px-5 py-2.5 rounded-full bg-[#11142D] text-white text-sm font-semibold hover:opacity-95"
              >
                Ցուցադրել ({filteredListings.length})
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PROPERTY DETAILS & BOOKING MODAL */}
      {activeProperty && (
        <div
          onClick={() => setActiveProperty(null)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
          >
            {/* Header Image */}
            <div className="relative h-60 sm:h-72 bg-gray-200 shrink-0">
              <img
                src={activeProperty.images[0]}
                alt={activeProperty.location}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveProperty(null)}
                className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/95 hover:bg-white shadow-md flex items-center justify-center text-gray-800 text-xl font-medium"
              >
                ×
              </button>
              <button
                type="button"
                onClick={() => toggleFavorite(activeProperty.id)}
                className="absolute bottom-3.5 right-3.5 w-9 h-9 rounded-full bg-white/95 hover:bg-white shadow-md flex items-center justify-center"
              >
                <HeartIcon filled={favorites.includes(activeProperty.id)} />
              </button>
            </div>

            {/* Body & Booking Form */}
            <div className="p-6 overflow-y-auto space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xl font-bold text-gray-900">
                    <PinIcon />
                    <span>{activeProperty.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                    <GuestsIcon />
                    <span>Մինչև {activeProperty.guests} հյուր</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-2xl font-bold text-[#111827]">
                  <PriceTagIcon />
                  <span>{activeProperty.price.toLocaleString("en-US")} ֏ / օր</span>
                </div>
              </div>

              <p className="text-sm text-gray-600 leading-relaxed">
                {activeProperty.description}
              </p>

              {/* Amenities Tags */}
              <div className="flex flex-wrap gap-2">
                {activeProperty.amenities.map((am) => (
                  <span
                    key={am}
                    className="px-3 py-1 rounded-full bg-orange-50 text-[#FF8A00] text-xs font-semibold"
                  >
                    {am}
                  </span>
                ))}
              </div>

              {/* Interactive Booking Form */}
              {bookingSubmitted ? (
                <div className="p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 text-sm">
                  <p className="font-bold">Ամրագրման հայտը հաջողությամբ ուղարկվեց։</p>
                  <p className="mt-1">
                    Մեր մասնագետը շուտով կկապվի Ձեզ հետ ({bookingPhone})՝ {bookingDate} ամսաթվի
                    համար։
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleBookingSubmit}
                  className="pt-4 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-3 gap-3"
                >
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Ամսաթիվ
                    </label>
                    <input
                      type="date"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      required
                      className="w-full px-3 py-2 rounded-xl border border-gray-300 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Հյուրերի քանակ
                    </label>
                    <input
                      type="number"
                      min="1"
                      max={activeProperty.guests}
                      value={bookingGuests}
                      onChange={(e) => setBookingGuests(Number(e.target.value))}
                      required
                      className="w-full px-3 py-2 rounded-xl border border-gray-300 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Հեռախոսահամար
                    </label>
                    <input
                      type="tel"
                      value={bookingPhone}
                      onChange={(e) => setBookingPhone(e.target.value)}
                      placeholder="+374 XX XXXXXX"
                      required
                      className="w-full px-3 py-2 rounded-xl border border-gray-300 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="sm:col-span-3 mt-1 w-full py-3 rounded-full bg-[#11142D] hover:opacity-95 text-white font-semibold text-sm transition-opacity"
                  >
                    Ամրագրել հիմա ({activeProperty.price.toLocaleString("en-US")} ֏)
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}