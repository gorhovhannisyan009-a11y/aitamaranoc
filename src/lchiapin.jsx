import React, { useState } from "react";

const listings = [
  ["compressed_1763196873802--0.32875657677659165image.webp", "Ծաղկաձոր", "18", "90,000 ֏"],
  ["compressed_1786016384446--0.5674212438235726image.webp", "Բջնի", "4", "45,000 ֏"],
  ["compressed_1793105198675--0.33790515440360736image.webp", "Բյուրական", "3", "35,000 ֏"],
  ["compressed_1759149473223--0.33907271602966693image.webp", "Բջնի", "6", "45,000 ֏"],
  ["compressed_1789817948624--0.7150644920876388image.webp", "Աշտարակ", "40", "85,000 ֏"],
  ["compressed_1772096919031--0.050258973710116006image.webp", "Արզնի", "30", "95,000 ֏"],
  ["compressed_1793106463338--0.8260012018279115image.webp", "Բյուրական", "3", "35,000 ֏"],
  ["compressed_1792135295311--0.5062816674800377image.webp", "Օհանավան", "40", "60,000 ֏"],
  ["compressed_1793532484151--0.36006300157044246image.webp", "Դսեղ", "6", "30,000 ֏"],
  ["compressed_1793532020725--0.4900618557615841image.webp", "Դսեղ", "4", "20,000 ֏"],
  ["compressed_1793529227856--0.8977924390535643image.webp", "Աղվերան", "3", "70,000 ֏"],
  ["compressed_1793528220673--0.9346604178669393image.webp", "Աղվերան", "4", "40,000 ֏"],
  ["compressed_1793272576522--0.1095151718100913image.webp", "Էջմիածին", "60", "70,000 ֏"],
  ["compressed_1793193308111--0.49680716852987605image.webp", "Դիլիջան", "20", "150,000 ֏"],
  ["compressed_1792759621549--0.2317448347550266image.webp", "Զովունի", "40", "50,000 ֏"],
  ["compressed_1792758336593--0.9181114251372287image.webp", "Դիլիջան", "18", "35,000 ֏"],
  ["compressed_1792752630996--0.6112065671059417image.webp", "Դիլիջան", "6", "40,000 ֏"],
  ["compressed_1792592255894--0.541534662904487image.webp", "Ապարան", "2", "58,000 ֏"],
  ["compressed_1792580053383--0.08425090373865451image.webp", "Աբովյան", "30", "90,000 ֏"],
  ["compressed_1792238109458--0.2715003312410573image.webp", "Դիլիջան", "4", "35,000 ֏"],
  ["compressed_1791986617255--0.8467192870777291image.webp", "Գառնի", "50", "60,000 ֏"],
  ["compressed_1791982423636--0.7897758035388378image.webp", "Արզական", "25", "25,000 ֏"],
  ["compressed_1791717330974--0.09814041058059297image.webp", "Էջմիածին", "70", "60,000 ֏"],
  ["compressed_1791195906371--0.9835045128969251image.webp", "Դիլիջան", "4", "35,000 ֏"],
  ["compressed_1791187728151--0.7372887855586852image.webp", "Ծաղկաձոր", "4", "45,000 ֏"],
  ["compressed_1790862215944--0.7695930654837577image.webp", "Դիլիջան", "20", "100,000 ֏"],
  ["compressed_1793456694681--0.9093871150359927image.webp", "Ակունք", "25", "45,000 ֏"],
  ["compressed_1790758990315--0.28623771090591754image.webp", "Աշտարակ", "60", "75,000 ֏"],
];

const categories = [
  "Առանձնատներ",
  "Frame houses",
  "Տնակներ",
  "Փակ լողավազան",
  "Շենքեր տեսարանով",
];

const regions = [
  ["Երևան", "120"],
  ["Կոտայք", "35"],
  ["Լոռի", "18"],
  ["Սյունիք", "12"],
  ["Նոր Գեղի", "2"],
  ["Նուրունուս", "2"],
  ["Սևան", "2"],
  ["Աշտարակ", "2"],
];

const advantages = [
  "Wi-Fi",
  "Ավտոկայանատեղի",
  "Լողավազան",
  "Խաղահրապարակ",
  "Սնունդ",
];

function FilterSection({ title, children }) {
  return (
    <section className="border-b border-gray-200 py-5 last:border-b-0">
      <h2 className="mb-3 text-base font-semibold text-[#17171f]">{title}</h2>
      {children}
    </section>
  );
}

function ListingCard({ item }) {
  const [image, place, people, price] = item;

  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-[0_5px_20px_rgba(0,0,0,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="h-[230px] overflow-hidden p-1.5">
        <img
          src={`https://api.amaranoc.am/compressed_images/${image}`}
          alt={`${place} ամառանոց`}
          className="h-full w-full rounded-xl object-cover"
        />
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[15px] text-[#30313a]">
            <span className="text-[#ff812c]">📍</span>
            <span>{place}</span>
          </div>

          <div className="flex items-center gap-2 text-[15px] text-[#30313a]">
            <span className="text-[#ff812c]">👥</span>
            <span>{people}</span>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2">
          <span className="text-lg text-[#ff812c]">🏷</span>
          <h3 className="text-2xl font-bold text-[#17171f]">{price}</h3>
        </div>
      </div>
    </article>
  );
}

export default function Lchiapin() {
  const [people, setPeople] = useState(1);
  const [overnightPeople, setOvernightPeople] = useState(0);
  const [search, setSearch] = useState("");
  const [currency, setCurrency] = useState("֏");
  const [overnight, setOvernight] = useState("Բոլորը");

  const filteredListings = listings.filter((item) =>
    item[1].toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white text-[#17171f]">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white shadow-sm">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-5 px-5 py-3 lg:px-10">
          <a href="/" className="shrink-0">
            <img
              src="https://amaranoc.am/images/logo.svg"
              alt="Amaranoc"
              className="h-14 w-auto"
            />
          </a>

          <nav className="flex flex-wrap items-center gap-5 text-sm font-medium md:gap-8 md:text-base">
            <a href="/" className="text-[#ff812c]">Գլխավոր</a>
            <a href="/sales/index.html" className="hover:text-[#ff812c]">Զեղչեր</a>
            <a href="/services/index.html" className="hover:text-[#ff812c]">Ծառայություններ</a>
            <a href="/about/index.html" className="hover:text-[#ff812c]">Մեր մասին</a>
          </nav>

          <div className="flex items-center gap-3">
            <button className="rounded-full border border-gray-200 px-3 py-2 text-sm hover:bg-gray-50">
              🌐 Հայ
            </button>
            <button className="rounded-full border border-gray-200 px-3 py-2 hover:bg-gray-50">
              👤
            </button>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Որոնում"
              className="w-36 rounded-full border border-gray-300 px-4 py-2 text-sm outline-none focus:border-[#ff812c] sm:w-48"
            />
          </div>
        </div>
      </header>

      {/* TOP ACTIONS */}
      <div className="mx-auto flex max-w-[1440px] justify-end gap-3 px-5 pt-6 lg:px-10">
        <button className="rounded-full border border-gray-300 px-6 py-2 text-sm transition hover:bg-gray-100">
          Քարտեզ
        </button>
        <button aria-label="Օրացույց" className="rounded-full border border-gray-300 px-3 py-2 text-lg transition hover:bg-gray-100">
          📅
        </button>
      </div>

      {/* MAIN CONTENT */}
      <main className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-5 py-6 lg:grid-cols-[290px_minmax(0,1fr)] lg:px-10">
        {/* FILTERS */}
        <aside className="h-fit rounded-2xl border border-gray-200 bg-white px-5">
          <FilterSection title="Տարածաշրջան">
            <div className="flex max-h-48 flex-col gap-3 overflow-y-auto">
              {regions.map(([name, count]) => (
                <label key={name} className="flex cursor-pointer items-center gap-3 text-sm text-gray-600">
                  <input type="checkbox" className="h-4 w-4 accent-[#17171f]" />
                  <span>{name} <span className="text-gray-400">{count}</span></span>
                </label>
              ))}
            </div>
          </FilterSection>

          <FilterSection title="Արժեք">
            <div className="mb-4 flex justify-end gap-2">
              {["֏", "$", "€", "₽"].map((item) => (
                <button
                  key={item}
                  onClick={() => setCurrency(item)}
                  className={`h-9 w-9 rounded-full border text-sm ${
                    currency === item
                      ? "border-[#17171f] bg-[#17171f] text-white"
                      : "border-gray-200 bg-white text-gray-500"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <input type="number" placeholder="Սկսած" className="min-w-0 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-[#7776e5]" />
              <span>-</span>
              <input type="number" placeholder="Մինչև" className="min-w-0 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-[#7776e5]" />
            </div>
          </FilterSection>

          <FilterSection title="Մարդկանց թույլատրելի քանակ">
            <div className="flex items-center gap-3">
              <button onClick={() => setPeople((value) => Math.max(1, value - 1))} className="h-9 w-9 rounded-full bg-gray-100 text-xl">−</button>
              <span className="w-10 text-center">{people}</span>
              <button onClick={() => setPeople((value) => value + 1)} className="h-9 w-9 rounded-full bg-gray-100 text-xl">+</button>
            </div>
          </FilterSection>

          <FilterSection title="Գիշերակացի առկայություն">
            <div className="flex flex-wrap gap-2">
              {["Բոլորը", "Այո", "Ոչ"].map((item) => (
                <button
                  key={item}
                  onClick={() => setOvernight(item)}
                  className={`rounded-full border px-4 py-2 text-xs ${
                    overnight === item
                      ? "border-[#17171f] bg-[#17171f] text-white"
                      : "border-gray-200 bg-white text-gray-600"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </FilterSection>

          <FilterSection title="Մարդկանց թույլատրելի քանակը գիշերակացով">
            <div className="flex items-center gap-3">
              <button onClick={() => setOvernightPeople((value) => Math.max(0, value - 1))} className="h-9 w-9 rounded-full bg-gray-100 text-xl">−</button>
              <span className="w-10 text-center">{overnightPeople}</span>
              <button onClick={() => setOvernightPeople((value) => value + 1)} className="h-9 w-9 rounded-full bg-gray-100 text-xl">+</button>
            </div>
          </FilterSection>

          <FilterSection title="Լրացուցիչ">
            <div className="flex flex-wrap gap-2">
              {["Բաց", "Փակ", "Փակ տարածք", "Տաղավարներ", "Առանց լողավազանի"].map((item) => (
                <button key={item} className="rounded-full border border-gray-200 px-3 py-2 text-xs text-gray-600 hover:border-[#ff812c]">
                  {item}
                </button>
              ))}
            </div>
          </FilterSection>

          <FilterSection title="Առավելություններ">
            <div className="flex flex-col gap-3">
              {advantages.map((item) => (
                <label key={item} className="flex cursor-pointer items-center gap-3 text-sm text-gray-600">
                  <input type="checkbox" className="h-4 w-4 accent-[#17171f]" />
                  {item}
                </label>
              ))}
            </div>
          </FilterSection>
        </aside>

        {/* LISTINGS */}
        <section className="min-w-0">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-5">
              {categories.map((category) => (
                <button key={category} className="flex flex-col items-center gap-2 text-center text-sm text-[#101623] transition hover:text-[#ff812c]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 text-xl">⌂</span>
                  {category}
                </button>
              ))}
            </div>
            <button className="h-11 w-11 shrink-0 rounded-full border border-gray-300 text-2xl hover:bg-gray-100">→</button>
          </div>

          <h2 className="mb-5 text-2xl font-semibold">Լավագույն առաջարկներ</h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredListings.map((item, index) => (
              <ListingCard key={`${item[0]}-${index}`} item={item} />
            ))}
          </div>

          {filteredListings.length === 0 && (
            <p className="rounded-xl bg-gray-50 p-8 text-center text-gray-500">
              Արդյունքներ չեն գտնվել։
            </p>
          )}
        </section>
      </main>

      {/* ADD LISTING */}
      <section className="relative mt-16 flex min-h-[430px] items-center justify-center bg-cover bg-center px-5 py-16" style={{ backgroundImage: "url('https://images.wallpaperscraft.com/image/single/trees_green_fog_118416_2560x1440.jpg')" }}>
        <div className="w-full max-w-5xl rounded-2xl border border-white/30 bg-[#28312f]/90 p-6 text-center shadow-xl backdrop-blur-md md:p-12">
          <div className="flex items-center gap-5">
            <span className="h-px flex-1 bg-white" />
            <h2 className="text-xl font-bold text-white md:text-3xl">ՏԵՂԱԴՐԵԼ ՀԱՅՏԱՐԱՐՈՒԹՅՈՒՆ</h2>
            <span className="h-px flex-1 bg-white" />
          </div>
          <p className="my-7 text-sm font-semibold text-white md:text-base">
            Մուտքագրեք Ձեր տվյալները նշված դաշտերում և մենք կկապնվենք Ձեզ հետ
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
            <input required placeholder="Անուն Ազգանուն" className="h-14 min-w-0 rounded-lg border border-white/50 bg-transparent px-4 text-white outline-none placeholder:text-gray-300 focus:border-[#ff9635]" />
            <input required type="tel" placeholder="Հեռախոսահամար" className="h-14 min-w-0 rounded-lg border border-white/50 bg-transparent px-4 text-white outline-none placeholder:text-gray-300 focus:border-[#ff9635]" />
            <input required type="email" placeholder="Էլ. հասցե" className="h-14 min-w-0 rounded-lg border border-white/50 bg-transparent px-4 text-white outline-none placeholder:text-gray-300 focus:border-[#ff9635]" />
            <button type="submit" className="h-14 rounded-full bg-[#ff9635] px-6 font-bold text-white transition hover:bg-[#e98120]">Ուղարկել</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#101522] bg-[url('https://amaranoc.am/_next/image?url=%2Fimages%2Ffooter%2Ffooter-background.png&w=1920&q=75')] bg-bottom bg-no-repeat px-5 py-14 text-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-3xl font-bold">ԿՈՆՏԱԿՏՆԵՐ</h2>
          <div className="grid grid-cols-1 gap-7 text-center text-sm font-semibold sm:grid-cols-2 lg:grid-cols-5">
            <a href="tel:041611611">☎ 041-611-611</a>
            <a href="mailto:amaranoc.info@gmail.com">✉ AMARANOC.INFO@GMAIL.COM</a>
            <a href="https://instagram.com">◎ AMARANOC.AM</a>
            <a href="https://facebook.com">f AMARANOC.AM</a>
            <span>⌖ ԹՈՒՄԱՆՅԱՆ 5</span>
          </div>
          <a href="#" className="mt-12 block text-center text-sm underline">Գաղտնիության քաղաքականություն</a>
          <div className="mt-10 flex flex-wrap justify-center gap-3 text-sm text-gray-300">
            <span>Ամառանոց ՍՊԸ</span><span>|</span><span>Amaranoc LLC</span><span>|</span><span>Амараноц ООО</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
