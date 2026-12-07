
import { useState } from "react";

const cabins = [
  {
    id: 1,
    name: "Dilijan Forest House",
    region: "Դիլիջան",
    price: 55000,
    guests: 4,
    bedrooms: 2,
    rating: 4.97,
    reviews: 42,
    best: true,
    image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=900",
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=900",
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=900"
    ],
    amenities: ["wifi", "parking", "bbq"]
  },
  {
    id: 2,
    name: "A-Frame Mountain Cabin",
    region: "Ծաղկաձոր",
    price: 65000,
    guests: 5,
    bedrooms: 2,
    rating: 4.91,
    reviews: 37,
    best: true,
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=900",
    images: [
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=900",
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=900"
    ],
    amenities: ["wifi", "parking", "pool"]
  },
  {
    id: 3,
    name: "Sevan Shore House",
    region: "Սևան",
    price: 40000,
    guests: 4,
    bedrooms: 1,
    rating: 4.84,
    reviews: 41,
    best: false,
    image: "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?w=900",
    images: [
      "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?w=900",
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900"
    ],
    amenities: ["wifi", "parking", "bbq"]
  },
  {
    id: 4,
    name: "Aghveran Park Cottage",
    region: "Աղվերան",
    price: 38000,
    guests: 4,
    bedrooms: 2,
    rating: 4.79,
    reviews: 19,
    best: false,
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900",
    images: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900",
      "https://images.unsplash.com/photo-1505843513577-22bb7d21e455?w=900"
    ],
    amenities: ["wifi", "parking", "bbq", "pets"]
  },
  {
    id: 5,
    name: "Eco Glass Cabin",
    region: "Ստեփանավան",
    price: 50000,
    guests: 2,
    bedrooms: 1,
    rating: 4.92,
    reviews: 28,
    best: true,
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=900",
    images: [
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=900",
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=900"
    ],
    amenities: ["wifi", "parking", "breakfast"]
  },
  {
    id: 6,
    name: "Jermuk Mountain Lodge",
    region: "Ջերմուկ",
    price: 48000,
    guests: 5,
    bedrooms: 2,
    rating: 4.86,
    reviews: 22,
    best: false,
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900",
    images: [
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900",
      "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=900"
    ],
    amenities: ["wifi", "parking", "bbq", "breakfast"]
  }
];

const regions = [
  "Բոլորը",
  "Դիլիջան",
  "Ծաղկաձոր",
  "Սևան",
  "Աղվերան",
  "Ստեփանավան",
  "Ջերմուկ"
];

const amenityOptions = [
  { id: "wifi", label: "Wi-Fi" },
  { id: "parking", label: "Ավտոկայանատեղի" },
  { id: "pool", label: "Լողավազան" },
  { id: "bbq", label: "Խորովածի գոտի" },
  { id: "pets", label: "Կենդանիների թույլտվություն" },
  { id: "breakfast", label: "Նախաճաշ" }
];

export default function Tnakaner() {
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("Բոլորը");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [guests, setGuests] = useState(1);
  const [bedrooms, setBedrooms] = useState(0);
  const [amenities, setAmenities] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [selected, setSelected] = useState(null);
  const [currentImages, setCurrentImages] = useState({});
  const [mobileFilters, setMobileFilters] = useState(false);
  const [adName, setAdName] = useState("");
  const [adPhone, setAdPhone] = useState("");
  const [adSent, setAdSent] = useState(false);

  const toggleFavorite = (id) => {
    setFavorites(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const filteredCabins = cabins.filter(cabin => {
    const matchesSearch =
      cabin.name.toLowerCase().includes(search.toLowerCase()) ||
      cabin.region.toLowerCase().includes(search.toLowerCase());

    const matchesRegion =
      region === "Բոլորը" || cabin.region === region;

    const matchesPrice =
      (!minPrice || cabin.price >= Number(minPrice)) &&
      (!maxPrice || cabin.price <= Number(maxPrice));

    const matchesGuests = cabin.guests >= guests;
    const matchesBedrooms = cabin.bedrooms >= bedrooms;

    const matchesAmenities = amenities.every(item =>
      cabin.amenities.includes(item)
    );

    const matchesFavorites =
      !favoritesOnly || favorites.includes(cabin.id);

    return (
      matchesSearch &&
      matchesRegion &&
      matchesPrice &&
      matchesGuests &&
      matchesBedrooms &&
      matchesAmenities &&
      matchesFavorites
    );
  });

  const resetFilters = () => {
    setSearch("");
    setRegion("Բոլորը");
    setMinPrice("");
    setMaxPrice("");
    setGuests(1);
    setBedrooms(0);
    setAmenities([]);
    setFavoritesOnly(false);
  };

  const styles = `
    * { box-sizing: border-box; }
    .tn-page {
      min-height: 100vh;
      background: #fafafa;
      color: #292929;
      font-family: Arial, sans-serif;
    }
    .tn-page button, .tn-page input, .tn-page select {
      font-family: inherit;
    }
    .tn-header {
      position: sticky;
      top: 0;
      z-index: 20;
      background: rgba(255,255,255,.97);
      border-bottom: 1px solid #eee;
    }
    .tn-header-inner {
      max-width: 1440px;
      margin: auto;
      padding: 0 35px;
      height: 70px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 20px;
    }
    .tn-logo {
      font-size: 21px;
      font-weight: 900;
      letter-spacing: 1px;
      color: #222;
      text-decoration: none;
      white-space: nowrap;
    }
    .tn-logo span { color: #f47732; }
    .tn-nav {
      display: flex;
      align-items: center;
      gap: 28px;
    }
    .tn-nav a {
      text-decoration: none;
      color: #555;
      font-size: 13px;
      white-space: nowrap;
    }
    .tn-nav a:hover, .tn-nav .tn-active { color: #f47732; }
    .tn-header-actions {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .tn-search {
      width: 190px;
      padding: 10px 15px;
      border: 1px solid #eee;
      border-radius: 30px;
      outline: none;
      background: #fafafa;
      font-size: 12px;
    }
    .tn-fav-btn {
      border: 1px solid #eee;
      background: white;
      border-radius: 50%;
      width: 38px;
      height: 38px;
      cursor: pointer;
      font-size: 17px;
    }
    .tn-hero {
      min-height: 340px;
      padding: 65px 8%;
      display: flex;
      align-items: center;
      color: white;
      background:
        linear-gradient(90deg, rgba(0,0,0,.67), rgba(0,0,0,.12)),
        url("https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=1800")
        center/cover;
    }
    .tn-hero-content { max-width: 650px; }
    .tn-hero-label {
      color: #ffad70;
      letter-spacing: 3px;
      font-size: 11px;
      font-weight: bold;
    }
    .tn-hero h1 {
      font-size: clamp(30px, 5vw, 49px);
      line-height: 1.2;
      margin: 18px 0;
    }
    .tn-hero p {
      color: #eee;
      font-size: 14px;
      line-height: 1.7;
    }
    .tn-hero-search {
      display: flex;
      max-width: 470px;
      gap: 10px;
      margin-top: 27px;
      padding: 8px;
      background: white;
      border-radius: 12px;
    }
    .tn-hero-search input {
      flex: 1;
      min-width: 0;
      padding: 10px;
      border: none;
      outline: none;
      color: #333;
    }
    .tn-orange-btn {
      border: none;
      background: #f47732;
      color: white;
      padding: 12px 22px;
      border-radius: 9px;
      cursor: pointer;
      font-weight: 600;
    }
    .tn-categories {
      max-width: 1440px;
      margin: auto;
      padding: 23px 35px;
      display: flex;
      gap: 12px;
      overflow-x: auto;
      border-bottom: 1px solid #eee;
    }
    .tn-category {
      border: 1px solid #e8e8e8;
      background: white;
      color: #666;
      border-radius: 25px;
      padding: 11px 19px;
      white-space: nowrap;
      cursor: pointer;
      font-size: 12px;
    }
    .tn-category:hover, .tn-category.active {
      color: white;
      background: #f47732;
      border-color: #f47732;
    }
    .tn-main {
      max-width: 1440px;
      margin: auto;
      padding: 42px 35px 80px;
    }
    .tn-heading {
      display: flex;
      justify-content: space-between;
      align-items: end;
      margin-bottom: 28px;
    }
    .tn-heading small {
      color: #f47732;
      font-weight: bold;
      letter-spacing: 2px;
      font-size: 10px;
    }
    .tn-heading h2 {
      font-size: 27px;
      margin: 10px 0;
    }
    .tn-heading p {
      color: #999;
      font-size: 13px;
      margin: 0;
    }
    .tn-results {
      color: #888;
      font-size: 12px;
    }
    .tn-layout {
      display: grid;
      grid-template-columns: 245px minmax(0,1fr);
      gap: 25px;
      align-items: start;
    }
    .tn-sidebar {
      background: white;
      border: 1px solid #eee;
      border-radius: 15px;
      padding: 22px;
      position: sticky;
      top: 90px;
    }
    .tn-sidebar h3 {
      font-size: 18px;
      margin: 0 0 22px;
    }
    .tn-filter-group {
      padding: 19px 0;
      border-top: 1px solid #eee;
    }
    .tn-filter-group h4 {
      font-size: 13px;
      margin: 0 0 13px;
    }
    .tn-filter-group select, .tn-filter-group input[type=number] {
      width: 100%;
      border: 1px solid #e5e5e5;
      padding: 11px;
      border-radius: 9px;
      background: white;
      outline: none;
      font-size: 12px;
    }
    .tn-price-inputs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 7px;
    }
    .tn-counter {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #fafafa;
      border: 1px solid #eee;
      border-radius: 10px;
      padding: 8px;
      font-size: 12px;
    }
    .tn-counter button {
      width: 28px;
      height: 28px;
      border: 1px solid #eee;
      background: white;
      border-radius: 8px;
      cursor: pointer;
    }
    .tn-checkbox {
      display: flex;
      align-items: center;
      gap: 9px;
      margin: 12px 0;
      color: #666;
      font-size: 12px;
      cursor: pointer;
    }
    .tn-checkbox input { accent-color: #f47732; }
    .tn-room-buttons {
      display: flex;
      gap: 7px;
    }
    .tn-room-buttons button {
      padding: 8px 13px;
      border: 1px solid #eee;
      background: white;
      border-radius: 20px;
      cursor: pointer;
      font-size: 11px;
    }
    .tn-room-buttons button.active {
      background: #252525;
      color: white;
    }
    .tn-reset {
      width: 100%;
      background: white;
      border: 1px solid #ddd;
      padding: 11px;
      border-radius: 9px;
      cursor: pointer;
      font-size: 12px;
    }
    .tn-grid {
      display: grid;
      grid-template-columns: repeat(3,minmax(0,1fr));
      gap: 19px;
    }
    .tn-card {
      min-width: 0;
      background: white;
      border: 1px solid #eee;
      border-radius: 15px;
      overflow: hidden;
      cursor: pointer;
      transition: .25s;
    }
    .tn-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 30px rgba(0,0,0,.08);
    }
    .tn-card-image {
      height: 185px;
      position: relative;
      overflow: hidden;
      background: #eee;
    }
    .tn-card-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: .4s;
    }
    .tn-card:hover .tn-card-image img { transform: scale(1.05); }
    .tn-card-overlay {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;
      color: rgba(255,255,255,.3);
      font-size: 16px;
      font-weight: 900;
      letter-spacing: 4px;
    }
    .tn-heart {
      position: absolute;
      right: 12px;
      top: 12px;
      width: 34px;
      height: 34px;
      border: none;
      border-radius: 50%;
      background: rgba(0,0,0,.4);
      color: white;
      font-size: 18px;
      cursor: pointer;
    }
    .tn-best {
      position: absolute;
      top: 12px;
      left: 12px;
      background: white;
      color: #333;
      border-radius: 20px;
      padding: 6px 10px;
      font-size: 9px;
      font-weight: bold;
    }
    .tn-card-body { padding: 15px; }
    .tn-card-location {
      font-size: 11px;
      color: #888;
      margin-bottom: 9px;
    }
    .tn-card-title {
      font-size: 15px;
      font-weight: bold;
      margin: 0 0 10px;
      color: #282828;
    }
    .tn-card-details {
      color: #999;
      font-size: 10px;
      margin-bottom: 15px;
    }
    .tn-card-bottom {
      border-top: 1px solid #eee;
      padding-top: 13px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 5px;
    }
    .tn-card-price strong {
      font-size: 15px;
      color: #252525;
    }
    .tn-card-price span {
      font-size: 10px;
      color: #999;
    }
    .tn-card-bottom button {
      background: #fff2e9;
      border: none;
      color: #f47732;
      border-radius: 8px;
      padding: 9px 11px;
      font-size: 10px;
      cursor: pointer;
    }
    .tn-empty {
      grid-column: 1/-1;
      text-align: center;
      background: white;
      padding: 50px 20px;
      border-radius: 15px;
      color: #888;
    }
    .tn-footer {
      position: relative;
      background: #1c2520;
      color: white;
      overflow: hidden;
    }
    .tn-footer-bg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      opacity: .17;
    }
    .tn-footer-content {
      position: relative;
      max-width: 1050px;
      margin: auto;
      padding: 55px 25px 25px;
    }
    .tn-footer-box {
      background: rgba(0,0,0,.45);
      border: 1px solid rgba(255,255,255,.15);
      border-radius: 18px;
      padding: 35px;
      text-align: center;
    }
    .tn-footer-box h2 { font-size: 22px; }
    .tn-footer-box p {
      color: #ccc;
      font-size: 12px;
      line-height: 1.8;
    }
    .tn-ad-form {
      display: grid;
      grid-template-columns: repeat(2,1fr);
      gap: 10px;
      margin-top: 25px;
    }
    .tn-ad-form input {
      width: 100%;
      padding: 13px;
      border: 1px solid #777;
      border-radius: 9px;
      background: rgba(255,255,255,.1);
      color: white;
      outline: none;
    }
    .tn-ad-form input::placeholder { color: #ddd; }
    .tn-ad-form button { grid-column: 1/-1; }
    .tn-footer-bottom {
      text-align: center;
      border-top: 1px solid #ffffff25;
      padding: 20px 0 0;
      margin-top: 30px;
      color: #aaa;
      font-size: 11px;
    }
    .tn-modal-overlay {
      position: fixed;
      inset: 0;
      z-index: 100;
      background: rgba(0,0,0,.65);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .tn-modal {
      position: relative;
      width: 100%;
      max-width: 650px;
      max-height: 90vh;
      overflow-y: auto;
      background: white;
      border-radius: 18px;
    }
    .tn-modal-image {
      width: 100%;
      height: 300px;
      object-fit: cover;
    }
    .tn-modal-content { padding: 25px; }
    .tn-modal-content h2 { margin: 10px 0; }
    .tn-modal-content p {
      color: #777;
      line-height: 1.7;
      font-size: 13px;
    }
    .tn-modal-close {
      position: absolute;
      right: 12px;
      top: 12px;
      width: 35px;
      height: 35px;
      border: none;
      border-radius: 50%;
      background: white;
      font-size: 22px;
      cursor: pointer;
    }
    .tn-mobile-filter {
      display: none;
      background: white;
      border: 1px solid #eee;
      border-radius: 25px;
      padding: 10px 15px;
      cursor: pointer;
    }
    .tn-drawer {
      position: fixed;
      inset: 0;
      z-index: 90;
      background: rgba(0,0,0,.5);
      display: flex;
      justify-content: flex-end;
    }
    .tn-drawer-content {
      background: white;
      width: 330px;
      max-width: 90%;
      height: 100%;
      overflow-y: auto;
      padding: 22px;
    }
    @media(max-width:1100px) {
      .tn-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
      .tn-nav { gap: 13px; }
      .tn-search { width: 130px; }
    }
    @media(max-width:800px) {
      .tn-header-inner { flex-wrap: wrap; height: auto; padding: 15px 20px; }
      .tn-nav { display: none; }
      .tn-layout { grid-template-columns: 1fr; }
      .tn-sidebar { display: none; }
      .tn-mobile-filter { display: block; }
      .tn-main { padding: 30px 18px 55px; }
      .tn-categories { padding: 18px; }
      .tn-hero { padding: 55px 7%; }
    }
    @media(max-width:550px) {
      .tn-grid { grid-template-columns: 1fr; }
      .tn-heading h2 { font-size: 22px; }
      .tn-hero h1 { font-size: 31px; }
      .tn-hero-search { flex-wrap: wrap; }
      .tn-hero-search button { width: 100%; }
      .tn-search { width: 115px; }
      .tn-header-inner { padding: 12px; }
      .tn-ad-form { grid-template-columns: 1fr; }
      .tn-ad-form button { grid-column: auto; }
      .tn-footer-box { padding: 22px 15px; }
    }
  `;

  const FilterContent = () => (
    <>
      <h3>Ֆիլտրեր</h3>

      <div className="tn-filter-group">
        <h4>Տարածաշրջան</h4>
        <select value={region} onChange={e => setRegion(e.target.value)}>
          {regions.map(item => <option key={item}>{item}</option>)}
        </select>
      </div>

      <div className="tn-filter-group">
        <h4>Գին (֏)</h4>
        <div className="tn-price-inputs">
          <input type="number" placeholder="Նվազագույն" value={minPrice} onChange={e => setMinPrice(e.target.value)} />
          <input type="number" placeholder="Առավելագույն" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
        </div>
      </div>

      <div className="tn-filter-group">
        <h4>Հյուրերի քանակ</h4>
        <div className="tn-counter">
          <button onClick={() => setGuests(v => Math.max(1, v - 1))}>−</button>
          <strong>{guests} հյուր</strong>
          <button onClick={() => setGuests(v => v + 1)}>+</button>
        </div>
      </div>

      <div className="tn-filter-group">
        <h4>Ննջասենյակներ</h4>
        <div className="tn-room-buttons">
          {[0, 1, 2, 3].map(n => (
            <button key={n} className={bedrooms === n ? "active" : ""} onClick={() => setBedrooms(n)}>
              {n === 0 ? "Բոլորը" : n === 3 ? "3+" : n}
            </button>
          ))}
        </div>
      </div>

      <div className="tn-filter-group">
        <h4>Հարմարություններ</h4>
        {amenityOptions.map(item => (
          <label className="tn-checkbox" key={item.id}>
            <input
              type="checkbox"
              checked={amenities.includes(item.id)}
              onChange={() => setAmenities(prev =>
                prev.includes(item.id)
                  ? prev.filter(a => a !== item.id)
                  : [...prev, item.id]
              )}
            />
            {item.label}
          </label>
        ))}
      </div>

      <button className="tn-reset" onClick={resetFilters}>Մաքրել ֆիլտրերը</button>
    </>
  );

  return (
    <div className="tn-page">
      <style>{styles}</style>

      <header className="tn-header">
        <div className="tn-header-inner">
          <a href="/" className="tn-logo">AMARANOC<span>.AM</span></a>

          <nav className="tn-nav">
            <a href="/" >Գլխավոր</a>
            <a href="/zexcher">Զեղչեր</a>
            <a href="/carayutyunner">Ծառայություններ</a>
            <a href="/mermasin">Մեր մասին</a>
          </nav>

          <div className="tn-header-actions">
            <input
              className="tn-search"
              placeholder="Որոնել..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button className="tn-fav-btn" onClick={() => setFavoritesOnly(v => !v)}>
              {favoritesOnly ? "❤️" : "♡"}
            </button>
          </div>
        </div>
      </header>

      <section className="tn-hero">
        <div className="tn-hero-content">
          <span className="tn-hero-label">AMARANOC.AM</span>
          <h1>Գտիր քո կատարյալ հանգիստը Հայաստանում</h1>
          <p>Բացահայտիր Հայաստանի ամենագեղեցիկ տնակները և վայելիր անմոռանալի հանգիստը բնության գրկում։</p>

          <div className="tn-hero-search">
            <input
              placeholder="Ո՞ր վայրում ես ցանկանում հանգստանալ"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button className="tn-orange-btn" onClick={() => document.getElementById("tn-list").scrollIntoView({ behavior: "smooth" })}>
              Որոնել
            </button>
          </div>
        </div>
      </section>

      <div className="tn-categories">
        {regions.map(item => (
          <button
            key={item}
            className={`tn-category ${region === item ? "active" : ""}`}
            onClick={() => setRegion(item)}
          >
            {item === "Բոլորը" ? "Բոլոր տնակները" : item}
          </button>
        ))}
      </div>

      <main className="tn-main" id="tn-list">
        <div className="tn-heading">
          <div>
            <small>ԲԱՑԱՀԱՅՏԻՐ ՀԱՅԱՍՏԱՆԸ</small>
            <h2>Տնակներ և հանգստյան տներ</h2>
            <p>Ընտրիր քո նախընտրած վայրը և ամրագրիր հանգիստդ։</p>
          </div>
          <span className="tn-results">{filteredCabins.length} առաջարկ</span>
        </div>

        <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
          <button className="tn-mobile-filter" onClick={() => setMobileFilters(true)}>
            ⚙ Ֆիլտրեր
          </button>
          <button className="tn-mobile-filter" onClick={() => setFavoritesOnly(v => !v)}>
            ♡ Սիրվածներ
          </button>
        </div>

        <div className="tn-layout">
          <aside className="tn-sidebar">
            <FilterContent />
          </aside>

          <div className="tn-grid">
            {filteredCabins.length === 0 ? (
              <div className="tn-empty">
                <h3>Տնակներ չեն գտնվել</h3>
                <p>Փորձիր փոխել որոնման կամ ֆիլտրերի պայմանները։</p>
                <button className="tn-orange-btn" onClick={resetFilters}>Մաքրել ֆիլտրերը</button>
              </div>
            ) : (
              filteredCabins.map(cabin => (
                <article className="tn-card" key={cabin.id} onClick={() => setSelected(cabin)}>
                  <div className="tn-card-image">
                    <img
                      src={cabin.images[currentImages[cabin.id] || 0]}
                      alt={cabin.name}
                    />
                    <div className="tn-card-overlay">AMARANOC</div>

                    <button
                      className="tn-heart"
                      onClick={e => {
                        e.stopPropagation();
                        toggleFavorite(cabin.id);
                      }}
                    >
                      {favorites.includes(cabin.id) ? "❤️" : "♡"}
                    </button>

                    {cabin.best && <span className="tn-best">Լավագույն առաջարկ</span>}

                    {cabin.images.length > 1 && (
                      <>
                        <button
                          onClick={e => {
                            e.stopPropagation();
                            setCurrentImages(prev => ({
                              ...prev,
                              [cabin.id]: ((prev[cabin.id] || 0) - 1 + cabin.images.length) % cabin.images.length
                            }));
                          }}
                          style={arrowStyle("left")}
                        >‹</button>
                        <button
                          onClick={e => {
                            e.stopPropagation();
                            setCurrentImages(prev => ({
                              ...prev,
                              [cabin.id]: ((prev[cabin.id] || 0) + 1) % cabin.images.length
                            }));
                          }}
                          style={arrowStyle("right")}
                        >›</button>
                      </>
                    )}
                  </div>

                  <div className="tn-card-body">
                    <div className="tn-card-location">📍 {cabin.region}</div>
                    <h3 className="tn-card-title">{cabin.name}</h3>
                    <div className="tn-card-details">
                      ★ {cabin.rating} ({cabin.reviews} կարծիք) · {cabin.guests} հյուր · {cabin.bedrooms} ննջասենյակ
                    </div>
                    <div className="tn-card-bottom">
                      <div className="tn-card-price">
                        <strong>{cabin.price.toLocaleString("hy-AM")} ֏</strong>
                        <span> / գիշեր</span>
                      </div>
                      <button>Ամրագրել</button>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </main>

      <footer className="tn-footer">
        <img
          className="tn-footer-bg"
          src="https://images.unsplash.com/photo-1511497584788-876760111969?w=1600"
          alt=""
        />
        <div className="tn-footer-content">
          <div className="tn-footer-box">
            <h2>ՏԵՂԱԴՐԻՐ ՔՈ ՏՆԱԿԸ ՄԵԶ ՄՈՏ</h2>
            <p>Ունե՞ս հանգստյան տուն։ Լրացրու տվյալներդ, և մենք կապ կհաստատենք քեզ հետ։</p>

            {adSent ? (
              <p>Շնորհակալություն։ Ձեր հայտը հաջողությամբ ուղարկվել է։</p>
            ) : (
              <form
                className="tn-ad-form"
                onSubmit={e => {
                  e.preventDefault();
                  setAdSent(true);
                }}
              >
                <input required placeholder="Անուն Ազգանուն" value={adName} onChange={e => setAdName(e.target.value)} />
                <input required type="tel" placeholder="Հեռախոսահամար" value={adPhone} onChange={e => setAdPhone(e.target.value)} />
                <button className="tn-orange-btn">Ուղարկել հայտը</button>
              </form>
            )}
          </div>
          <div className="tn-footer-bottom">
            © 2026 AMARANOC.AM — Բոլոր իրավունքները պաշտպանված են։
          </div>
        </div>
      </footer>

      {mobileFilters && (
        <div className="tn-drawer" onClick={() => setMobileFilters(false)}>
          <div className="tn-drawer-content" onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
              <strong>Ֆիլտրեր</strong>
              <button onClick={() => setMobileFilters(false)}>✕</button>
            </div>
            <FilterContent />
          </div>
        </div>
      )}

      {selected && (
        <div className="tn-modal-overlay" onClick={() => setSelected(null)}>
          <div className="tn-modal" onClick={e => e.stopPropagation()}>
            <button className="tn-modal-close" onClick={() => setSelected(null)}>×</button>
            <img className="tn-modal-image" src={selected.images[0]} alt={selected.name} />
            <div className="tn-modal-content">
              <small style={{ color: "#f47732" }}>📍 {selected.region}</small>
              <h2>{selected.name}</h2>
              <p>Հարմարավետ հանգստյան տուն՝ բնության գրկում։ Հիանալի ընտրություն ընտանիքի և ընկերների հետ հանգստանալու համար։</p>
              <p>★ {selected.rating} · {selected.reviews} կարծիք · {selected.guests} հյուր · {selected.bedrooms} ննջասենյակ</p>
              <h3>{selected.price.toLocaleString("hy-AM")} ֏ / գիշեր</h3>
              <button className="tn-orange-btn" onClick={() => alert("Ամրագրման հայտը շուտով հասանելի կլինի։")}>
                Ամրագրել
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function arrowStyle(side) {
  return {
    position: "absolute",
    top: "50%",
    [side]: "8px",
    transform: "translateY(-50%)",
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    border: "none",
    background: "rgba(255,255,255,.9)",
    fontSize: "20px",
    cursor: "pointer"
  };
}





















