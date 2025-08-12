// import { useParams, useNavigate } from "react-router-dom";
// import Footer from "./About";
// import Navbar from "./Navbar";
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

// export default function CategoryPage() {
//   const { categoryName } = useParams();
//   const decodedCategory = decodeURIComponent(categoryName);
//   const navigate = useNavigate();

//   const filtered = productList.filter(
//     (product) => product.category === decodedCategory
//   );

//   return (
//     <div className="container-fluid">

//       <Navbar/>
//       <div className="container-fluid py-5 cate mt-5">
//         <div className="container mt-5">
//           <h2 className="text-center fw-bold mb-4 text-uppercase">
//             {decodedCategory}
//           </h2>

//           {filtered.length > 0 ? (
//             <div className="row g-4">
//               {filtered.map((product) => {
//                 const discountPercent = 25 - (product.id % 6); // random 20–25% off
//                 const price = product.id * 1000;
//                 const originalPrice = price + 1000;
//                 const rating = 4; // static 4 stars
//                 const reviews = 150 + product.id; // random count

//                 return (
                 
//                   <div className="col-lg-3 col-md-4 col-sm-6" key={product.id}>
//                     <div
//                       className="card h-100 border-0 shadow-sm"
//                       style={{ borderRadius: "1rem", overflow: "hidden" }}
//                     >
//                       <div className="bg-white text-center p-4">
//                         <img
//                           src={product.image}
//                           alt={product.title}
//                           style={{
//                             height: "160px",
//                             objectFit: "contain",
//                             margin: "0 auto",
//                           }}
//                         />
//                       </div>

//                       <div className="card-body text-center">
//                         <h6 className="fw-bold mb-1">{product.title}</h6>
//                         <div
//                           className="text-muted"
//                           style={{ fontSize: "1.1rem" }}
//                         >
//                           ({reviews}/800){" "}
//                           <span className="" style={{ color: "red" }}>
//                             ★★★★☆
//                           </span>
//                         </div>
//                       </div>

//                       <div className="d-flex justify-content-between align-items-center px-3 pb-3">
//                         <button
//                           className="btn  border text-dark fw-semibold px-3 py-1"
//                           style={{ backgroundColor: "#fde9e9" }}
//                           onClick={() => navigate(`/product/${product.id}`)}
//                         >
//                           Buy Now
//                         </button>
//                         <div className="fw-bold text-danger fs-5">
//                           ₹{price.toLocaleString()}
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           ) : (
//             <div className="text-center text-danger fw-semibold">
//               No products found in this category.
//             </div>
//           )}
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// }



  // import { useParams } from "react-router-dom";
  // import { useEffect, useState } from "react";
  // import { FaStar } from "react-icons/fa";

  // export default function CategoryPage() {
  //   const { categoryName } = useParams();
  //   const [products, setProducts] = useState([]);

  //   useEffect(() => {
  //     fetch(
  //       `http://localhost:5000/api/products?category=${encodeURIComponent(
  //         categoryName
  //       )}`
  //     )
  //       .then((res) => res.json())
  //       .then((data) => setProducts(data))
  //       .catch((err) => console.error("Error fetching category products:", err));
  //   }, [categoryName]);

  //   return (
  //     <div className="container py-5">
  //       <h2 className="fw-bold mb-5 text-center" style={{ color: "#002838" }}>
  //         {categoryName} Products
  //       </h2>

  //       <div className="row g-3">
  //         {products.map((product) => (
  //           <div key={product._id} className="col-lg-4 col-md-6 col-sm-12">
  //             <div className="card border-0 shadow-sm h-100">
  //               <div
  //                 style={{
  //                   backgroundColor: "#f7f7f7",
  //                   height: "250px",
  //                   display: "flex",
  //                   alignItems: "center",
  //                   justifyContent: "center",
  //                 }}
  //               >
  //                 <img
  //                   src={product.image}
  //                   alt={product.category}
  //                   style={{
  //                     maxHeight: "90%",
  //                     maxWidth: "90%",
  //                     objectFit: "contain",
  //                   }}
  //                 />
  //               </div>
  //               <div className="card-body">
  //                 <div className="mb-2">
  //                   {[...Array(5)].map((_, index) => (
  //                     <FaStar
  //                       key={index}
  //                       size={18}
  //                       color={index < (product.rating || 4) ? "#FFD700" : "#ccc"}
  //                     />
  //                   ))}
  //                 </div>
  //                 <h5 className="fw-bold">{product.title}</h5>
  //                 <p className="text-muted">{product.category}</p>
  //                 <p style={{ fontSize: "1rem", color: "#777" }}>
  //                   Stock: {product.stock}
  //                 </p>
  //                 <p className="fw-bold" style={{ color: "#555" }}>
  //                   ${product.price.toFixed(2)}
  //                 </p>
  //               </div>
  //             </div>
  //           </div>
  //         ))}
  //       </div>
  //     </div>
  //   );
  // }

  import { useParams } from "react-router-dom";
  import { useEffect, useState } from "react";
  import { FaStar } from "react-icons/fa";
  import Navbar from "./Navbar";
  import { useNavigate } from "react-router-dom";


export default function CategoryPage() {
    const navigate = useNavigate();

    const { categoryName } = useParams();
    const [products, setProducts] = useState([]);

    useEffect(() => {
     fetch(
       `http://localhost:5000/api/products?category=${encodeURIComponent(
         categoryName
       )}`
     )
       .then((res) => res.json())
       .then((data) => {
         setProducts(data); // Directly store all products in this category
       })
       .catch((err) => console.error("Error fetching category products:", err));
    }, [categoryName]);

    return (
      <div className="container py-5">
        <Navbar></Navbar>
        <br />
        <br />
        <br />
        <br />
        <h2 className="fw-bold mb-5 text-center" style={{ color: "#002838" }}>
          {categoryName} Products
        </h2>

        {/* <div className="row g-3"> 
          {products.map((product) => (
            <div key={product._id} className="col-lg-4 col-md-6 col-sm-12">
              <div className="card border-0 shadow-sm h-100">
                <div
                  style={{
                    backgroundColor: "#f7f7f7",
                    height: "250px",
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
                <div className="card-body">
                  <div className="mb-2">
                    {[...Array(5)].map((_, index) => (
                      <FaStar
                        key={index}
                        size={18}
                        color={
                          index < (product.rating || 4) ? "#FFD700" : "#ccc"
                        }
                      />
                    ))}
                  </div>
                  <h5 className="fw-bold">{product.title}</h5>
                  <p className="text-muted">{product.category}</p>
                  <p style={{ fontSize: "1rem", color: "#777" }}>
                    Stock: {product.stock}
                  </p>
                  <p className="fw-bold" style={{ color: "#555" }}>
                    ${product.price.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div> */}
        <div className="row g-3">
          {products.map((product) => (
            <div key={product._id} className="col-lg-3 col-md-4 col-sm-6">
              <div
                className="card h-100 border-0 shadow-sm"
                style={{
                  borderRadius: "15px",
                  overflow: "hidden",
                  textAlign: "center",
                }}
              >
                {/* Image */}
                <div
                  style={{
                    backgroundColor: "#f7f7f7",
                    padding: "20px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.category}
                    style={{
                      maxHeight: "180px",
                      objectFit: "contain",
                    }}
                  />
                </div>

                {/* Product Info */}
                <div className="card-body" style={{ padding: "15px" }}>
                  {/* Product Title & Favorite */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "5px",
                    }}
                  >
                    <h5
                      className="fw-bold m-0"
                      style={{ fontSize: "1rem", color: "#000" }}
                    >
                      {product.product || product.title || "Untitled Product"}{" "}
                    </h5>

                    <span style={{ color: "#ff4d4f", cursor: "pointer" }}>
                      ♡
                    </span>
                  </div>

                  {/* Rating */}
                  <p
                    className="text-muted m-0 text-start"
                    style={{ fontSize: "0.85rem", marginBottom: "5px" }}
                  >
                    ({product.reviews || "450/800"}){" "}
                    {[...Array(5)].map((_, index) => (
                      <FaStar
                        key={index}
                        size={14}
                        style={{ marginBottom: "2px" }}
                        color={
                          index < (product.rating || 4) ? "#ff4d4f" : "#ccc"
                        }
                      />
                    ))}
                  </p>

                  {/* Buy Now Button & Price */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginTop: "15px",
                    }}
                  >
                    <button
                      className="btn"
                      onClick={() => navigate(`/product/${product._id}`)}
                      style={{
                        backgroundColor: "#ffe6e6",
                        color: "#000",
                        fontWeight: "500",
                        padding: "5px 15px",
                        borderRadius: "8px",
                        fontSize: "0.9rem",
                      }}
                    >
                      Buy Now
                    </button>

                    <span
                      style={{
                        fontWeight: "bold",
                        fontSize: "1.2rem",
                        color: "#ff4d4f",
                      }}
                    >
                      ${product.price.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
