// import Navbar from "./Navbar";


// export default function Contact() {
//   return (
//     <>
//       <Navbar />

//       {/* Hero Section */}
//       <div
//         className="contact-hero mt-5"
//         style={{
//         //   backgroundImage: `url(${bgImage})`,
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           color: "#fff",
//           textAlign: "center",
//           padding: "100px 20px",
//         }}
//       >
//         <h1 className="display-4 fw-bold">CONTACT US</h1>
//         <p
//           style={{ maxWidth: "700px", margin: "10px auto", fontSize: "1.2rem" }}
//         >
//           There’s nothing we like more than rolling up our sleeves and starting
//           a brand new project. Let’s make something great together.
//         </p>
//       </div>

//       {/* Details Section */}
  
//     </>
//   );
// }


import Footer from "./About";
import Navbar from "./Navbar";
import { FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";
// import mapImage from "../assets/0205b7db-0dd3-49c3-a3ae-2524a8fab0b7.png"; // your uploaded map image

export default function Contact() {
  return (
    <>
      <Navbar />
      <div className="container-fluid">
        {/* Hero Section */}
        <div className="container-fluid mt-5 p-2">
          <div
            className="contact-hero mt-5 "
            style={{
              backgroundSize: "cover",
              backgroundPosition: "center",
              textAlign: "center",
              padding: "60px 20px",
            }}
          >
            <h1 className="display-4 fw-bold">CONTACT US</h1>
            <p
              style={{
                maxWidth: "700px",
                margin: "10px auto",
                fontSize: "1.2rem",
              }}
            >
              There’s nothing we like more than rolling up our sleeves and
              starting a brand new project. Let’s make something great together.
            </p>
          </div>
        </div>
        {/* Contact Section */}
        <div className="container py-5">
          <div className="row g-5 align-items-start">
            {/* Left side */}
            <div className="col-md-6">
              {/* Address */}
              <div className="d-flex align-items-center mb-4">
                <FaMapMarkerAlt size={24} className="me-3 text-secondary" />
                <span>Lorem ipsum dolor sit amet</span>
              </div>
              {/* Email */}
              <div className="d-flex align-items-center mb-4">
                <FaEnvelope size={24} className="me-3 text-secondary" />
                <span>vrfinishers@gmail.com</span>
              </div>
              {/* Map */}
              {/* <img
              src={mapImage}
              alt="Map location"
              className="img-fluid rounded shadow"
            /> */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d110237.21204800178!2d76.91225120932175!3d11.004515335734688!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1754891687719!5m2!1sen!2sin"
                width="600"
                height="450"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Right side */}
            <div className="col-md-6">
              <form>
                <input
                  type="text"
                  className="form-control mb-3"
                  placeholder="NAME"
                />
                <input
                  type="email"
                  className="form-control mb-3"
                  placeholder="EMAIL"
                />
                <textarea
                  className="form-control mb-3"
                  placeholder="MESSAGE"
                  rows="4"
                ></textarea>
                <button
                  type="submit"
                  className="btn w-100 text-white fw-bold bg-secondary"
                  style={{
                    //   backgroundColor: "#f4a100",
                    padding: "12px",
                    borderRadius: "30px",
                  }}
                >
                  SUBMIT
                </button>
              </form>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}
