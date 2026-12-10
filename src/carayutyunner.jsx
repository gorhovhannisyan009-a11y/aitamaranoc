
import React, { useState } from "react";

function App() {
  const categories = [
    "Բոլորը",
    "Հարսանյաց սրահներ",
    "Ռեստորաններ",
    "Սրճարաններ",
    "Հյուրանոցներ",
    "Քոթեջներ",
    "Այլ ծառայություններ",
  ];

  const services = [
    {
      title: "Հարսանյաց սրահ",
      location: "Երևան",
      category: "Հարսանյաց սրահներ",
      price: "Սկսած 15,000 ֏",
      image:
        "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800",
    },
    {
      title: "Ռեստորան",
      location: "Երևան",
      category: "Ռեստորաններ",
      price: "Սկսած 10,000 ֏",
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
    },
    {
      title: "Հյուրանոց",
      location: "Ծաղկաձոր",
      category: "Հյուրանոցներ",
      price: "Սկսած 20,000 ֏",
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
    },
    {
      title: "Քոթեջ",
      location: "Դիլիջան",
      category: "Քոթեջներ",
      price: "Սկսած 30,000 ֏",
      image:
        "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800",
    },
    {
      title: "Գեղեցիկ սրահ",
      location: "Աբովյան",
      category: "Հարսանյաց սրահներ",
      price: "Սկսած 12,000 ֏",
      image:
        "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800",
    },
    {
      title: "Հանգստյան տուն",
      location: "Սևան",
      category: "Քոթեջներ",
      price: "Սկսած 25,000 ֏",
      image:
        "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800",
    },
  ];

  const [activeCategory, setActiveCategory] = useState("Բոլորը");
  const [search, setSearch] = useState("");

  const filteredServices = services.filter((service) => {
    const matchesCategory =
      activeCategory === "Բոլորը" ||
      service.category === activeCategory;

    const matchesSearch =
      service.title.toLowerCase().includes(search.toLowerCase()) ||
      service.location.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: Arial, sans-serif;
        }

        body {
          background: #f7f7f7;
          color: #222;
        }

        header {
          width: 100%;
          background: white;
          padding: 20px 7%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 2px 10px rgba(0,0,0,0.06);
        }

        .logo {
          font-size: 27px;
          font-weight: bold;
          color: #e65b43;
          text-decoration: none;
        }

        nav {
          display: flex;
          gap: 30px;
          align-items: center;
        }

        nav a {
          text-decoration: none;
          color: #333;
          font-size: 15px;
        }

        nav a:hover {
          color: #e65b43;
        }

        .add-btn {
          background: #e65b43;
          color: white;
          border: none;
          padding: 13px 22px;
          border-radius: 7px;
          cursor: pointer;
          font-size: 14px;
        }

        .hero {
          background:
            linear-gradient(rgba(0,0,0,.48), rgba(0,0,0,.48)),
            url("https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1600");
          background-size: cover;
          background-position: center;
          min-height: 350px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: white;
          padding: 40px 20px;
        }

        .hero h1 {
          font-size: 42px;
          margin-bottom: 18px;
        }

        .hero p {
          font-size: 18px;
          margin-bottom: 28px;
        }

        .search {
          background: white;
          display: flex;
          max-width: 650px;
          width: 100%;
          margin: auto;
          padding: 7px;
          border-radius: 8px;
        }

        .search input {
          flex: 1;
          border: none;
          outline: none;
          padding: 13px;
          font-size: 15px;
          min-width: 0;
        }

        .search button {
          background: #e65b43;
          color: white;
          border: none;
          padding: 13px 25px;
          border-radius: 6px;
          cursor: pointer;
        }

        .container {
          width: 86%;
          margin: 55px auto;
        }

        .section-title {
          font-size: 27px;
          margin-bottom: 25px;
        }

        .categories {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 45px;
        }

        .category {
          background: white;
          border: 1px solid #e5e5e5;
          padding: 13px 20px;
          border-radius: 25px;
          cursor: pointer;
          font-size: 14px;
          transition: .3s;
        }

        .category:hover,
        .category.active {
          background: #e65b43;
          color: white;
          border-color: #e65b43;
        }

        .services {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
        }

        .service-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 3px 15px rgba(0,0,0,.06);
          transition: .3s;
        }

        .service-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(0,0,0,.12);
        }

        .service-card img {
          width: 100%;
          height: 220px;
          object-fit: cover;
          display: block;
        }

        .card-content {
          padding: 20px;
        }

        .card-content h3 {
          font-size: 19px;
          margin-bottom: 12px;
        }

        .location {
          color: #888;
          margin-bottom: 15px;
          font-size: 14px;
        }

        .price {
          color: #e65b43;
          font-weight: bold;
          font-size: 17px;
          margin-bottom: 18px;
        }

        .details-btn {
          width: 100%;
          background: #e65b43;
          color: white;
          border: none;
          padding: 13px;
          border-radius: 6px;
          cursor: pointer;
        }

        .details-btn:hover,
        .add-btn:hover {
          background: #c94732;
        }

        .empty {
          grid-column: 1 / -1;
          text-align: center;
          padding: 50px;
          color: #777;
        }

        .advertisement {
          background: #fff0ec;
          padding: 55px 20px;
          text-align: center;
          margin-top: 65px;
          border-radius: 12px;
        }

        .advertisement h2 {
          font-size: 27px;
          margin-bottom: 15px;
        }

        .advertisement p {
          color: #666;
          margin-bottom: 25px;
        }

        footer {
          background: #252525;
          color: white;
          padding: 45px 7%;
          margin-top: 70px;
        }

        .footer-content {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 30px;
        }

        footer h3 {
          color: #e65b43;
          margin-bottom: 15px;
        }

        footer p {
          color: #ccc;
          margin-bottom: 10px;
          font-size: 14px;
        }

        @media (max-width: 900px) {
          .services {
            grid-template-columns: repeat(2, 1fr);
          }

          nav {
            gap: 12px;
          }
        }

        @media (max-width: 600px) {
          header {
            flex-direction: column;
            gap: 20px;
          }

          nav {
            flex-wrap: wrap;
            justify-content: center;
          }

          .hero h1 {
            font-size: 29px;
          }

          .services {
            grid-template-columns: 1fr;
          }

          .container {
            width: 92%;
          }

          .search {
            flex-direction: column;
            gap: 5px;
          }
        }
      `}</style>

      <header>
        <a href="#" className="logo">
          Amaranoc.am
        </a>

        <nav>
          <a href="#">Գլխավոր</a>
          <a href="#">Ծառայություններ</a>
          <a href="#">Մեր մասին</a>
          <a href="#">Կապ</a>
        </nav>

        <button className="add-btn">
          Ավելացնել հայտարարություն
        </button>
      </header>

      <section className="hero">
        <div>
          <h1>Գտիր լավագույն ծառայությունները</h1>
          <p>Ամեն ինչ քո հանգստի և միջոցառումների համար</p>

          <div className="search">
            <input
              type="text"
              placeholder="Ի՞նչ եք փնտրում..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button>Որոնել</button>
          </div>
        </div>
      </section>

      <main className="container">
        <h2 className="section-title">
          Ծառայությունների կատեգորիաներ
        </h2>

        <div className="categories">
          {categories.map((category) => (
            <button
              className={
                activeCategory === category
                  ? "category active"
                  : "category"
              }
              key={category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <h2 className="section-title">
          Հանրաճանաչ ծառայություններ
        </h2>

        <div className="services">
          {filteredServices.length > 0 ? (
            filteredServices.map((service, index) => (
              <div className="service-card" key={index}>
                <img
                  src={service.image}
                  alt={service.title}
                />

                <div className="card-content">
                  <h3>{service.title}</h3>

                  <p className="location">
                    📍 {service.location}
                  </p>

                  <p className="price">
                    {service.price}
                  </p>

                  <button
                    className="details-btn"
                    onClick={() =>
                      alert(
                        service.title + " - " + service.price
                      )
                    }
                  >
                    Տեսնել ավելին
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="empty">
              Այս կատեգորիայում ծառայություններ չեն գտնվել։
            </div>
          )}
        </div>

        <section className="advertisement">
          <h2>Ունե՞ք ծառայություն</h2>
          <p>
            Տեղադրեք ձեր հայտարարությունը և գտեք նոր հաճախորդներ։
          </p>
          <button className="add-btn">
            Տեղադրել հայտարարություն
          </button>
        </section>
      </main>

      <footer>
        <div className="footer-content">
          <div>
            <h3>Amaranoc.am</h3>
            <p>
              Գտիր լավագույն հանգստի վայրերն ու ծառայությունները։
            </p>
          </div>

          <div>
            <h3>Հղումներ</h3>
            <p>Գլխավոր</p>
            <p>Ծառայություններ</p>
            <p>Մեր մասին</p>
          </div>

          <div>
            <h3>Կապ մեզ հետ</h3>
            <p>Հայաստան, Երևան</p>
            <p>Հեռախոս՝ +374 XX XXX XXX</p>
            <p>Email: info@amaranoc.am</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
