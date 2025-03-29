import React from "react";
import { PageTitle, ServicesContent } from "./ContentSections";

const Services = () => {
  return (
    <>
      <PageTitle
        title={"Service Details"}
        desc={
          "plans designed to fit your needs. Whether you need unlimited browsing, seamless streaming, or gaming at ultra-fast speeds, we have the perfect plan for you. Enjoy reliable connectivity, no hidden charges, and 24/7 customer support. "
        }
      />
      <ServicesContent className="section-padding" />
      {/* <!-- Services Section --> */}
      <section
        id="services"
        class="services section animate__animated animate__fadeInUp section-padding"
      >
        <div class="container" data-aos="fade-up" data-aos-delay="100">
          <div class="row gy-4">
            <div class="col-lg-6" data-aos="zoom-in" data-aos-delay="200">
              <div class="service-item position-relative">
                <div class="img">
                  <img src="/images/services-1.jpg" class="img-fluid" alt="" />
                </div>
                <div class="details">
                  <a href="service-details.html" class="stretched-link">
                    <h3>Flexible Internet Plans Tailored for You!</h3>
                  </a>
                  <p>
                    At InfinityNet, we offer a wide range of high-speed internet
                    plans designed to meet your specific needs. Whether you’re
                    looking for a fiber-optic connection for blazing-fast
                    speeds, a budget-friendly prepaid plan, or a postpaid
                    package with unlimited data, we have the perfect option for
                    you. Choose from broadband, mobile data, fiber, and DSL
                    plans, all with flexible pricing and reliable performance.
                    No matter your usage—streaming, gaming, remote work, or
                    everyday browsing—InfinityNet ensures seamless,
                    uninterrupted connectivity to keep you online without
                    limits! 🚀
                  </p>
                </div>
              </div>
            </div>

            <div class="col-lg-6" data-aos="zoom-in" data-aos-delay="300">
              <div class="service-item position-relative">
                <div class="img">
                  <img src="/images/services-2.jpg" class="img-fluid" alt="" />
                </div>
                <div class="details">
                  <a href="service-details.html" class="stretched-link">
                    <h3>Expanding Connectivity – Check Our Network Coverage</h3>
                  </a>
                  <p>
                    InfinityNet brings fast and reliable internet to communities
                    far and wide. Our network spans multiple regions, offering
                    4G, 5G, and fiber-optic connectivity for seamless browsing,
                    streaming, and gaming. Use our coverage map and availability
                    checker to see if InfinityNet is in your area and stay
                    updated as we continue to expand. Whether you're in the city
                    or a remote location, we are committed to keeping you
                    connected without limits! 🌍🚀
                  </p>
                </div>
              </div>
            </div>

            <div class="col-lg-6" data-aos="zoom-in" data-aos-delay="400">
              <div class="service-item position-relative">
                <div class="img">
                  <img src="/images/services-3.jpg" class="img-fluid" alt="" />
                </div>
                <div class="details">
                  <a href="service-details.html" class="stretched-link">
                    <h3>
                      Seamless Wi-Fi & Router Solutions for Your Home and Office
                    </h3>
                  </a>
                  <p>
                    Get the best Wi-Fi experience with InfinityNet’s
                    high-performance routers and modems. Whether you need a
                    router for rent or purchase, we provide top-tier devices to
                    ensure fast, stable, and wide-range connectivity. Our expert
                    team offers professional installation and configuration
                    support, making it easy to set up a secure and efficient
                    home or office network. Enjoy lag-free browsing, streaming,
                    and gaming with the right Wi-Fi solution tailored to your
                    needs! 📶🚀
                  </p>
                </div>
              </div>
            </div>

            <div class="col-lg-6" data-aos="zoom-in" data-aos-delay="500">
              <div class="service-item position-relative">
                <div class="img">
                  <img src="/images/services-4.jpg" class="img-fluid" alt="" />
                </div>
                <div class="details">
                  <a href="service-details.html" class="stretched-link">
                    <h3>Hassle-Free Billing & Secure Payment Options</h3>
                  </a>
                  <p>
                    Managing your InfinityNet subscription is easier than ever
                    with our convenient billing and payment services. Pay your
                    bills online with ease using a variety of secure payment
                    methods, including credit/debit cards, PayPal, bank
                    transfers, and more. Set up auto-renewal to ensure
                    uninterrupted service without the hassle of manual payments.
                    With our flexible and secure payment system, staying
                    connected has never been more convenient! 💳💡
                  </p>
                  <a href="service-details.html" class="stretched-link"></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
