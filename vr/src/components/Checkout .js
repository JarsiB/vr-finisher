import React from "react";
import { useLocation } from "react-router-dom";
import Footer from "./About";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const { state } = useLocation();
  const { cartItems, totalItems, totalPrice } = state || {};
  const navigate = useNavigate();


    return (
      <div className="container-fluid">
        <div className="container py-5">
          <h2 className="text-center mb-5 fw-bold " style={{ color: "maroon" }}>
            🧾 Checkout
          </h2>

          <div className="row">
            {/* Customer Form */}
            <div className="col-md-6 ">
              <div className="card shadow-sm p-4 border-0 bg-light card shadow-lg border-0 rounded-4">
                <h4 className="mb-4 text-secondary fw-semibold">
                  Customer Details
                </h4>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    navigate("/payment", {
                      state: {
                        totalPrice,
                      },
                    });
                  }}
                >
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      required
                      placeholder="Full Name"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Street Address
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      required
                      placeholder="Street Address"
                    />
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">City</label>
                      <input
                        type="text"
                        className="form-control"
                        required
                        placeholder="City"
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">State</label>
                      <input
                        type="text"
                        className="form-control"
                        required
                        placeholder="State"
                      />
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">ZIP Code</label>
                      <input
                        type="text"
                        className="form-control"
                        required
                        placeholder="Zip Code"
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">Country</label>
                      <input
                        type="text"
                        className="form-control"
                        required
                        placeholder="Country"
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="form-control"
                      required
                      placeholder="Phone Number"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      required
                      placeholder="Email Address"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn  w-100 mt-3 fw-bold"
                    style={{ backgroundColor: "maroon", color: "white" }}
                  >
                    ✅ Confirm Order
                  </button>
                </form>
              </div>
            </div>

            {/* Order Summary */}
            <div className="col-md-6 mt-5 mt-md-0">
              <div className="card shadow-lg border-0 rounded-4">
                <div className="card-body p-4 bg-light">
                  <h4 className="mb-4 text-primary fw-bold border-bottom pb-2">
                    🧾 Cart Total
                  </h4>

                  {cartItems && cartItems.length > 0 ? (
                    <>
                      <ul className="list-group mb-4">
                        {cartItems.map((item, i) => (
                          <li
                            key={i}
                            className="list-group-item d-flex justify-content-between align-items-center border-0 border-bottom"
                          >
                            <div>
                              <h6 className="fw-semibold mb-0">{item.title}</h6>
                              <small className="text-muted">
                                Qty: {item.quantity}
                              </small>
                            </div>
                            <span className="fw-bold text-dark">
                              ₹{Math.round(item.price * item.quantity)}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-2 border-top">
                        <div className="d-flex justify-content-between mb-2">
                          <span className="fw-semibold">Total Items</span>
                          <span className="text-primary fw-bold">
                            {totalItems}
                          </span>
                        </div>
                        <div className="d-flex justify-content-between">
                          <span className="fw-semibold">Total Price</span>
                          <span className="text-success fw-bold fs-5">
                            ₹{totalPrice}
                          </span>
                        </div>
                      </div>
                    </>
                  ) : (
                      <p className="text-danger">No items in the cart.</p>
                      
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
};

export default Checkout;
