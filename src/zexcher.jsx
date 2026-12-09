import React, { useState } from 'react';
import {
  Search,
  Globe,
  User,
  MapPin,
  Users,
  Tag,
  ChevronLeft,
  ChevronRight,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Home,
  Triangle,
  Warehouse,
  Waves,
} from 'lucide-react';

const specialDiscounts = [
  {
    id: 1,
    percent: '-15%',
    title: 'Մեծ զեղչեր կորպորատիվ միջոցառումների համար',
    subtitle: 'Պատվիրեք և ստացեք 15% զեղչ ցանկացած առանձնատան համար',
    image:
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    percent: '-10%',
    title: 'Ամենօրյա զեղչեր մի քանի օր ամրագրելու դեպքում',
    subtitle: 'Ամրագրեք 2 և ավելի օր և ստացեք 10% զեղչ',
    image:
      'https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    percent: '-5%',
    title: 'Նախապես ամրագրելու դեպքում 5% զեղչ',
    subtitle: 'Ամրագրեք առնվազն 10 օր առաջ և ստացեք 5% զեղչ',
    image:
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=900&q=80',
  },
];

const hotOffers = [
  {
    id: 1,
    location: 'Դիլիջան',
    guests: 12,
    price: '35,000 ֏',
    discount: '-15%',
    image:
      'https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1778660910917--0.5990204695636232image.webp&w=1920&q=75',
  },
  {
    id: 2,
    location: 'Ծաղկաձոր',
    guests: 8,
    price: '45,000 ֏',
    discount: '-10%',
    image:
      'https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1759149473223--0.33907271602966693image.webp&w=1920&q=75',
  },
  {
    id: 3,
    location: 'Աշտարակ',
    guests: 20,
    price: '70,000 ֏',
    discount: '-20%',
    image:
      'https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1764083598180--0.6582491079586374image.webp&w=1920&q=75',
  },
  {
    id: 4,
    location: 'Ձորաղբյուր',
    guests: 15,
    price: '75,000 ֏',
    discount: '-15%',
    image:
      'https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1762686772282--0.7753343924665224image.webp&w=1920&q=75',
  },
  {
    id: 5,
    location: 'Արզնի',
    guests: 10,
    price: '55,000 ֏',
    discount: '-10%',
    image:
      'https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1758095203425--0.034694092059661896image.webp&w=1920&q=75',
  },
  {
    id: 6,
    location: 'Գառնի',
    guests: 18,
    price: '65,000 ֏',
    discount: '-15%',
    image:
      'https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1789818873676--0.5019577446241026image.webp&w=1920&q=75',
  },
  {
    id: 7,
    location: 'Բջնի',
    guests: 14,
    price: '50,000 ֏',
    discount: '-20%',
    image:
      'https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1763196873802--0.32875657677659165image.webp&w=1920&q=75',
  },
  {
    id: 8,
    location: 'Նոր Հաճն',
    guests: 25,
    price: '80,000 ֏',
    discount: '-10%',
    image:
      'https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1772031870801--0.4223948999945075image.webp&w=1920&q=75',
  },
  {
    id: 9,
    location: 'Պտղնի',
    guests: 30,
    price: '100,000 ֏',
    discount: '-15%',
    image:
      'https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2Fcompressed_images%2Fcompressed_1756396894573--0.7238261570241147image.webp&w=1920&q=75',
  },
];

const giftAmounts = [
  '50,000 ֏',
  '60,000 ֏',
  '70,000 ֏',
  '80,000 ֏',
  '90,000 ֏',
  '100,000 ֏',
];

export default function Zexcher() {
  const [selectedGift, setSelectedGift] = useState('50,000 ֏');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
  });

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormData({ name: '', phone: '', email: '' });
  };

  return (
    <div className="min-h-screen bg-white text-[#101623] font-sans">
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
        <div className="max-w-[1440px] mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#FF7A00] flex items-center justify-center text-white font-bold text-lg">
              A
            </div>
            <span className="text-xl font-extrabold tracking-wider text-[#101623]">
              AMARANOC<span className="text-[#FF7A00]">.AM</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-10 text-sm font-medium text-[#101623]">
            <a href="#" className="hover:text-[#FF7A00] transition">
              Գլխավոր
            </a>
            <a
              href="#"
              className="text-[#101623] font-semibold relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#FF7A00]"
            >
              Զեղչեր
            </a>
            <a href="#" className="hover:text-[#FF7A00] transition">
              Ծառայություններ
            </a>
            <a href="#" className="hover:text-[#FF7A00] transition">
              Մեր մասին
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <button type="button" className="p-2 text-gray-600 hover:text-[#FF7A00] transition">
              <Globe className="w-5 h-5" />
            </button>
            <button type="button" className="p-2 text-gray-600 hover:text-[#FF7A00] transition">
              <User className="w-5 h-5" />
            </button>
            <div className="relative hidden sm:block">
              <input
                type="text"
                placeholder="Որոնում"
                className="w-44 pl-4 pr-9 py-1.5 text-sm border border-gray-200 rounded-full focus:outline-none focus:border-[#FF7A00]"
              />
              <Search className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="max-w-[1440px] mx-auto px-6 pt-10 pb-8">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-[1px] bg-gray-200 flex-1 max-w-[320px]" />
            <h1 className="text-xl md:text-2xl font-bold tracking-wide uppercase text-[#101623]">
              ՀԱՏՈՒԿ ԶԵՂՉԵՐ
            </h1>
            <div className="h-[1px] bg-gray-200 flex-1 max-w-[320px]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {specialDiscounts.map((item) => (
              <div
                key={item.id}
                className="relative h-56 rounded-2xl overflow-hidden group cursor-pointer shadow-sm"
              >
                <img
                  src={item.image}
                  alt={item.percent}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-black/60 p-6 flex flex-col justify-between text-white">
                  <span className="text-4xl md:text-5xl font-extrabold tracking-tight">
                    {item.percent}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold mb-1 leading-snug">{item.title}</h3>
                    <p className="text-xs text-gray-200 leading-relaxed">{item.subtitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-[1440px] mx-auto px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-100 rounded-2xl p-8 md:p-10 shadow-sm flex flex-col justify-center">
              <h2 className="text-xl md:text-2xl font-extrabold uppercase leading-snug mb-4">
                ՊԱՏՎԻՐԻ՛Ր <span className="text-[#FF7A00]">ՆՎԵՐ ՔԱՐՏ</span>
                <br />
                ՔՈ ԿԱՄ ԸՆԿԵՐՆԵՐԻԴ ՀԱՄԱՐ
              </h2>
              <div className="w-full h-[1px] bg-[#FF7A00]/40 mb-5" />
              <p className="text-sm text-gray-600 leading-relaxed">
                Բաց մի թող մեր բացառիկ զեղչի քարտերը։ Եթե պլանավորում ես Ձեր հաջորդ արձակուրդը՝
                ընկերների կամ ընտանիքի անդամների հետ, մեր զեղչի քարտերը առաջարկում են անգերազանցելի
                խնայողություններ առանձնատների և ծառայությունների լայն տեսականիով: Ընտրիր քարտի
                արժեքը և նվիրիր անմոռանալի հանգիստ։
              </p>
            </div>

            <div className="rounded-2xl p-8 md:p-10 text-white flex flex-col items-center justify-center text-center shadow-md bg-gradient-to-r from-[#FF9900] to-[#FF6600]">
              <div className="flex items-center gap-2 mb-6">
                <span className="text-xl font-extrabold tracking-widest uppercase">
                  AMARANOC<span className="text-xs align-top">.am</span>
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 max-w-md w-full mb-7">
                {giftAmounts.map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => setSelectedGift(amount)}
                    className={`py-2 px-3 rounded-full text-xs md:text-sm font-semibold border transition ${
                      selectedGift === amount
                        ? 'bg-white text-[#FF6600] border-white shadow'
                        : 'bg-transparent text-white border-white/80 hover:bg-white/15'
                    }`}
                  >
                    {amount}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="px-10 py-2.5 rounded-full bg-white text-[#FF6600] font-bold text-sm hover:bg-gray-100 transition shadow"
              >
                Պատվիրել
              </button>
            </div>
          </div>
        </section>

        <section className="max-w-[1440px] mx-auto px-6 py-10">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-[1px] bg-gray-200 flex-1 max-w-[320px]" />
            <h2 className="text-xl md:text-2xl font-bold tracking-wide uppercase text-[#101623]">
              ԹԵԺ ԱՌԱՋԱՐԿՆԵՐ
            </h2>
            <div className="h-[1px] bg-gray-200 flex-1 max-w-[320px]" />
          </div>

          <div className="flex items-center justify-between gap-4 border border-gray-200 rounded-2xl px-4 py-3 mb-8">
            <button
              type="button"
              className="p-1.5 rounded-full border border-gray-200 text-gray-500 hover:border-[#FF7A00] hover:text-[#FF7A00] transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-6 overflow-x-auto py-1 text-xs font-medium text-gray-600">
              <button
                type="button"
                className="flex flex-col items-center gap-1 text-[#FF7A00] font-semibold shrink-0"
              >
                <span className="w-7 h-7 rounded-full bg-[#FF7A00]/10 flex items-center justify-center">
                  <Home className="w-4 h-4" />
                </span>
                <span>Առանձնատներ</span>
              </button>
              <button
                type="button"
                className="flex flex-col items-center gap-1 hover:text-[#FF7A00] transition shrink-0"
              >
                <span className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
                  <Triangle className="w-4 h-4" />
                </span>
                <span>Frame houses</span>
              </button>
              <button
                type="button"
                className="flex flex-col items-center gap-1 hover:text-[#FF7A00] transition shrink-0"
              >
                <span className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
                  <Warehouse className="w-4 h-4" />
                </span>
                <span>Տնակներ</span>
              </button>
              <button
                type="button"
                className="flex flex-col items-center gap-1 hover:text-[#FF7A00] transition shrink-0"
              >
                <span className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
                  <Waves className="w-4 h-4" />
                </span>
                <span>Փակ լողավազան</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className="p-1.5 rounded-full border border-gray-200 text-gray-500 hover:border-[#FF7A00] hover:text-[#FF7A00] transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                className="hidden sm:flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FF7A00] text-white text-xs font-semibold hover:bg-[#e56d00] transition"
              >
                <span>Քարտեզ</span>
                <MapPin className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hotOffers.map((offer) => (
              <div
                key={offer.id}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition group"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={offer.image}
                    alt={offer.location}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="text-white/35 text-xl font-extrabold tracking-[0.25em] uppercase select-none">
                      AMARANOC
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-white" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-center justify-between text-xs text-gray-600 mb-2.5">
                    <div className="flex items-center gap-1.5 font-medium text-[#101623]">
                      <MapPin className="w-3.5 h-3.5 text-[#FF7A00]" />
                      <span>{offer.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-[#FF7A00]" />
                      <span>{offer.guests}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-[#FF7A00]" />
                      <span className="text-sm font-extrabold text-[#101623]">{offer.price}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-[#FF7A00] text-white text-[11px] font-bold">
                      {offer.discount}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-10">
            <button
              type="button"
              className="px-8 py-2.5 rounded-full bg-[#FF7A00] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#e56d00] transition shadow-sm"
            >
              Տեսնել ավելին
            </button>
          </div>
        </section>

        <section
          className="relative py-16 px-6 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1600&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-black/55" />

          <div className="relative max-w-[1200px] mx-auto rounded-2xl border border-white/25 bg-white/10 backdrop-blur-md p-8 md:p-12 text-white">
            <div className="flex items-center justify-center gap-4 mb-3">
              <div className="h-[1px] bg-white/30 flex-1 max-w-[260px]" />
              <h2 className="text-xl md:text-2xl font-bold uppercase tracking-wide text-center">
                ՏԵՂԱԴՐԵԼ ՀԱՅՏԱՐԱՐՈՒԹՅՈՒՆ
              </h2>
              <div className="h-[1px] bg-white/30 flex-1 max-w-[260px]" />
            </div>

            <p className="text-center text-xs md:text-sm text-gray-200 mb-8">
              Մուտքագրեք Ձեր տվյալները նշված դաշտերում և մենք կկապնվենք Ձեզ հետ
            </p>

            <form
              onSubmit={handleFormSubmit}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
            >
              <input
                type="text"
                required
                placeholder="Անուն Ազգանուն"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="md:col-span-4 px-4 py-3 rounded-lg bg-white/10 border border-white/30 text-sm text-white placeholder-gray-300 focus:outline-none focus:border-[#FF7A00]"
              />
              <input
                type="tel"
                required
                placeholder="Հեռախոսահամար"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="md:col-span-4 px-4 py-3 rounded-lg bg-white/10 border border-white/30 text-sm text-white placeholder-gray-300 focus:outline-none focus:border-[#FF7A00]"
              />
              <input
                type="email"
                required
                placeholder="Էլ․ հասցե"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="md:col-span-3 px-4 py-3 rounded-lg bg-white/10 border border-white/30 text-sm text-white placeholder-gray-300 focus:outline-none focus:border-[#FF7A00]"
              />
              <button
                type="submit"
                className="md:col-span-1 py-3 px-4 rounded-lg bg-[#FF7A00] hover:bg-[#e56d00] text-white text-sm font-bold transition cursor-pointer"
              >
                Ուղարկել
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-[#0F141E] text-white pt-12 relative overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 text-center relative z-10 pb-20">
          <h3 className="text-lg font-bold uppercase tracking-widest mb-6">ԿՈՆՏԱԿՏՆԵՐ</h3>

          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 text-xs md:text-sm text-gray-300 mb-6">
            <a href="tel:041611611" className="flex items-center gap-2 hover:text-[#FF7A00] transition">
              <Phone className="w-4 h-4 text-[#FF7A00]" />
              <span>041-611-611</span>
            </a>
            <a
              href="mailto:address.am@gmail.com"
              className="flex items-center gap-2 hover:text-[#FF7A00] transition"
            >
              <Mail className="w-4 h-4 text-[#FF7A00]" />
              <span>address.am@gmail.com</span>
            </a>
            <a href="#" className="flex items-center gap-2 hover:text-[#FF7A00] transition">
              <Instagram className="w-4 h-4 text-[#FF7A00]" />
              <span>amaranoc.am</span>
            </a>
            <a href="#" className="flex items-center gap-2 hover:text-[#FF7A00] transition">
              <Facebook className="w-4 h-4 text-[#FF7A00]" />
              <span>amaranoc.am</span>
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#FF7A00]" />
              <span>Թումանյան 5</span>
            </span>
          </div>

          <div className="mb-4">
            <a href="#" className="text-xs text-gray-400 underline hover:text-white transition">
              Գաղտնիության քաղաքականություն
            </a>
          </div>

          <p className="text-[11px] text-gray-500">
            Ամարանոց ՍՊԸ • amaranoc.am • Բոլոր իրավունքները պաշտպանված են
          </p>
        </div>

        <svg
          viewBox="0 0 1440 120"
          className="w-full h-16 md:h-24 text-white/15 fill-current block"
          preserveAspectRatio="none"
        >
          <path d="M0,120 L0,85 L90,45 L180,95 L290,30 L410,90 L530,35 L650,95 L780,25 L910,85 L1040,40 L1170,95 L1300,35 L1440,85 L1440,120 Z" />
        </svg>
      </footer>
    </div>
  );
}