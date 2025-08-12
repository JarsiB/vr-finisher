
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

// Product Data & Categories (same as your current setup)
const productList = [
  {
    id: 1,
    title: "Steam Iron Box A",
    category: "Steam iron boxes",
    image: "https://vrfinishers.com/images/1.jpg",
  },
  {
    id: 2,
    title: "Steam Iron Box A",
    category: "Steam iron boxes",
    image: "https://vrfinishers.com/images/vrfspares/1.jpg",
  },
  {
    id: 3,
    title: "Steam Iron Box A",
    category: "Steam iron boxes",
    image: "https://vrfinishers.com/images/vrfspares/3.jpg",
  },
  {
    id: 4,
    title: "Steam Iron Box A",
    category: "Steam iron boxes",
    image: "https://vrfinishers.com/images/vrfspares/65.jpg",
  },
  {
    id: 5,
    title: "Steam Iron Box A",
    category: "Steam iron boxes",
    image: "https://vrfinishers.com/images/vrfspares/72.jpg",
  },
  {
    id: 6,
    title: "Steam Iron Box A",
    category: "Steam iron boxes",
    image: "https://vrfinishers.com/images/vrfspares/74.jpg",
  },
  {
    id: 7,
    title: "Vacuum Iron Table B",
    category: "Vaccum iron table",
    image: "https://vrfinishers.com/images/vrfspares/4.jpg",
  },
  {
    id: 8,
    title: "Vacuum Iron Table B",
    category: "Vaccum iron table",
    image: "https://vrfinishers.com/images/vrfspares/7.jpg",
  },

  {
    id: 9,
    title: "Motor C",
    category: "Motors",
    image: "https://vrfinishers.com/images/3.jpg",
  },
  {
    id: 10,
    title: "Motor C",
    category: "Motors",
    image: "https://vrfinishers.com/images/vrfspares/33.jpg",
  },
  {
    id: 11,
    title: "Motor C",
    category: "Motors",
    image: "https://vrfinishers.com/images/vrfspares/62.jpg",
  },
  {
    id: 12,
    title: "Steam Boiler D",
    category: "Steam boiler",
    image: "https://vrfinishers.com/images/vrfspares/66.jpg",
  },
  {
    id: 13,
    title: "Accessory E",
    category: "Accessories",
    image: "https://vrfinishers.com/images/vrfspares/5.jpg",
  },
  {
    id: 14,
    title: "Accessory E",
    category: "Accessories",
    image: "https://vrfinishers.com/images/vrfspares/6.jpg",
  },
  {
    id: 15,
    title: "Accessory E",
    category: "Accessories",
    image: "https://vrfinishers.com/images/vrfspares/8.jpg",
  },
  {
    id: 16,
    title: "Accessory E",
    category: "Accessories",
    image: "https://vrfinishers.com/images/vrfspares/9.jpg",
  },
  {
    id: 17,
    title: "Accessory E",
    category: "Accessories",
    image: "https://vrfinishers.com/images/vrfspares/10.jpg",
  },
  {
    id: 18,
    title: "Accessory E",
    category: "Accessories",
    image: "https://vrfinishers.com/images/vrfspares/11.jpg",
  },
  {
    id: 19,
    title: "Accessory E",
    category: "Accessories",
    image: "https://vrfinishers.com/images/vrfspares/12.jpg",
  },
  {
    id: 20,
    title: "Accessory E",
    category: "Accessories",
    image: "https://vrfinishers.com/images/vrfspares/13.jpg",
  },
  {
    id: 21,
    title: "Accessory E",
    category: "Accessories",
    image: "https://vrfinishers.com/images/vrfspares/14.jpg",
  },
  {
    id: 22,
    title: "Accessory E",
    category: "Accessories",
    image: "https://vrfinishers.com/images/vrfspares/15.jpg",
  },
  {
    id: 23,
    title: "Accessory E",
    category: "Accessories",
    image: "https://vrfinishers.com/images/vrfspares/16.jpg",
  },
  {
    id: 24,
    title: "Accessory E",
    category: "Accessories",
    image: "https://vrfinishers.com/images/vrfspares/17.jpg",
  },
  {
    id: 25,
    title: "Accessory E",
    category: "Accessories",
    image: "https://vrfinishers.com/images/vrfspares/18.jpg",
  },
  {
    id: 26,
    title: "Accessory E",
    category: "Accessories",
    image: "https://vrfinishers.com/images/vrfspares/19.jpg",
  },
  {
    id: 27,
    title: "Accessory E",
    category: "Accessories",
    image: "https://vrfinishers.com/images/vrfspares/20.jpg",
  },
  {
    id: 28,
    title: "Accessory E",
    category: "Accessories",
    image: "https://vrfinishers.com/images/vrfspares/21.jpg",
  },
  {
    id: 29,
    title: "Industrial Iron F",
    category: "Industrial iron",
    image: "https://vrfinishers.com/images/vrfspares/79.jpg",
  },
  {
    id: 30,
    title: "Industrial Iron F",
    category: "Industrial iron",
    image: "https://vrfinishers.com/images/vrfspares/81.jpg",
  },
];

const categories = [
  "All",
  "Steam iron boxes",
  "Vaccum iron table",
  "Motors",
  "Steam boiler",
  "Accessories",
  "Industrial iron",
];

export default function Productpage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts =
    selectedCategory === "All"
      ? productList
      : productList.filter((product) => product.category === selectedCategory);

  return (
    <div
      className="container-fluid py-4"
      style={{ background: "#f8f9fa", minHeight: "100vh" }}
    >
      {/* Category Buttons */}
      <div
        className="mb-3 text-center sticky-top bg-white py-3"
        style={{ zIndex: 10 }}
      >
        {categories.map((cat, index) => (
          <button
            key={index}
            className={`btn mx-2 mb-2 ${
              selectedCategory === cat ? "btn-dark" : "btn-outline-dark"
            }`}
            onClick={() => {
              setSelectedCategory(cat);
              setSelectedProduct(null); // reset selection when changing category
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Two-column layout */}
      <div className="row">
        {/* Left Column - Product Grid */}
        <div
          className="col-lg-8"
          style={{ maxHeight: "calc(100vh - 180px)", overflowY: "auto" }}
        >
          <div className="row justify-content-center">
            {filteredProducts.map((product) => (
              <div
                className="col-12 col-sm-6 col-md-4 mb-4"
                key={product.id}
                onClick={() => setSelectedProduct(product)}
              >
                <div
                  className="card h-100 shadow-sm"
                  style={{ cursor: "pointer" }}
                >
                  <img
                    src={product.image}
                    className="card-img-top"
                    alt={product.title}
                    style={{ height: "200px", objectFit: "contain" }}
                  />
                  <div className="card-body text-center">
                    <h6 className="card-title">{product.title}</h6>
                    <p className="text-muted mb-0">{product.category}</p>
                  </div>
                </div>
              </div>
            ))}
            {filteredProducts.length === 0 && (
              <div className="text-center text-muted">No products found.</div>
            )}
          </div>
        </div>

        {/* Right Column - Product Detail */}
        <div
          className="col-lg-4 border-start d-none d-lg-block"
          style={{ height: "calc(100vh - 180px)", overflowY: "auto" }}
        >
          {selectedProduct ? (
            <div className="p-4">
              <img
                src={selectedProduct.image}
                className="img-fluid mb-3"
                alt={selectedProduct.title}
                style={{
                  maxHeight: "300px",
                  objectFit: "contain",
                  width: "100%",
                  border: "1px solid #ddd",
                  padding: "10px",
                  backgroundColor: "#fff",
                }}
              />

              <h5>{selectedProduct.title}</h5>
              <p className="text-muted">{selectedProduct.category}</p>
              <p>
                <strong>Description:</strong>
                <br />
                {selectedProduct.title} from VR Finishers. Premium quality for
                industrial use.
              </p>
              <button className="btn btn-success">Add to card</button>
            </div>
          ) : (
            <div className="p-4 text-muted text-center">
              Click a product to view details
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
