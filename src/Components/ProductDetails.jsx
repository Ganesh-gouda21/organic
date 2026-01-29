import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import productsData from "./productsData";
import coffeeProductsData from "./coffeeProductsData"; // add this
import "./ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Merge both organic + coffee products
  const allProducts = [...productsData, ...coffeeProductsData];

  const product = allProducts.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="container text-center mt-5">
        <h4>Product not found</h4>
        <button className="back-btn" onClick={() => navigate("/")}>
          Go Home
        </button>
      </div>
    );
  }

  const [mainImage, setMainImage] = useState(product.images[0]);

  return (
    <div className="product-details-container">

      {/* Back Button */}
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back to Products
      </button>

      <div className="product-details-grid">

        {/* Left Image Section */}
        <div className="image-section">
          <img src={mainImage} className="main-image" alt={product.name} />

          <div className="thumbnail-row">
            {product.images.map((img, index) => (
              <img
                key={index}
                src={img}
                className="thumbnail"
                onClick={() => setMainImage(img)}
                alt={`thumb-${index}`}
              />
            ))}
          </div>
        </div>

        {/* Right Details Section */}
        <div className="details-section">
          <h2>{product.name}</h2>

          <ul className="bullet-points">
            {product.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>

          <div className="price-box">
            <span className="price">₹{product.price} / 1 Kg</span>
            <span className="old-price">₹{product.oldPrice}</span>
          </div>

          <div className="contact-box">
            📞 Order Now: <strong>9876543210</strong>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetails;
