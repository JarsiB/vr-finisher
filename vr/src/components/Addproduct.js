// import { useState, useEffect } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import Navbar from "./Navbar";

// export default function Addproduct() {
//   const [form, setForm] = useState({
//     category: "",
//     product: "",
//     stock: "",
//     price: "",
//     image: "",
//   });
//   const [products, setProducts] = useState([]);
//   const [editId, setEditId] = useState(null);
//   const [selectedCategory, setSelectedCategory] = useState("All Products");

//   // Fetch products from backend
//   const fetchProducts = async () => {
//     try {
//       const res = await fetch("http://localhost:5000/api/products");
//       const data = await res.json();
//       setProducts(data);
//     } catch (err) {
//       console.error("Error fetching products:", err);
//     }
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   // Handle input change
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm({ ...form, [name]: value });
//   };

//   // Add or Update product
//   const handleSubmit = async () => {
//     if (!form.category || !form.product || !form.stock || !form.price) {
//       alert("Please fill all required fields");
//       return;
//     }

//     try {
//       let response;
//       if (editId) {
//         // Update product
//         response = await fetch(`http://localhost:5000/api/products/${editId}`, {
//           method: "PUT",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(form),
//         });
//       } else {
//         // Add product
//         response = await fetch("http://localhost:5000/api/products", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(form),
//         });
//       }

//       if (response.ok) {
//         alert(editId ? "Product updated!" : "Product added!");
//         setForm({ category: "", product: "", stock: "", price: "", image: "" });
//         setEditId(null);
//         fetchProducts();
//       } else {
//         alert("Error saving product");
//       }
//     } catch (error) {
//       console.error("Error:", error);
//     }
//   };

//   // Delete product
//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this product?")) return;
//     try {
//       const res = await fetch(`http://localhost:5000/api/products/${id}`, {
//         method: "DELETE",
//       });
//       if (res.ok) {
//         alert("Product deleted");
//         fetchProducts();
//       }
//     } catch (err) {
//       console.error("Error deleting product:", err);
//     }
//   };

//   // Edit product
//   const handleEdit = (item) => {
//     setForm(item);
//     setEditId(item._id);
//   };

//   const uniqueCategories = [
//     "All Products",
//     ...new Set(products.map((p) => p.category)),
//   ];

//   const filtered =
//     selectedCategory === "All Products"
//       ? products
//       : products.filter((p) => p.category === selectedCategory);

//   return (
//     <div>
//       <Navbar />
//       <div className="container-fluid mt-5 p-4">
//         {/* Form Section */}
//         <div className="row g-3 mb-4 mt-5">
//           <div className="col-md-2">
//             <input
//               name="category"
//               value={form.category}
//               onChange={handleChange}
//               className="form-control"
//               placeholder="Category"
//             />
//           </div>
//           <div className="col-md-2">
//             <input
//               name="product"
//               value={form.product}
//               onChange={handleChange}
//               className="form-control"
//               placeholder="Product Name"
//             />
//           </div>
//           <div className="col-md-1">
//             <input
//               name="stock"
//               type="number"
//               value={form.stock}
//               onChange={handleChange}
//               className="form-control"
//               placeholder="Stock"
//             />
//           </div>
//           <div className="col-md-1">
//             <input
//               name="price"
//               type="number"
//               value={form.price}
//               onChange={handleChange}
//               className="form-control"
//               placeholder="Price ₹"
//             />
//           </div>
//           <div className="col-md-4">
//             <input
//               name="image"
//               value={form.image}
//               onChange={handleChange}
//               className="form-control"
//               placeholder="Image URL"
//             />
//           </div>
//           <div className="col-md-2">
//             <button
//               className={`btn ${editId ? "btn-warning" : "btn-success"} w-100`}
//               onClick={handleSubmit}
//             >
//               {editId ? "Update" : "Add Product"}
//             </button>
//           </div>
//         </div>

//         {/* Category Filter */}
//         <div className="row">
//           <div className="col-md-2">
//             <div className="list-group shadow-sm">
//               {uniqueCategories.map((cat) => (
//                 <button
//                   key={cat}
//                   onClick={() => setSelectedCategory(cat)}
//                   className={`list-group-item list-group-item-action fw-semibold ${
//                     selectedCategory === cat ? "active" : ""
//                   }`}
//                 >
//                   {cat}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Product Cards */}
//           <div className="col-md-10">
//             <div className="row g-4">
//               {filtered.map((item) => (
//                 <div className="col-md-3 col-sm-6" key={item._id}>
//                   <div className="card shadow-sm h-100">
//                     {item.image && (
//                       <img
//                         src={item.image}
//                         className="card-img-top"
//                         alt={item.product}
//                         style={{ height: "160px", objectFit: "cover" }}
//                       />
//                     )}
//                     <div className="card-body text-start">
//                       <h5 className="fw-bold mb-2">{item.product}</h5>
//                       <h6 className="text-primary mb-1">₹{item.price}</h6>
//                       <p className="text-muted mb-3">Stock: {item.stock}</p>
//                       <div className="d-flex justify-content-start gap-2">
//                         <button
//                           className="btn btn-sm btn-outline-warning"
//                           onClick={() => handleEdit(item)}
//                         >
//                           Edit
//                         </button>
//                         <button
//                           className="btn btn-sm btn-outline-danger"
//                           onClick={() => handleDelete(item._id)}
//                         >
//                           Delete
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//               {filtered.length === 0 && (
//                 <div className="col-12 text-center text-muted py-4">
//                   No products available.
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Navbar";

export default function Addproduct() {
  const [form, setForm] = useState({
    category: "",
    product: "",
    stock: "",
    price: "",
    image: "",
  });
  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All Products");

  // Fetch products from backend
  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // Add or Update product
  const handleSubmit = async () => {
    if (!form.category || !form.product || !form.stock || !form.price) {
      console.warn("Please fill all required fields");
      return;
    }

    try {
      let response;
      if (editId) {
        // Update product
        response = await fetch(`http://localhost:5000/api/products/${editId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      } else {
        // Add product
        response = await fetch("http://localhost:5000/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      }

      if (response.ok) {
        setForm({ category: "", product: "", stock: "", price: "", image: "" });
        setEditId(null);
        fetchProducts();
      } else {
        console.error("Error saving product");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  // Delete product
  const handleDelete = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        fetchProducts();
      } else {
        console.error("Error deleting product");
      }
    } catch (err) {
      console.error("Error deleting product:", err);
    }
  };

  // Edit product
  const handleEdit = (item) => {
    setForm(item);
    setEditId(item._id);
  };

  const uniqueCategories = [
    "All Products",
    ...new Set(products.map((p) => p.category)),
  ];

  const filtered =
    selectedCategory === "All Products"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div>
      <Navbar />
      <div className="container-fluid mt-5 p-4">
        {/* Form Section */}
        <div className="row g-3 mb-4 mt-5">
          <div className="col-md-2">
            <input
              name="category"
              value={form.category}
              onChange={handleChange}
              className="form-control"
              placeholder="Category"
            />
          </div>
          <div className="col-md-2">
            <input
              name="product"
              value={form.product}
              onChange={handleChange}
              className="form-control"
              placeholder="Product Name"
            />
          </div>
          <div className="col-md-1">
            <input
              name="stock"
              type="number"
              value={form.stock}
              onChange={handleChange}
              className="form-control"
              placeholder="Stock"
            />
          </div>
          <div className="col-md-1">
            <input
              name="price"
              type="number"
              value={form.price}
              onChange={handleChange}
              className="form-control"
              placeholder="Price ₹"
            />
          </div>
          <div className="col-md-4">
            <input
              name="image"
              value={form.image}
              onChange={handleChange}
              className="form-control"
              placeholder="Image URL"
            />
          </div>
          <div className="col-md-2">
            <button
              className={`btn ${editId ? "btn-warning" : "btn-success"} w-100`}
              onClick={handleSubmit}
            >
              {editId ? "Update" : "Add Product"}
            </button>
          </div>
        </div>

        {/* Category Filter */}
        <div className="row">
          <div className="col-md-2">
            <div className="list-group shadow-sm">
              {uniqueCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`list-group-item list-group-item-action fw-semibold ${
                    selectedCategory === cat ? "active" : ""
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Product Cards */}
          <div
            className="col-md-10"
            style={{
              maxHeight: "80vh", // sets visible height
              overflowY: "auto", // vertical scroll
              paddingRight: "8px", // space for scrollbar
            }}
          >
            <div className="row g-4">
              {filtered.map((item) => (
                <div className="col-md-3 col-sm-6" key={item._id}>
                  <div className="card shadow-sm h-100">
                    {item.image && (
                      <img
                        src={item.image}
                        className="card-img-top"
                        alt={item.product}
                        style={{
                          height: "160px",
                          objectFit: "contain",
                          padding: "px",
                        }}
                      />
                    )}
                    <div className="card-body text-start">
                      <h5 className="fw-bold mb-2">{item.product}</h5>
                      <h6 className="text-primary mb-1">₹{item.price}</h6>
                      <p className="text-muted mb-3">Stock: {item.stock}</p>
                      <div className="d-flex justify-content-start gap-2">
                        <button
                          className="btn btn-sm btn-outline-warning"
                          onClick={() => handleEdit(item)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(item._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {filtered.length === 0 && (
                <div className="col-12 text-center text-muted py-4">
                  No products available.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
