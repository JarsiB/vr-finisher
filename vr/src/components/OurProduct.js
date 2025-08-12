// import { useNavigate } from "react-router-dom";
// import { FaStar } from "react-icons/fa";

// const productList = [
//   {
//     id: 1,
//     title: "Steam Iron Box A",
//     category: "Steam iron boxes",
//     price: 240.0,
//     rating: 3,
//     image:
//       "https://www.crompton.co.in/cdn/shop/files/Untitled-1_c586e546-2e28-48c3-8781-7439ac613fa5.png?v=1694610941&width=350",
//   },
//   {
//     id: 8,
//     title: "Vacuum Iron Table B",
//     category: "Vaccum iron table",
//     price: 480.0,
//     rating: 4,
//     image:
//       "https://www.oshima.com.tw/archive/image/product1/images/OSHIMA-GarmentMachinery-OptionalPipe%2BIron-OPB159SI-1400x1400.png",
//   },
//   {
//     id: 3,
//     title: "Steam boiler",
//     category: "Steam boiler",
//     price: 360.0,
//     rating: 5,
//     image:
//       "https://www.zuhow-boiler.com/upload_files/products/60/electric-steam-boiler.png",
//   },
//   {
//     id: 4,
//     title: "Motor C",
//     category: "Motors",
//     price: 150.0,
//     rating: 4,
//     image:
//       "https://png.pngtree.com/png-clipart/20241001/original/pngtree-water-pump-industrial-electric-machine-png-image_16150019.png",
//   },
//   {
//     id: 30,
//     title: "Industrial Iron F",
//     category: "Industrial iron",
//     price: 300.0,
//     rating: 3,
//     image:
//       "https://tse4.mm.bing.net/th/id/OIP.A71fcQLg8SWBqviWUitRuQHaHa?pid=Api&P=0&h=180",
//   },
//   {
//     id: 13,
//     title: "Accessory E",
//     category: "Accessories",
//     price: 120.0,
//     rating: 2,
//     image: "https://vrfinishers.com/images/vrfspares/5.jpg",
//   },
// ];

// export default function OurProduct() {
//   const navigate = useNavigate();

//   const handleCategoryClick = (category) => {
//     const encoded = encodeURIComponent(category);
//     navigate(`/category/${encoded}`);
//   };

//   return (
//     <div className="container-fluid" style={{ backgroundColor: "#f0f8ff" }}>
//   <div className="container py-5">
//     <h2
//       className="fw-bold mb-5 text-center"
//       style={{ color: "#002838", fontSize: "2.5rem" }}
//     >
//       Browse by Categories
//     </h2>

//     {/* Single row with consistent gap */}
//     <div className="row g-3">
//       {productList.map((product) => (
//         <div
//           key={product.id}
//           className="col-lg-4 col-md-6 col-sm-12 d-flex justify-content-center"
//         >
//           <div
//             className="card border-0 shadow-sm h-100"
//             style={{
//               borderRadius: "15px",
//               cursor: "pointer",
//               width: "100%",
//               maxWidth: "400px",
//             }}
//             onClick={() => handleCategoryClick(product.category)}
//           >
//             {/* Image Container */}
//             <div
//               style={{
//                 backgroundColor: "#f7f7f7",
//                 borderTopLeftRadius: "15px",
//                 borderTopRightRadius: "15px",
//                 height: "300px",
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//               }}
//             >
//               <img
//                 src={product.image}
//                 alt={product.category}
//                 style={{
//                   maxHeight: "90%",
//                   maxWidth: "90%",
//                   objectFit: "contain",
//                 }}
//               />
//             </div>

//             {/* Card Body */}
//             <div className="card-body text-start">
//               {/* Rating */}
//               <div className="mb-3">
//                 {[...Array(5)].map((_, index) => (
//                   <FaStar
//                     key={index}
//                     size={18}
//                     color={index < product.rating ? "#FFD700" : "#ccc"}
//                     style={{ marginRight: "3px" }}
//                   />
//                 ))}
//               </div>

//               {/* Title */}
//               <h5
//                 className="fw-bold"
//                 style={{
//                   fontSize: "1.4rem",
//                   color: "#333",
//                   marginBottom: "0.4rem",
//                 }}
//               >
//                 {product.title}
//               </h5>

//               {/* Category */}
//               <p
//                 className="text-muted mb-2"
//                 style={{ fontSize: "1.15rem" }}
//               >
//                 {product.category}
//               </p>

//               {/* Price */}
//               <p
//                 className="fw-bold"
//                 style={{
//                   color: "#555",
//                   fontSize: "1.3rem",
//                 }}
//               >
//                 ${product.price.toFixed(2)}
//               </p>
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   </div>
// </div>

//   );
// }

import { useNavigate } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { useEffect, useState } from "react";

export default function OurProduct() {
  const navigate = useNavigate();
  const [productList, setProductList] = useState([]);

  // const handleCategoryClick = (category) => {
  //   const encoded = encodeURIComponent(category);
  //   navigate(`/category/${encoded}`);
  // };

//  const handleCategoryClick = (category, id) => {
//    const encodedCategory = encodeURIComponent(category);
//    navigate(`/category/${encodedCategory}/${id}`);
  //  };
  const handleCategoryClick = (category) => {
    const encodedCategory = encodeURIComponent(category);
    navigate(`/category/${encodedCategory}`);
  };


// useEffect(() => {
//   fetch("http://localhost:5000/api/products")
//     .then((res) => res.json())
//     .then((data) => {
//       // Group by category, take first product for each
//       const uniqueCategories = {};
//       const filtered = data.filter((product) => {
//         if (!uniqueCategories[product.category]) {
//           uniqueCategories[product.category] = true;
//           return true;
//         }
//         return false;
//       });

//       // Add random rating + star color
//       const updated = filtered.map((p) => ({
//         ...p,
//         rating: Math.floor(Math.random() * 5) + 1,
//         starColor: getRandomStarColor(),
//       }));

//       setProductList(updated);
//     })
//     .catch((err) => {
//       console.error("Error fetching products:", err);
//     });
// }, []);
useEffect(() => {
  fetch("http://localhost:5000/api/products")
    .then((res) => res.json())
    .then((data) => {
      // Group products by category
      const categoryGroups = data.reduce((acc, product) => {
        if (!acc[product.category]) {
          acc[product.category] = [];
        }
        acc[product.category].push(product);
        return acc;
      }, {});

      // Pick one random product from each category
      const randomProducts = Object.values(categoryGroups).map((products) => {
        const randomIndex = Math.floor(Math.random() * products.length);
        return products[randomIndex];
      });

      // Add random rating + star color
      const updated = randomProducts.map((p) => ({
        ...p,
        rating: Math.floor(Math.random() * 5) + 1,
        starColor: getRandomStarColor(),
      }));

      setProductList(updated);
    })
    .catch((err) => {
      console.error("Error fetching products:", err);
    });
}, []);

const getRandomStarColor = () => {
  const colors = ["#FFD700"];
  return colors[Math.floor(Math.random() * colors.length)];
};

  return (
    <div className="container-fluid" style={{ backgroundColor: "#f0f8ff" }}>
      <div className="container py-5">
        <h2
          className="fw-bold mb-5 text-center"
          style={{ color: "#002838", fontSize: "2.5rem" }}
        >
          Browse by Categories
        </h2>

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
                // onClick={() =>
                //   handleCategoryClick(product.category, product._id)
                // }
              >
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

                <div className="card-body text-start">
                  <div className="mb-3">
                    {[...Array(5)].map((_, index) => (
                      <FaStar
                        key={index}
                        size={18}
                        color={
                          index < product.rating ? product.starColor : "#ccc"
                        }
                        style={{ marginRight: "3px" }}
                      />
                    ))}
                  </div>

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

                  <p
                    className="text-muted mb-2"
                    style={{ fontSize: "1.15rem" }}
                  >
                    {product.category}
                  </p>

                  <p style={{ fontSize: "1rem", color: "#777" }}>
                    Stock: {product.stock}
                  </p>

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
  );
}
