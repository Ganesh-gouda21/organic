import React from "react";
import { useNavigate } from "react-router-dom";
import "./ProductsHero.css";

const ProductsHero = () => {
  const navigate = useNavigate();

  return (
    <section className="products-hero">
      <div className="container-fluid p-0">
        <div className="row g-2 g-lg-0">

          {/* LEFT: Coffee Section */}
          <div
            className="col-6 coffee-section"
            onClick={() => navigate("/coffee-products")}
          >
            <div className="content-overlay">
              <div className="content-inner">
              
                <h2 className="section-title">Premium Roasted Coffee</h2>
                <div className="section-links">
                  <button
                    className="btn-explore"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate("/coffee-products");
                    }}
                  >
                    Explore Coffee
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Organic Section */}
          <div
            className="col-6 organic-section"
            onClick={() => navigate("/organic-products")}
          >
            <div className="content-overlay">
              <div className="content-inner">
           
                <h2 className="section-title">Fresh Organic Groceries</h2>
                <div className="section-links">
                  <button
                    className="btn-explore"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate("/organic-products");
                    }}
                  >
                    Shop Organic
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProductsHero;
