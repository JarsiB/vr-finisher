// import { useParams } from "react-router-dom";
// import {  useNavigate } from "react-router-dom";
// import Footer from "./About";
// import "bootstrap-icons/font/bootstrap-icons.css";
// import { useState } from "react";

// import { useCart } from "../components/CartContext";
// import Navbar from "./Navbar";





// const productList = [
//   {
//     id: 1,
//     title: "Steam Iron Box A",
//     category: "Steam iron boxes",
//     image:
//       "https://www.crompton.co.in/cdn/shop/files/Untitled-1_c586e546-2e28-48c3-8781-7439ac613fa5.png?v=1694610941&width=350",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 2,
//     title: "Steam Iron Box A",
//     category: "Steam iron boxes",
//     image:
//       "https://www.crompton.co.in/cdn/shop/files/Untitled-1_0b2511ad-9177-470e-9734-ebab9ead9e71.png?v=1694611552&width=350",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 3,
//     title: "Steam Iron Box A",
//     category: "Steam iron boxes",
//     image:
//       "https://www.crompton.co.in/cdn/shop/files/Fabrismart1600WSteamIronHighRes7680x4997.png?v=1694416238&width=350",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },

//   {
//     id: 4,
//     title: "Steam Iron Box A",
//     category: "Steam iron boxes",
//     image:
//       "https://www.crompton.co.in/cdn/shop/files/Untitled-1_d08cd36c-0424-41df-a79c-51353fd6cfd7.png?v=1694611144&width=350",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 5,
//     title: "Steam Iron Box A",
//     category: "Steam iron boxes",
//     image:
//       "https://www.crompton.co.in/cdn/shop/files/iron.png?v=1712918240&width=350",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 6,
//     title: "Steam Iron Box A",
//     category: "Steam iron boxes",
//     image:
//       "https://www.crompton.co.in/cdn/shop/files/RHINO-IRON-PNG_1.png?v=1694416379&width=350",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 7,
//     title: "Vacuum Iron Table B",
//     category: "Vaccum iron table",
//     image:
//       "https://www.oshima.com.tw/archive/image/product1/images/OSHIMA-GarmentMachinery-OptionalPipe%2BIron-OPB159SI-1400x1400.png",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 8,
//     title: "Vacuum Iron Table B",
//     category: "Vaccum iron table",
//     image:
//       "https://www.oshima.com.tw/archive/image/product1/images/OSHIMA-GarmentMachinery-VacuumIroningTable-OPB780IAB-1400x1400.png",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 9,
//     title: "Motor C",
//     category: "Motors",
//     image:
//       "https://png.pngtree.com/png-clipart/20241001/original/pngtree-water-pump-industrial-electric-machine-png-image_16150019.png",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 10,
//     title: "Motor C",
//     category: "Motors",
//     image:
//       "https://w7.pngwing.com/pngs/438/838/png-transparent-centrifugal-pump-pump-jet-diaphragm-pump-pressure-vessel-water-angle-compressor-pressure-switch.png",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 11,
//     title: "Motor C",
//     category: "Motors",
//     image: "https://vrfinishers.com/images/vrfspares/62.jpg",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 12,
//     title: "Steam Boiler D",
//     category: "Steam boiler",
//     image:
//       "https://www.zuhow-boiler.com/upload_files/products/60/electric-steam-boiler.png",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 13,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/5.jpg",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 14,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/6.jpg",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 15,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/8.jpg",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 16,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/9.jpg",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 17,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/10.jpg",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 18,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/11.jpg",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 19,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/12.jpg",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 20,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/13.jpg",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 21,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/14.jpg",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 22,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/15.jpg",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 23,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/16.jpg",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 24,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/17.jpg",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 25,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/18.jpg",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 26,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/19.jpg",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 27,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/20.jpg",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 28,
//     title: "Accessory E",
//     category: "Accessories",
//     image: "https://vrfinishers.com/images/vrfspares/21.jpg",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 29,
//     title: "Industrial Iron F",
//     category: "Industrial iron",
//     image: "https://vrfinishers.com/images/vrfspares/79.jpg",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
//   {
//     id: 30,
//     title: "Industrial Iron F",
//     category: "Industrial iron",
//     image: "https://vrfinishers.com/images/vrfspares/81.jpg",
//     specs: {
//       "Usage/Application": "Ironing System",
//       Size: "5x4",
//       Color: "Black & White",

//       Power: "0.75 Hp",
//       "Country of Origin": "Made in India",
//     },
//   },
// ];

// export default function ProductDetailPage() {
// const { addToCart } = useCart();
//   const handleAddToCart = () => {
//     addToCart({
//       id: product.id,
//       title: product.title,
//       image: product.image,
//       price: (product.id * 1000).toFixed(2), // Note: this is a string
//     });
//   };
//   // const { addToCart } = useCart();
//   const { id } = useParams();
//   const product = productList.find((p) => p.id === parseInt(id));
//   const navigate = useNavigate();
//   const [cartItems, setCartItems] = useState([]);
//   const [quantity, setQuantity] = useState(1);

//   if (!product) {
//     return <h2 className="text-center text-danger">Product not found</h2>;
//   }

//   const otherProducts = productList.filter(
//     (p) => p.id !== product.id && p.category === product.category
//   );

//   return (
//     <div className="container-fluid ">
//       <Navbar/>
//       <div className="container py-5 mt-5">
//         <div className="row align-items-center g-4 mt-4">
//           {/* Left image */}
//           <div
//             className="col-md-6 d-flex align-items-center justify-content-center"
//             style={{ height: "100%", minHeight: "500px" }}
//           >
//             <img
//               src={product.image}
//               alt={product.title}
//               className="img-fluid details rounded shadow"
//               style={{
//                 maxHeight: "500px",
//                 width: "100%",
//                 objectFit: "contain",
//               }}
//             />
//           </div>

//           {/* Right details */}
//           <div className="col-md-6">
//             <h2 className="fw-bold mb-3 fs-2">{product.title}</h2>
//             <div className="mb-3 fs-5">
//               <span className="text-warning">
//                 &#9733;&#9733;&#9733;&#189;&#9734;
//               </span>{" "}
//               (3.5)
//             </div>
//             <h4 className="text-success mb-3 fs-3">
//               ₹{(product.id * 1000).toFixed(2)}
//             </h4>
//             <p className="mb-3 text-muted fs-5">
//               Industrial auto electric iron with heavy-duty performance and high
//               efficiency. Perfect for commercial laundry and steam operations.
//             </p>
//             {product.specs && (
//               <div className="mt-4">
//                 <h5 className="fw-bold mb-3">Product Specifications</h5>
//                 <table className="table table-bordered">
//                   <tbody>
//                     {Object.entries(product.specs).map(([key, value]) => (
//                       <tr key={key}>
//                         <th style={{ width: "40%" }}>{key}</th>
//                         <td>{value}</td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )}

//             <div className="mb-3 fs-5">
//               <strong>Color:</strong> Green
//             </div>
//             {/* <div className="mb-3 fs-5">
//               <strong>Size:</strong>
//               <div className="d-flex gap-2 mt-2">
//                 <button className="btn btn-outline-dark btn-sm px-3">S</button>
//                 <button className="btn btn-outline-dark btn-sm px-3">M</button>
//                 <button className="btn btn-outline-dark btn-sm px-3">L</button>
//               </div>
//             </div> */}
//             <div className="mb-3 fs-5">
//               <strong>In Stock:</strong> 3
//             </div>
//             <div className="d-flex align-items-center gap-3 mt-4">
//               <input
//                 type="number"
//                 className="form-control w-25 fs-5"
//                 value={quantity}
//                 min={1}
//                 onChange={(e) => setQuantity(Number(e.target.value))}
//               />

//               <button
//                 className="btn btn-dark px-4 py-2 fs-5"
//                 onClick={handleAddToCart}
//               >
//                 ADD TO CART
//               </button>
//             </div>
//             {/* Feature Icons */}
//             <div className="d-flex flex-column flex-md-row justify-content-center align-items-center gap-4 mt-4 fs-6 py-4 px-2 bg-light rounded shadow-sm text-center">
//               <div className="d-flex flex-column align-items-center">
//                 <i className="bi bi-truck fs-4 text-primary"></i>
//                 <span className="fw-semibold mb-1">Free Delivery</span>
//               </div>

//               <div className="d-flex flex-column align-items-center">
//                 <i className="bi bi-patch-check fs-4 text-success"></i>
//                 <span className="fw-semibold mb-1">Quality Assured</span>
//               </div>

//               <div className="d-flex flex-column align-items-center">
//                 <i className="bi bi-arrow-counterclockwise fs-4 text-warning"></i>
//                 <span className="fw-semibold mb-1">Easy Return</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Other Products Section */}
//       {/* You may also like Section */}
      
//       <div className="container my-5">
//         <h3 className="text-start fw-bold mb-4 text-uppercase text-black">
//           You may also like
//         </h3>

//         <div className="row g-4">
//           {otherProducts.slice(0, 4).map((product) => {
//             const discountPercent = 25 - (product.id % 6);
//             const price = product.id * 1000;
//             const originalPrice = price + 1000;
//             const reviews = 150 + product.id;

//             return (
//               <div className="col-lg-3 col-md-4 col-sm-6" key={product.id}>
//                 <div
//                   className="card h-100 shadow-sm p-3"
//                   style={{
//                     borderRadius: "1rem",
//                     textAlign: "center",
//                   }}
//                 >
//                   <img
//                     src={product.image}
//                     alt={product.title}
//                     style={{
//                       height: "180px",
//                       objectFit: "contain",
//                       marginBottom: "10px",
//                     }}
//                   />

//                   <h6 className="fw-bold">{product.title}</h6>

//                   <p className="text-muted mb-1" style={{ fontSize: "0.9rem" }}>
//                     ({reviews}/800)
//                   </p>

//                   {/* ⭐ Star Rating – 4 red, 1 gray */}
//                   <div style={{ fontSize: "1.1rem" }}>
//                     <span style={{ color: "red" }}>★</span>
//                     <span style={{ color: "red" }}>★</span>
//                     <span style={{ color: "red" }}>★</span>
//                     <span style={{ color: "red" }}>★</span>
//                     <span style={{ color: "#ccc" }}>★</span>
//                   </div>

//                   {/* Buy Now Button - styled like screenshot */}
//                   <div className="d-flex justify-content-around">
//                   <button
//                     className="w-50 mt-3"
//                     style={{
//                       backgroundColor: "#fde9e9",
//                       border: "none",
//                       borderRadius: "0.5rem",
//                       padding: "10px",
//                       color: "#000",
//                       fontWeight: "500",
//                     }}
//                     onClick={() => navigate(`/product/${product.id}`)}
//                   >
//                     Buy Now
//                   </button>

//                   <div
//                     className="mt-3 fw-bold"
//                     style={{ color: "red", fontSize: "1.3rem" }}
//                   >
//                     ${Math.round(price / 10)}
//                     </div>
//                     </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       <Footer />
//     </div>
//   );
// }




// import { useParams } from "react-router-dom";
// import { useEffect, useState } from "react";
// import Navbar from "./Navbar";
// import { FaStar } from "react-icons/fa";

// export default function ProductDetailPage() {
//   const { productId } = useParams();
//   const [product, setProduct] = useState(null);
//   const [quantity, setQuantity] = useState(1);

//   useEffect(() => {
//     fetch(`http://localhost:5000/api/products/${productId}`)
//       .then((res) => res.json())
//       .then((data) => setProduct(data))
//       .catch((err) => console.error("Error fetching product:", err));
//   }, [productId]);

//   if (!product) return <p>Loading...</p>;

//   // Helper to render stars (including half star)
//   function renderStars(rating) {
//     const stars = [];
//     const fullStars = Math.floor(rating);
//     const halfStar = rating % 1 >= 0.5;

//     for (let i = 0; i < fullStars; i++) {
//       stars.push(<FaStar key={"full" + i} color="#ffc107" />);
//     }
//     if (halfStar) {
//       stars.push(
//         <FaStar
//           key="half"
//           color="#ffc107"
//           style={{ clipPath: "inset(0 50% 0 0)" }}
//         />
//       );
//     }
//     for (let i = stars.length; i < 5; i++) {
//       stars.push(<FaStar key={"empty" + i} color="#ccc" />);
//     }
//     return stars;
//   }

//   return (
//     <div className="container py-5">
//       <Navbar />
//       <div className="row">
//         {/* Left - Product Image */}
//         <div className="col-md-6">
//           <img
//             src={product.image}
//             alt={product.title}
//             style={{ width: "100%", borderRadius: "10px" }}
//           />
//         </div>

//         {/* Right - Product Details */}
//         <div className="col-md-6">
//           <h2>{product.title}</h2>

//           <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
//             {renderStars(product.rating || 3.5)}
//             <span>({product.rating || 3.5})</span>
//           </div>

//           <h3 style={{ color: "green", marginTop: "10px" }}>
//             ₹{product.price.toFixed(2)}
//           </h3>

//           <p>{product.description || "No description available."}</p>

//           <h5>Product Specifications</h5>
//           <table className="table table-bordered">
//             <tbody>
//               {product.specifications &&
//                 Object.entries(product.specifications).map(([key, value]) => (
//                   <tr key={key}>
//                     <th>{key}</th>
//                     <td>{value}</td>
//                   </tr>
//                 ))}
//             </tbody>
//           </table>

//           <p>
//             <strong>Color:</strong> {product.color || "N/A"}
//           </p>

//           <p>
//             <strong>In Stock:</strong> {product.stock || 0}
//           </p>

//           <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
//             <input
//               type="number"
//               min={1}
//               max={product.stock}
//               value={quantity}
//               onChange={(e) => setQuantity(Number(e.target.value))}
//               style={{ width: "60px", padding: "5px" }}
//             />
//             <button className="btn btn-dark">ADD TO CART</button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import { FaStar } from "react-icons/fa";

export default function ProductDetailPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${productId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Product not found");
        return res.json();
      })
      .then((data) => setProduct(data))
      .catch((err) => console.error("Error fetching product:", err));
  }, [productId]);

  if (!product) return <p className="text-center mt-5">Loading...</p>;

  function renderStars(rating) {
    const stars = [];
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={"full" + i} color="#ffc107" />);
    }
    if (halfStar) {
      stars.push(
        <FaStar
          key="half"
          color="#ffc107"
          style={{ clipPath: "inset(0 50% 0 0)" }}
        />
      );
    }
    for (let i = stars.length; i < 5; i++) {
      stars.push(<FaStar key={"empty" + i} color="#ccc" />);
    }
    return stars;
  }

  return (
    <div className="container py-5">
      <Navbar />
      <div className="row mt-4">
        {/* Left - Product Image */}
        <div className="col-md-6 text-center">
          <img
            src={product.image}
            alt={product.title}
            style={{
              width: "100%",
              maxWidth: "400px",
              borderRadius: "10px",
              objectFit: "contain",
            }}
          />
        </div>

        {/* Right - Product Details */}
        <div className="col-md-6">
          <h2 className="fw-bold">{product.title}</h2>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {renderStars(product.rating || 4)}
            <span>({product.rating || 4})</span>
          </div>

          <h3 style={{ color: "green", marginTop: "10px" }}>
            ₹{product.price?.toFixed(2)}
          </h3>

          <p>{product.description || "No description available."}</p>

          <h5 className="mt-4">Product Specifications</h5>
          {product.specifications &&
          Object.keys(product.specifications).length > 0 ? (
            <table className="table table-bordered">
              <tbody>
                {Object.entries(product.specifications).map(([key, value]) => (
                  <tr key={key}>
                    <th>{key}</th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-muted">No specifications provided.</p>
          )}

          <p>
            <strong>Color:</strong> {product.color || "N/A"}
          </p>

          <p>
            <strong>In Stock:</strong> {product.stock || 0}
          </p>

          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <input
              type="number"
              min={1}
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              style={{ width: "60px", padding: "5px" }}
            />
            <button className="btn btn-dark">ADD TO CART</button>
          </div>
        </div>
      </div>
    </div>
  );
}
