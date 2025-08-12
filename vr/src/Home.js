import { Cpu, Users, Truck, BadgeCheck } from "lucide-react";
import Footer from "./components/About";
import OurProduct from "./components/OurProduct";

import image1 from './front-view-beautiful-woman-doing-indoor-activity.jpg';
import Navbar from "./components/Navbar";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";


// const productList = [
//   {
//     id: 1,
//     title: "Steam Iron Box A",
//     category: "Steam iron boxes",
//     image:
//       "https://tse1.mm.bing.net/th/id/OIP.7aUm9DP-t-_wZ7LXnh-V0QHaHa?pid=Api&P=0&h=180",
//   },
//   {
//     id: 8,
//     title: "Vacuum Iron Table B",
//     category: "Vaccum iron table",
//     image:
//       "https://tse1.mm.bing.net/th/id/OIP.CCXfmLUj5UjQ4u1jX3Q8jAHaHa?pid=Api&P=0&h=180",
//   },
//   {
//     id: 3,
//     title: "Steam boiler",
//     category: "Steam boiler",
//     image:
//       "https://www.zuhow-boiler.com/upload_files/products/60/electric-steam-boiler.png",
//   },
//   {
//     id: 4,
//     title: "Motor C",
//     category: "Motors",
//     image: "https://vrfinishers.com/images/vrfspares/33.jpg",
//   },
// ];
export default function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1200, // animation duration in ms
      once: true, // animate only once when in view
    });
  }, []);

  return (
    <div>
      <Navbar />
      <div className="container-fluid px-0 mt-5">
        <div
          id="carouselExample"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner container-fluid">
            {/* Slide 1 */}
            <div className="carousel-item active  carousel1 w-100">
              <div
                className="row align-items-center justify-content-center px-3 px-md-5  "
                // style={{ minHeight: "80vh" }}

                style={{ height: "500px" }}
              >
                <div className="col-md-6 mb-4 mb-md-0 p-5">
                  <h1
                    className="fw-bold display-4 text-center"
                    style={{
                      // color: "maroon",
                      textShadow:
                        "0 0 5px white, 0 0 10px white, 0 0 15px white",
                    }}
                    data-aos="fade-right"
                  >
                    Steam Iron Box
                  </h1>
                  <p
                    className="fs-4 text-center text-secondary"
                    data-aos="fade-right"
                  >
                    High performance steam iron for professional use.
                  </p>
                  <div className="text-center mt-3" data-aos="fade-right">
                    <button
                      data-aos="fade-right"
                      style={{
                        // backgroundColor: "maroon",
                        color: "white",
                        padding: "15px 40px",
                        border: "none",
                        borderRadius: "50px",
                        fontSize: "1.2rem",
                        boxShadow: "0 0 10px white",
                      }}
                      className="shopbtn"
                    >
                      Shop Now
                    </button>
                  </div>
                </div>
                <div className="col-md-6 text-center">
                  {/* <img
                    // src="https://purepng.com/public/uploads/large/purepng.com-iron-boxelectronicsiron-box-941524672132yxe4a.png"
                    className="img-fluid"
                    alt="Steam Iron Box"
                    style={{
                      maxWidth: "100%",
                      maxHeight: "450px",
                      height: "auto",
                    }}
                  /> */}
                </div>
              </div>
            </div>

            {/* Slide 2 */}
            <div className="carousel-item">
              <div
                className="row align-items-center justify-content-center px-3 px-md-5 carousel2"
                style={{ minHeight: "80vh" }}
              >
                <div className="col-md-6 mb-4 mb-md-0 p-5">
                  {/* <h1
                    className="fw-bold display-4 text-center"
                    style={{
                      // color: "maroon",
                      textShadow:
                        "0 0 5px white, 0 0 10px white, 0 0 15px white",
                    }}
                  >
                    Vacuum Table
                  </h1>
                  <p className="fs-4 text-center text-white">
                    Essential for industrial ironing systems.
                  </p> */}
                  {/* <div className="text-center mt-3">
                    <button
                      style={{
                        // backgroundColor: "maroon",
                        color: "white",
                        padding: "15px 40px",
                        border: "none",
                        borderRadius: "50px",
                        fontSize: "1.2rem",
                        boxShadow: "0 0 10px white",
                      }}
                      className="shopbtn"
                    >
                      Shop Now
                    </button>
                  </div> */}
                </div>
                <div className="col-md-6 text-center">
                  {/* <img
                    src="https://www.oshima.com.tw/archive/image/product1/images/OSHIMA-GarmentMachinery-OptionalPipe%2BIron-OPB159SI-1400x1400.png"
                    className="img-fluid"
                    alt="Vacuum Table"
                    style={{
                      maxWidth: "100%",
                      maxHeight: "450px",
                      height: "auto",
                    }}
                  /> */}
                  <h1
                    className="fw-bold display-4 text-center"
                    style={{
                      // color: "maroon",
                      textShadow:
                        "0 0 5px white, 0 0 10px white, 0 0 15px white",
                    }}
                  >
                    Vacuum Table
                  </h1>
                  <p className="fs-4 text-center text-white">
                    Essential for industrial ironing systems.
                  </p>
                  <button
                    style={{
                      // backgroundColor: "maroon",
                      color: "white",
                      padding: "15px 40px",
                      border: "none",
                      borderRadius: "50px",
                      fontSize: "1.2rem",
                      boxShadow: "0 0 10px white",
                    }}
                    className="shopbtn"
                  >
                    Shop Now
                  </button>
                </div>
              </div>
            </div>

            {/* Slide 3 */}
            <div className="carousel-item carousel3">
              <div
                className="row align-items-center justify-content-center px-3 px-md-5 "
                style={{ minHeight: "80vh" }}
              >
                <div className="col-md-6 mb-4 mb-md-0 p-5">
                  <h1
                    className="fw-bold display-4 text-center"
                    style={{
                      // color: "maroon",
                      textShadow:
                        "0 0 5px white, 0 0 10px white, 0 0 15px white",
                    }}
                  >
                    Boiler Generator
                  </h1>
                  <p className="fs-4 text-center text-white">
                    Reliable boiler solution for steam systems.
                  </p>
                  <div className="text-center mt-3">
                    <button
                      style={{
                        // backgroundColor: "maroon",
                        color: "white",
                        padding: "15px 40px",
                        border: "none",
                        borderRadius: "50px",
                        fontSize: "1.2rem",
                        boxShadow: "0 0 10px white",
                      }}
                      className="shopbtn"
                    >
                      Shop Now
                    </button>
                  </div>
                </div>
                <div className="col-md-6 text-center">
                  {/* <img
                    // src="https://www.zuhow-boiler.com/upload_files/productscate/47/remote-control-steam-boiler.png"
                    className="img-fluid"
                    alt="Boiler Generator"
                    style={{
                      maxWidth: "100%",
                      maxHeight: "450px",
                      height: "auto",
                    }}
                  /> */}
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExample"
            data-bs-slide="prev"
          >
            <span
              className="carousel-control-prev-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExample"
            data-bs-slide="next"
          >
            <span
              className="carousel-control-next-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>
      <div
        className="container-fluid py-5 content bg-light"
        // style={{ backgroundColor: " #fde9e9" }}
      >
        <div className="row align-items-center px-4">
          {/* Left: Text Content */}
          <div className="col-md-6 mb-5 mb-md-0" data-aos="fade-right">
            <h1 className="fw-bold display-4" style={{ color: "maroon" }}>
              VR Finishers
            </h1>
            <h2 className="fw-semibold mb-4 text-dark">
              Manufacturers & Exporters of Garment Finishing Equipments!
            </h2>

            <p className="text-muted fs-5 mb-3">
              We are a leading provider of garment finishing equipment in South
              India, offering Vacuum Ironing Tables, Steam Generators, Diesel
              Boilers, Stain Removing Machines, and Steam Iron Boxes.
            </p>
            <p className="text-muted fs-5">
              Our mission is to deliver performance-driven, durable, and
              reliable systems that support the textile industry with ease of
              use, simple maintenance, and long-term value.
            </p>

            <button className="btn fw-bold px-4 py-2 rounded-pill mt-4 hero-btn">
              Read More
            </button>
          </div>

          {/* Right: Image Content */}
          <div className="col-md-6 text-center" data-aos="fade-left">
            <img
              src={image1}
              alt="Garment Finishing Equipment"
              className="img-fluid hero-image"
            />
          </div>
        </div>
      </div>
      <OurProduct />
      {/* <div className="container-fluid  py-5  bg-light  ">
        <div className="container text-center ">
          <h2 className="fw-bold mb-5 " style={{ color: "maroon" }}>
            Why You Choose Us
          </h2>
          <div className="row g-4 ">
            <div className="col-md-3 col-sm-6 ">
              <div
                className="p-4 border rounded shadow-sm h-100 chooseus transition-shadow hover-shadow-lg"
                style={{ transition: "all 0.3s ease" }}
              >
                <Cpu size={40} className="mb-3 text-primary" />
                <h5 className="fw-bold ">Great Technology</h5>
              </div>
            </div>
            <div className="col-md-3 col-sm-6">
              <div
                className="p-4 border rounded shadow-sm h-100 chooseus transition-shadow hover-shadow-lg"
                style={{ transition: "all 0.3s ease" }}
              >
                <Users size={40} className="mb-3 text-success" />
                <h5 className="fw-bold">Experienced Engineers</h5>
              </div>
            </div>
            <div className="col-md-3 col-sm-6">
              <div
                className="p-4 border rounded shadow-sm h-100 chooseus transition-shadow hover-shadow-lg"
                style={{ transition: "all 0.3s ease" }}
              >
                <Truck size={40} className="mb-3 text-warning" />
                <h5 className="fw-bold">Delivery On Time</h5>
              </div>
            </div>
            <div className="col-md-3 col-sm-6">
              <div
                className="p-4 border rounded shadow-sm h-100 chooseus transition-shadow hover-shadow-lg"
                style={{ transition: "all 0.3s ease" }}
              >
                <BadgeCheck size={40} className="mb-3 text-danger" />
                <h5 className="fw-bold">Best Branding</h5>
              </div>
            </div>
          </div>
        </div>
      </div> */}
      <section className="why-choose-us text-white py-5">
        <div className="overlay">
          <div className="container">
            <h2 className="fw-bold mb-4 text-center" data-aos="zoom-in">
              Why You Choose Us
            </h2>
            <p className="lead text-center mb-5" data-aos="fade-right">
              We have facility to produce advance work various industrial
              applications based on specially developed technology. We are also
              ready to develop according to users' changing needs.
              Infrastructure related installation projects.
            </p>
            <p className="text-center mb-5" data-aos="fade-left">
              General repair & industrial machinery. Our team provides
              up-to-date, sustainable custom manufacturing solutions.
            </p>

            <div className="row text-center">
              {/* Row for icons */}
              <div className="col-md-3 mb-4">
                <i className="fas fa-cogs fa-3x mb-2"></i>
              </div>
              <div className="col-md-3 mb-4">
                <i className="fas fa-user-tie fa-3x mb-2"></i>
              </div>
              <div className="col-md-3 mb-4">
                <i className="fas fa-shipping-fast fa-3x mb-2"></i>
              </div>
              <div className="col-md-3 mb-4">
                <i className="fas fa-award fa-3x mb-2"></i>
              </div>

              {/* Row for names */}
              <div className="col-md-3 mb-4">
                <h5 className="fw-bold">Great Technology</h5>
              </div>
              <div className="col-md-3 mb-4">
                <h5 className="fw-bold">Experienced Engineers</h5>
              </div>
              <div className="col-md-3 mb-4">
                <h5 className="fw-bold">Delivery On Time</h5>
              </div>
              <div className="col-md-3 mb-4">
                <h5 className="fw-bold">Best Branding</h5>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
      <script>AOS.init();</script>
    </div>
  );
}
