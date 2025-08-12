import React from "react";
// import "./Footer.css"; // Optional for custom styles

export default function Footer() {
  return (
    <footer className=" py-5 footer">
      <div className="container-fluid p-5">
        <div className="row gy-4">
          {/* About Us */}
          <div className="col-md-3">
            <h4 className="fw-bold">About Us</h4>
            <hr style={{ borderTop: "2px solid white", width: "60px" }} />
            <p className="text-black ">
              VR Finishers is a leading Traders and Importers of high quality
              Steam spare parts like-Steam Irons, Steam Guns, Iron spare parts,
              portable boilers, spare parts, Safety Valves, Pressure Switches,
              Pressure Gauges, Solenoid valves, heating elements, boilers
              heaters, Steam hose pipe, Teflon shoe, Thermostat and all Kind of
              Spare parts.
            </p>
          </div>

          {/* Products */}
          <div className="col-md-3">
            <h4 className="fw-bold">Products</h4>
            <hr style={{ borderTop: "2px solid white", width: "60px" }} />
            <ul className="list-unstyled text-black">
              <li> Steam Iron Boxes</li>
              <li> Industrial Auto Electric Iron</li>
              <li> Vaccum Ironing Table</li>
              <li> Pressure Pumps</li>
              <li> Bonded Foam</li>
              <li> Stain Removing Machine</li>
              <li> Teflon Shoe</li>
            </ul>
          </div>

          {/* Office Address */}
          <div className="col-md-3">
            <h4 className="fw-bold">Office Address</h4>
            <hr style={{ borderTop: "2px solid white", width: "60px" }} />
            <p className="text-black mb-1">
              No.10, RAM NAGAR,
              <br />
              SECOND STREET,
              <br />
              TIRUPUR - 641 602.
            </p>
            <p className="text-black mb-1">
              PH: +91 98940 42343 / +91 96987 42343
            </p>
            <p className="text-black">Email - vrfinishers@gmail.com</p>
          </div>

          {/* Factory Address */}
          <div className="col-md-3">
            <h4 className="fw-bold">Factory Address</h4>
            <hr style={{ borderTop: "2px solid white", width: "60px" }} />
            <p className="text-black mb-1">
              SF.NO.15, JAIVEL KALYANA MANDAPAM COMPLEX,
              <br />
              IDUVAI ROAD,
              <br />
              IDUVAPALAYAM, TIRUPUR - 641 687.
            </p>
            <p className="text-black mb-1">
              PH: +91 98940 42343 / +91 96987 42343
            </p>
            <p className="text-black">Email - vrfinishers@gmail.com</p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="d-flex justify-content-between align-items-center mt-5 border-top pt-4">
          <p className="text-black mb-0">
            © Copyright 2022. Hosted by Bluebee Infotech
          </p>
          <div className="d-flex align-items-center">
            <strong className="me-2 text-black">Follow us:</strong>
            <a href="#" className="text-black me-3">
              <i className="bi bi-facebook"></i>
            </a>
            <a href="#" className="text-black me-3">
              <i className="bi bi-twitter"></i>
            </a>
            <a href="#" className="text-black">
              <i className="bi bi-whatsapp"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
