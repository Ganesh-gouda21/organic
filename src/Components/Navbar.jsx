import React, { useEffect, useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);

    const checkScreen = () => setIsMobile(window.innerWidth <= 768);
    checkScreen();
    window.addEventListener("resize", checkScreen);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", checkScreen);
    };
  }, []);

  const closeMobileNav = () => {
    // CLOSE MOBILE NAV AFTER CLICK
    const navCollapse = document.getElementById("mainNav");
    if (isMobile && navCollapse?.classList.contains("show")) {
      navCollapse.classList.remove("show");
    }
  };

  const dropdownItems = {
    shop: ["All Products", "New Arrivals", "Best Sellers"],
    portfolio: ["Gallery", "Projects"],
    blog: ["Articles", "News"],
    coffee: ["Arabica", "Robusta", "Blends"],
    organic: ["Fruits", "Vegetables", "Grains"]
  };

  return (
    <header className={`main-header ${scrolled ? "scrolled" : ""}`}>
      
      {/* TOP STRIP */}
      <div className={`top-strip ${scrolled ? "hide" : ""}`}>
        <div className="container d-flex justify-content-end gap-4">
          <span>+91 957 85647</span>
          <span className="fw-bold">DAT Support</span>
        </div>
      </div>

      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg">
        <div className="container">
          {/* LOGO */}
          <a className="navbar-brand d-flex align-items-center gap-2" href="/" onClick={closeMobileNav}>
            <img src="/src/assets/logo1.png" alt="Drganico" className="logo-img" />
            <span className="fw-bold fs-4 text-white">Shambala Amma Coffe Works</span>
          </a>

          {/* MOBILE TOGGLER */}
          <button
            className="navbar-toggler custom-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNav"
          >
            <i className="bi bi-list text-white fs-1"></i>
          </button>

          {/* MENU */}
          <div className="collapse navbar-collapse" id="mainNav">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-3">
              <li className="nav-item">
                <a className="nav-link" href="/" onClick={closeMobileNav}>Home</a>
              </li>
           
              
              {/* SHOP DROPDOWN */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  onClick={closeMobileNav}
                >
                  Shop
                </a>
                <ul className="dropdown-menu p-2">
                  {dropdownItems.shop.map((item, i) => (
                    <li key={i}>
                      <a className="dropdown-item" href={`/shop/${item.toLowerCase().replace(/\s+/g, '-')}`} onClick={closeMobileNav}>
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>

              {/* COFFEE PRODUCTS DROPDOWN */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  onClick={closeMobileNav}
                >
                  Coffee Products
                </a>
                <ul className="dropdown-menu p-2">
                  {dropdownItems.coffee.map((item, i) => (
                    <li key={i}>
                      <a className="dropdown-item" href={`/coffee/${item.toLowerCase()}`} onClick={closeMobileNav}>
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>

              {/* ORGANIC PRODUCTS DROPDOWN */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  onClick={closeMobileNav}
                >
                  Organic Products
                </a>
                <ul className="dropdown-menu p-2">
                  {dropdownItems.organic.map((item, i) => (
                    <li key={i}>
                      <a className="dropdown-item" href={`/organic/${item.toLowerCase()}`} onClick={closeMobileNav}>
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>

            
           
              {/* BLOG DROPDOWN */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  onClick={closeMobileNav}
                >
                  Blog
                </a>
                <ul className="dropdown-menu p-2">
                  {dropdownItems.blog.map((item, i) => (
                    <li key={i}>
                      <a className="dropdown-item" href={`/blog/${item.toLowerCase()}`} onClick={closeMobileNav}>
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>

           
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
