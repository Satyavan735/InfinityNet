import {
  faChevronRight,
  faChevronLeft,
  FontAwesomeIcon
} from "../assets/js/icons";
import React from "react";

const Hero = () => {
  return (
    <>
      {/* Hero Section */}
      <section id="hero" className="hero section dark-background">
        <div
          id="hero-carousel"
          className="carousel slide carousel-fade"
          data-bs-ride="carousel"
          data-bs-interval="6000"
          data-bs-pause="false"
        >
          {/* Carousel Indicators */}
          <ol className="carousel-indicators">
            <li
              data-bs-target="#hero-carousel"
              data-bs-slide-to="0"
              className="active"
            ></li>
            <li data-bs-target="#hero-carousel" data-bs-slide-to="1"></li>
            <li data-bs-target="#hero-carousel" data-bs-slide-to="2"></li>
          </ol>

          <div className="container position-relative">
            <div className="carousel-inner">
              {/* Slide 1 */}
              <div className="carousel-item active">
                <div className="carousel-container">
                  <h2>Welcome to InfinityNet </h2>

                  <p>
                    Experience the power of seamless connectivity with
                    InfinityNet! We are committed to delivering fast, reliable,
                    and flexible internet to keep you connected effortlessly.
                    Whether you're working, streaming, or gaming, enjoy
                    ultra-fast speeds with the ability to boost your speed
                    instantly whenever you need it. Welcome to a world of
                    limitless possibilities! 🚀
                  </p>
                  <a href="#about" className="btn-get-started">
                    Read More
                  </a>
                </div>
              </div>

              {/* Slide 2 */}
              <div className="carousel-item">
                <div className="carousel-container">
                  <h2>Uninterrupted Connectivity, Anytime You Need It!</h2>
                  <p>
                    Stay connected without limits with InfinityNet’s
                    ultra-reliable network. Whether you're working on important
                    projects, streaming in 4K, or gaming with friends, our
                    high-speed, low-latency internet ensures a smooth and stable
                    connection at all times. No more dropped connections or slow
                    speeds—just seamless browsing, streaming, and gaming
                    whenever you need it!
                  </p>
                  <a href="#about" className="btn-get-started">
                    Read More
                  </a>
                </div>
              </div>

              {/* Slide 3 */}
              <div className="carousel-item">
                <div className="carousel-container">
                  <h2>Speed On Demand – Boost Instantly!</h2>
                  <p>
                    Need an extra burst of speed? With InfinityNet, you can
                    boost your internet speed instantly whenever you need it.
                    Whether you're downloading large files, hosting a virtual
                    meeting, or enjoying high-performance gaming, our flexible
                    plans allow you to upgrade in real time for the ultimate
                    internet experience. Stay ahead, stay connected! 🚀
                  </p>
                  <a href="#about" className="btn-get-started">
                    Read More
                  </a>
                </div>
              </div>
            </div>

            {/* Carousel Controls */}
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#hero-carousel"
              data-bs-slide="prev"
            >
              <FontAwesomeIcon
                icon={faChevronLeft}
                className="carousel-control-prev-icon"
                aria-hidden="true"
              />
            </button>

            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#hero-carousel"
              data-bs-slide="next"
            >
              <FontAwesomeIcon
                icon={faChevronRight}
                className="carousel-control-next-icon"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
