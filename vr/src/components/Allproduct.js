// import React, { useState } from "react";

// const productList = [
//   {
//     id: 1,
//     title: "Steam Iron Box A",
//     category: "Steam iron boxes",
//     image:
//       "https://www.crompton.co.in/cdn/shop/files/Untitled-1_c586e546-2e28-48c3-8781-7439ac613fa5.png?v=1694610941&width=350",
//   },
//   {
//     id: 2,
//     title: "Steam Iron Box A",
//     category: "Steam iron boxes",
//     image:
//       "https://www.crompton.co.in/cdn/shop/files/Untitled-1_0b2511ad-9177-470e-9734-ebab9ead9e71.png?v=1694611552&width=350",
//   },
//   {
//     id: 3,
//     title: "Steam Iron Box A",
//     category: "Steam iron boxes",
//     image:
//       "https://www.crompton.co.in/cdn/shop/files/Fabrismart1600WSteamIronHighRes7680x4997.png?v=1694416238&width=350",
//   },
//   {
//     id: 4,
//     title: "Steam Iron Box A",
//     category: "Steam iron boxes",
//     image:
//       "https://www.crompton.co.in/cdn/shop/files/Untitled-1_d08cd36c-0424-41df-a79c-51353fd6cfd7.png?v=1694611144&width=350",
//   },
//   {
//     id: 5,
//     title: "Steam Iron Box A",
//     category: "Steam iron boxes",
//     image:
//       "https://www.crompton.co.in/cdn/shop/files/iron.png?v=1712918240&width=350",
//   },
//   {
//     id: 6,
//     title: "Steam Iron Box A",
//     category: "Steam iron boxes",
//     image:
//       "https://www.crompton.co.in/cdn/shop/files/RHINO-IRON-PNG_1.png?v=1694416379&width=350",
//   },
//   {
//     id: 7,
//     title: "Vacuum Iron Table B",
//     category: "Vaccum iron table",
//     image:
//       "https://www.oshima.com.tw/archive/image/product1/images/OSHIMA-GarmentMachinery-OptionalPipe%2BIron-OPB159SI-1400x1400.png",
//   },
//   {
//     id: 8,
//     title: "Vacuum Iron Table B",
//     category: "Vaccum iron table",
//     image:
//       "https://www.oshima.com.tw/archive/image/product1/images/OSHIMA-GarmentMachinery-VacuumIroningTable-OPB780IAB-1400x1400.png",
//   },

//   {
//     id: 9,
//     title: "Motor C",
//     category: "Motors",
//     image:
//       "https://png.pngtree.com/png-clipart/20241001/original/pngtree-water-pump-industrial-electric-machine-png-image_16150019.png",
//   },
//   {
//     id: 10,
//     title: "Motor C",
//     category: "Motors",
//     image:
//       "https://w7.pngwing.com/pngs/438/838/png-transparent-centrifugal-pump-pump-jet-diaphragm-pump-pressure-vessel-water-angle-compressor-pressure-switch.png",
//   },
//   {
//     id: 11,
//     title: "Motor C",
//     category: "Motors",
//     image: "https://vrfinishers.com/images/vrfspares/62.jpg",
//   },
//   {
//     id: 12,
//     title: "Steam Boiler D",
//     category: "Steam boiler",
//     image:
//       "https://www.zuhow-boiler.com/upload_files/products/60/electric-steam-boiler.png",
//   },
//   {
//     id: 13,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/5.jpg",
//   },
//   {
//     id: 14,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/6.jpg",
//   },
//   {
//     id: 15,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/8.jpg",
//   },
//   {
//     id: 16,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/9.jpg",
//   },
//   {
//     id: 17,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/10.jpg",
//   },
//   {
//     id: 18,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/11.jpg",
//   },
//   {
//     id: 19,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/12.jpg",
//   },
//   {
//     id: 20,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/13.jpg",
//   },
//   {
//     id: 21,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/14.jpg",
//   },
//   {
//     id: 22,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/15.jpg",
//   },
//   {
//     id: 23,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/16.jpg",
//   },
//   {
//     id: 24,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/17.jpg",
//   },
//   {
//     id: 25,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/18.jpg",
//   },
//   {
//     id: 26,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/19.jpg",
//   },
//   {
//     id: 27,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/20.jpg",
//   },
//   {
//     id: 28,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/21.jpg",
//   },
//   {
//     id: 29,
//     title: "Industrial Iron F",
//     category: "Industrial iron",
//     image: "https://vrfinishers.com/images/vrfspares/79.jpg",
//   },
//   {
//     id: 30,
//     title: "Industrial Iron F",
//     category: "Industrial iron",
//     image: "https://vrfinishers.com/images/vrfspares/81.jpg",
//   },
// ];



// export default function Allproduct() {
//   const [selectedCategory, setSelectedCategory] = useState("All");

//   // Extract unique categories
//   const categories = [
//     "All",
//     ...new Set(productList.map((item) => item.category)),
//   ];

//   // Filter products by selected category
//   const filteredProducts =
//     selectedCategory === "All"
//       ? productList
//       : productList.filter((product) => product.category === selectedCategory);

//   return (
//     <div className="container py-4">
//       {/* Category Buttons */}
//       <div className="mb-4 d-flex justify-content-center flex-wrap gap-2">
//         {categories.map((category, index) => (
//           <button
//             key={index}
//             className={`btn ${
//               selectedCategory === category ? "btn-dark" : "btn-outline-dark"
//             }`}
//             onClick={() => setSelectedCategory(category)}
//           >
//             {category}
//           </button>
//         ))}
//       </div>

//       {/* Product Grid */}
//       <div className="row">
//         {filteredProducts.map((product) => (
//           <div key={product.id} className="col-md-3 mb-4">
//             <div className="card h-100 shadow-sm">
//               <img
//                 src={product.image}
//                 alt={product.title}
//                 className="card-img-top"
//                 style={{ height: "200px", objectFit: "contain" }}
//               />
//               <div className="card-body text-center">
//                 <h6 className="card-title">{product.title}</h6>
//                 <p className="text-muted small">{product.category}</p>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

import { useNavigate } from "react-router-dom";
import Footer from "./About";
import Navbar from "./Navbar";
import { FaStar } from "react-icons/fa";


const productList = [
  {
    id: 1,
    title: "Steam Iron Box A",
    category: "Steam iron boxes",
    price: 240.0,
    rating: 3,
    image:
      "https://www.crompton.co.in/cdn/shop/files/Untitled-1_c586e546-2e28-48c3-8781-7439ac613fa5.png?v=1694610941&width=350",
  },
  {
    id: 8,
    title: "Vacuum Iron Table B",
    category: "Vaccum iron table",
    price: 240.0,
    rating: 3,
    image:
      "https://www.oshima.com.tw/archive/image/product1/images/OSHIMA-GarmentMachinery-OptionalPipe%2BIron-OPB159SI-1400x1400.png",
  },
  {
    id: 3,
    title: "Steam boiler",
    category: "Steam boiler",
    price: 240.0,
    rating: 3,
    image:
      "https://www.zuhow-boiler.com/upload_files/products/60/electric-steam-boiler.png",
  },
  {
    id: 4,
    title: "Motor C",
    category: "Motors",
    price: 240.0,
    rating: 3,
    image:
      "https://png.pngtree.com/png-clipart/20241001/original/pngtree-water-pump-industrial-electric-machine-png-image_16150019.png",
  },
  {
    id: 30,
    title: "Industrial Iron F",
    category: "Industrial iron",
    price: 240.0,
    rating: 3,
    image:
      "https://tse4.mm.bing.net/th/id/OIP.A71fcQLg8SWBqviWUitRuQHaHa?pid=Api&P=0&h=180",
  },
  {
    id: 13,
    title: "Accessory E",
    category: "Accessories",
    price: 240.0,
    rating: 3,
    image: "https://vrfinishers.com/images/vrfspares/5.jpg",
  },
];

export default function Allproduct() {
  const navigate = useNavigate();

  const handleCategoryClick = (category) => {
    const encoded = encodeURIComponent(category);
    navigate(`/category/${encoded}`);
  };

    return (
      <div className="container-fluid">
        <Navbar/>
         <div className="container-fluid mt-5 p-4" style={{ backgroundColor: "#f0f8ff" }}>
              <div className="container py-5">
                <h2
                  className="fw-bold mb-5 text-center"
                  style={{ color: "#002838", fontSize: "2.5rem" }}
                >
                  Browse by Categories
                </h2>
        
                {/* Single row with consistent gap */}
                <div className="row g-3">
                  {productList.map((product) => (
                    <div
                      key={product.id}
                      className="col-lg-4 col-md-6 col-sm-12 d-flex justify-content-center"
                    >
                      <div
                        className="card border-0 shadow-sm h-100"
                        style={{
                          borderRadius: "15px",
                          cursor: "pointer",
                          width: "100%",
                          maxWidth: "400px",
                        }}
                        onClick={() => handleCategoryClick(product.category)}
                      >
                        {/* Image Container */}
                        <div
                          style={{
                            backgroundColor: "#f7f7f7",
                            borderTopLeftRadius: "15px",
                            borderTopRightRadius: "15px",
                            height: "300px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <img
                            src={product.image}
                            alt={product.category}
                            style={{
                              maxHeight: "90%",
                              maxWidth: "90%",
                              objectFit: "contain",
                            }}
                          />
                        </div>
        
                        {/* Card Body */}
                        <div className="card-body text-start">
                          {/* Rating */}
                          <div className="mb-3">
                            {[...Array(5)].map((_, index) => (
                              <FaStar
                                key={index}
                                size={18}
                                color={index < product.rating ? "#FFD700" : "#ccc"}
                                style={{ marginRight: "3px" }}
                              />
                            ))}
                          </div>
        
                          {/* Title */}
                          <h5
                            className="fw-bold"
                            style={{
                              fontSize: "1.4rem",
                              color: "#333",
                              marginBottom: "0.4rem",
                            }}
                          >
                            {product.title}
                          </h5>
        
                          {/* Category */}
                          <p
                            className="text-muted mb-2"
                            style={{ fontSize: "1.15rem" }}
                          >
                            {product.category}
                          </p>
        
                          {/* Price */}
                          <p
                            className="fw-bold"
                            style={{
                              color: "#555",
                              fontSize: "1.3rem",
                            }}
                          >
                            ${product.price.toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
        <Footer />
      </div>
    );
}
