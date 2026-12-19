import React from "react";
import { PageTitle } from "./ContentSections";
import {
  faLocationDot,
  faEnvelope,
  faPhone
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Contact = ({ className }) => {
  return (
    <>
      <PageTitle
        title={"Contact"}
        desc={
          "plans designed to fit your needs. Whether you need unlimited browsing, seamless streaming, or gaming at ultra-fast speeds, we have the perfect plan for you. Enjoy reliable connectivity, no hidden charges, and 24/7 customer support. Upgrade today and experience the fastest internet at the best price! 🚀"
        }
      />
      {/* <!-- Contact Section --> */}
      <section id="contact" className={`contact section ${className || ""}`}>
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row gy-4">
            <div className="col-lg-6 ">
              <div className="row gy-4">
                <div className="col-lg-12">
                  <div
                    className="info-item d-flex flex-column justify-content-center align-items-center"
                    data-aos="fade-up"
                    data-aos-delay="200"
                  >
                    <FontAwesomeIcon
                      icon={faLocationDot}
                      className="bi bi-geo-alt"
                      size="2x"
                    />

                    <h3>Address</h3>
                    <p>
                      133, Peshwa, 2nd Floor, Sinhgad Rd, near Chaitanya
                      Hospital, Pune, Maharashtra 411030
                    </p>
                  </div>
                </div>

                <div className="col-md-6">
                  <div
                    className="info-item d-flex flex-column justify-content-center align-items-center"
                    data-aos="fade-up"
                    data-aos-delay="300"
                  >
                    <FontAwesomeIcon
                      icon={faPhone}
                      className="bi bi-telephone"
                      size="2x"
                    />

                    <h3>Call Us</h3>
                    <p>+918983561502</p>
                  </div>
                </div>

                <div className="col-md-6">
                  <div
                    className="info-item d-flex flex-column justify-content-center align-items-center"
                    data-aos="fade-up"
                    data-aos-delay="400"
                  >
                    <FontAwesomeIcon
                      icon={faEnvelope}
                      className="bi bi-envelope"
                      size="2x"
                    />

                    <h3>Email Us</h3>
                    <p>infinitynet@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <form
                action="forms/contact.php"
                method="post"
                className="php-email-form"
                data-aos="fade-up"
                data-aos-delay="500"
              >
                <div className="row gy-4 pb-4">
                  <div className="col-md-6">
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="Your Name"
                      required=""
                    />
                  </div>

                  <div className="col-md-6 ">
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      placeholder="Your Email"
                      required=""
                    />
                  </div>

                  <div className="col-md-12">
                    <input
                      type="text"
                      className="form-control"
                      name="subject"
                      placeholder="Subject"
                      required=""
                    />
                  </div>

                  <div className="col-md-12">
                    <textarea
                      className="form-control"
                      name="message"
                      rows="4"
                      placeholder="Message"
                      required=""
                    ></textarea>
                  </div>

                  <div className="col-md-12 text-center">
                    <div className="loading">Loading</div>
                    <div className="error-message"></div>
                    <div className="sent-message">
                      Your message has been sent. Thank you!
                    </div>

                    <button type="submit">Send Message</button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
