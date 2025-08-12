// import React from "react";
// import { useCart } from "../components/CartContext";
// import { useNavigate } from "react-router-dom";

// const Addtocart = () => {
//   const navigate = useNavigate();
//   const { cartItems, increaseQuantity, decreaseQuantity, removeFromCart } =
//     useCart();

//   const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
//   const totalPrice = Math.round(
//     cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
//   );

//   return (
//     <div className="container py-5">
//       <h2 className="mb-4 text-center">🛒 Your Shopping Cart</h2>

//       {cartItems.length === 0 ? (
//         <p className="text-center">No items in the cart.</p>
//       ) : (
//         <div className="row">
//           {/* Cart Table */}
//           <div className="col-md-8 mb-4">
//             <div className="table-responsive">
//               <table className="table table-bordered align-middle">
//                 <thead className="table-dark">
//                   <tr>
//                     <th scope="col">Image</th>
//                     <th scope="col">Product</th>
//                     <th scope="col">Price</th>
//                     <th scope="col">Quantity</th>
//                     <th scope="col">Total</th>
//                     <th scope="col">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {cartItems.map((item) => (
//                     <tr key={item.id}>
//                       <td>
//                         <img
//                           src={item.image}
//                           alt={item.title}
//                           style={{
//                             height: "60px",
//                             width: "60px",
//                             objectFit: "cover",
//                             borderRadius: "5px",
//                           }}
//                         />
//                       </td>
//                       <td>{item.title}</td>
//                       <td>₹{Math.round(item.price)}</td>
//                       <td>
//                         <div className="d-flex align-items-center gap-2">
//                           <button
//                             className="btn btn-outline-dark btn-sm"
//                             onClick={() => decreaseQuantity(item.id)}
//                           >
//                             -
//                           </button>
//                           <span>{item.quantity}</span>
//                           <button
//                             className="btn btn-outline-dark btn-sm"
//                             onClick={() => increaseQuantity(item.id)}
//                           >
//                             +
//                           </button>
//                         </div>
//                       </td>
//                       <td>₹{Math.round(item.price * item.quantity)}</td>
//                       <td>
//                         <button
//                           className="btn btn-sm btn-warning"
//                           onClick={() => removeFromCart(item.id)}
//                         >
//                           Remove
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* Summary */}
//           <div className="col-md-4">
//             <div className="card p-4 bg-dark text-white">
//               <h5>Total Items: {totalItems}</h5>
//               <h5>Total Price: ₹{totalPrice}</h5>
//               <button
//                 className="btn btn-warning mt-3 w-100"
//                 onClick={() =>
//                   navigate("/checkout", {
//                     state: {
//                       cartItems,
//                       totalItems,
//                       totalPrice,
//                     },
//                   })
//                 }
//               >
//                 Proceed to Checkout
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Addtocart;


import React from "react";
import { useCart } from "../components/CartContext";
import { useNavigate } from "react-router-dom";
import Footer from "./About";
import Navbar from "./Navbar";


const Addtocart = () => {
  const navigate = useNavigate();
  const { cartItems, increaseQuantity, decreaseQuantity, removeFromCart } =
    useCart();

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = Math.round(
    cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  );

  return (
    
    <div>
      <Navbar />
      <div className="container-fluid mt-5 p-2 ">
        <div className="container py-5 mt-5 p-5">
          <h2 className="mb-4 text-center">🛒 Your Shopping Cart</h2>

          {cartItems.length === 0 ? (
            <p className="text-center">No items in the cart.</p>
          ) : (
            <div className="row">
              {/* Cart Table */}
              <div className="col-12 mb-4">
                <div className="table-responsive">
                  <table
                    className="table align-middle w-100"
                    style={{ fontSize: "1.1rem" }}
                  >
                    <thead>
                      <tr className="text-muted">
                        <th style={{ fontWeight: "600" }}>Product</th>
                        <th style={{ fontWeight: "600" }}>Title</th>
                        <th style={{ fontWeight: "600" }}>Price</th>
                        <th style={{ fontWeight: "600" }}>Quantity</th>
                        <th style={{ fontWeight: "600" }}>Total</th>
                        <th style={{ fontWeight: "600" }}>Remove</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cartItems.map((item) => (
                        <tr key={item.id} className="border-bottom">
                          {/* Product Image */}
                          <td>
                            <img
                              src={item.image}
                              alt={item.title}
                              style={{
                                height: "70px",
                                width: "70px",
                                objectFit: "cover",
                                borderRadius: "5px",
                              }}
                            />
                          </td>

                          {/* Product Title */}
                          <td style={{ whiteSpace: "normal" }}>{item.title}</td>

                          {/* Price */}
                          <td>₹{Math.round(item.price)}</td>

                          {/* Quantity Input */}
                          <td>
                            <input
                              type="number"
                              value={item.quantity}
                              min="1"
                              className="form-control text-center"
                              style={{ width: "80px", fontSize: "1rem" }}
                              onChange={(e) => {
                                const newQty = parseInt(e.target.value, 10);
                                if (newQty > item.quantity) {
                                  increaseQuantity(item.id);
                                } else if (
                                  newQty < item.quantity &&
                                  newQty >= 1
                                ) {
                                  decreaseQuantity(item.id);
                                }
                              }}
                            />
                          </td>

                          {/* Total Price */}
                          <td>₹{Math.round(item.price * item.quantity)}</td>

                          {/* Remove Icon */}
                          <td>
                            <button
                              className="btn btn-link text-danger p-0 fs-3"
                              onClick={() => removeFromCart(item.id)}
                            >
                              ×
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Summary */}
              <div className="col-md-4 ms-auto">
                <div className="card p-4 shadow-sm border-0">
                  <h5>Total Items: {totalItems}</h5>
                  <h5>Total Price: ₹{totalPrice}</h5>
                  <button
                    className="btn btn-secondary mt-3 w-100"
                    onClick={() =>
                      navigate("/checkout", {
                        state: {
                          cartItems,
                          totalItems,
                          totalPrice,
                        },
                      })
                    }
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default Addtocart;

