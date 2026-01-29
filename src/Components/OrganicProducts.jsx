import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import productsData from "./productsData";
import "./OrganicProducts.css";

const categories = ["All", "Millets", "Flours", "Malt", "Ground nuts", "Honey", "Pickelts"];

const OrganicProducts = () => {
  const [selected, setSelected] = useState("All");
  const navigate = useNavigate();

  const filteredProducts =
    selected === "All"
      ? productsData
      : productsData.filter(p => p.category === selected);

  return (
    <div className="container my-4">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">
        <h3 className="fw-bold text-success">Organic Products</h3>
        <div className="d-flex gap-2 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              className={`btn btn-sm fw-semibold px-3 py-1 rounded-pill ${
                selected === cat ? "btn-success" : "btn-outline-success"
              }`}
              onClick={() => setSelected(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="row g-3 g-lg-4">
        {filteredProducts.map(product => (
          <div key={product.id} className="col-xl-3 col-lg-4 col-md-4 col-sm-6 col-6">
            <div className="product-card h-100">

              <div className="card-image-wrapper position-relative">
                {/* Use first image from images array */}
                <img
                  src={product.images[0]}
                  className="card-image"
                  alt={product.name}
                />

                <button
                  className="eye-btn"
                  onClick={() => navigate(`/product/${product.id}`)}
                >
                  <i className="bi bi-eye"></i>
                </button>

                <div className="rating-badge">
                  <i className="bi bi-star-fill text-warning me-1"></i>
                  {product.rating}
                </div>
              </div>

              <div className="card-body p-3">
                <h6 className="product-name fw-bold mb-2">{product.name}</h6>

                <div className="price-section mb-2">
                  <span className="price fw-bold text-success fs-5">
                    ₹{product.price}
                  </span>
                  <span className="old-price text-muted text-decoration-line-through">
                    ₹{product.oldPrice}
                  </span>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrganicProducts;
