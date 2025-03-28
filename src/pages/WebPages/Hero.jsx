import {
  faChevronRight,
  faChevronLeft,
  FontAwesomeIcon
} from "../../assets/js/icons";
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
                    Ut velit est quam dolor ad a aliquid qui aliquid. Sequi ea
                    ut et est quaerat sequi nihil ut aliquam. Occaecati alias
                    dolorem mollitia ut. Similique ea voluptatem. Esse
                    doloremque accusamus repellendus deleniti vel. Minus et
                    tempore modi architecto.
                  </p>
                  <a href="#about" className="btn-get-started">
                    Read More
                  </a>
                </div>
              </div>

              {/* Slide 2 */}
              <div className="carousel-item">
                <div className="carousel-container">
                  <h2>Lorem Ipsum Dolor</h2>
                  <p>
                    Ut velit est quam dolor ad a aliquid qui aliquid. Sequi ea
                    ut et est quaerat sequi nihil ut aliquam. Occaecati alias
                    dolorem mollitia ut. Similique ea voluptatem. Esse
                    doloremque accusamus repellendus deleniti vel. Minus et
                    tempore modi architecto.
                  </p>
                  <a href="#about" className="btn-get-started">
                    Read More
                  </a>
                </div>
              </div>

              {/* Slide 3 */}
              <div className="carousel-item">
                <div className="carousel-container">
                  <h2>Sequi ea ut et est quaerat</h2>
                  <p>
                    Ut velit est quam dolor ad a aliquid qui aliquid. Sequi ea
                    ut et est quaerat sequi nihil ut aliquam. Occaecati alias
                    dolorem mollitia ut. Similique ea voluptatem. Esse
                    doloremque accusamus repellendus deleniti vel. Minus et
                    tempore modi architecto.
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
