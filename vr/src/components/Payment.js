import React, { useState } from "react";
import { Modal, Button, Form, Tabs, Tab, Alert } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const PaymentForm = () => {
  const [method, setMethod] = useState("card");
  const [showModal, setShowModal] = useState(false);
  const [totalPrice, setTotalPrice] = useState(999); // Example price

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowModal(true); // Show success modal
  };

  return (
    <div className="container py-5">
      <h2 className="mb-4 text-center text-primary fw-bold">
        💳 Payment Details
      </h2>

      <div
        className="card shadow p-4 bg-light border-0 mx-auto"
        style={{ maxWidth: "600px" }}
      >
        <h4 className="mb-4 text-secondary">
          Total Amount: <span className="text-dark fw-bold">₹{totalPrice}</span>
        </h4>

        {/* Tabs for Payment Methods */}
        <Tabs
          activeKey={method}
          onSelect={(k) => setMethod(k)}
          className="mb-4"
          justify
        >
          <Tab eventKey="card" title="Credit/Debit Card" />
          <Tab eventKey="upi" title="UPI" />
          <Tab eventKey="cod" title="Cash on Delivery" />
        </Tabs>

        <Form onSubmit={handleSubmit}>
          {method === "card" && (
            <>
              <Form.Group className="mb-3">
                <Form.Label>Card Number</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  required
                />
              </Form.Group>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <Form.Label>Expiry Date</Form.Label>
                  <Form.Control type="text" placeholder="MM/YY" required />
                </div>
                <div className="col-md-6 mb-3">
                  <Form.Label>CVV</Form.Label>
                  <Form.Control type="text" placeholder="123" required />
                </div>
              </div>
            </>
          )}

          {method === "upi" && (
            <Form.Group className="mb-3">
              <Form.Label>UPI ID</Form.Label>
              <Form.Control type="text" placeholder="example@upi" required />
            </Form.Group>
          )}

          {method === "cod" && (
            <Alert variant="info">
              💡 You will pay ₹{totalPrice} in cash upon delivery.
            </Alert>
          )}

          <Button
            variant="success"
            type="submit"
            className="w-100 fw-bold mt-3 exp"
          >
            {method === "cod" ? "Place Order 🛒" : "Pay Now 💸"}
          </Button>
        </Form>
      </div>

      {/* Success Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>✅ Order Successful</Modal.Title>
        </Modal.Header>
        <Modal.Body>Your payment was processed successfully!</Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={() => setShowModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default PaymentForm;
