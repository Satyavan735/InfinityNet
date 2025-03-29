import React from "react";
import {
  faEnvelope,
  faPhone,
  faAddressBook,
  faInstagram,
  faTwitter,
  faFacebook,
  faLinkedin,
  FontAwesomeIcon,
  faChevronRight
} from "../assets/js/icons";

const Footer = () => {
  return (
    <>
      <footer id="footer" className="footer dark-background">
        <div className="container footer-top">
          <div className="row gy-4">
            <div className="col-lg-4 col-md-6 footer-about">
              <a href="index.html" className="d-flex align-items-center">
                <img
                  src="/images/Infinity Net Main Logo Dark.svg"
                  alt="logo"
                  style={{
                    width: "10rem",
                    height: "auto",
                    marginBottom: "1rem",
                    marginLeft: 0
                  }}
                />
              </a>
              <div className="footer-contact pt-3">
                <p>
                  <FontAwesomeIcon icon={faAddressBook} />
                  &nbsp; 133, Peshwa, 2nd Floor, Sinhgad Rd,
                </p>
                <p>Near Chaitanya Hospital, Pune, Maharashtra 411030</p>
                <p className="mt-3">
                  <FontAwesomeIcon icon={faPhone} />
                  &nbsp;
                  <strong>Phone:</strong> <span>+918983561502</span>
                </p>
                <p>
                  <FontAwesomeIcon icon={faEnvelope} />
                  &nbsp;
                  <strong>Email:</strong> <span>infinitynet@gmail.com</span>
                </p>
              </div>
            </div>

            <div className="col-lg-2 col-md-3 footer-links">
              <h4>Useful Links</h4>
              <ul>
                <li>
                  <FontAwesomeIcon
                    className="bi bi-chevron-right"
                    icon={faChevronRight}
                  />
                  &nbsp;&nbsp;
                  <a href="#">Home</a>
                </li>
                <li>
                  <FontAwesomeIcon
                    className="bi bi-chevron-right"
                    icon={faChevronRight}
                  />
                  &nbsp;&nbsp;
                  <a href="#">About us</a>
                </li>
                <li>
                  <FontAwesomeIcon
                    className="bi bi-chevron-right"
                    icon={faChevronRight}
                  />
                  &nbsp;&nbsp;
                  <a href="#">Services</a>
                </li>
                <li>
                  <FontAwesomeIcon
                    className="bi bi-chevron-right"
                    icon={faChevronRight}
                  />
                  &nbsp;&nbsp;
                  <a href="#">Pricing</a>
                </li>
              </ul>
            </div>

            <div className="col-lg-2 col-md-3 footer-links">
              <h4>Our Services</h4>
              <ul>
                <li>
                  <FontAwesomeIcon
                    className="bi bi-chevron-right"
                    icon={faChevronRight}
                  />
                  &nbsp;&nbsp;
                  <a href="#">Internet Plans and Packages</a>
                </li>
                <li>
                  <FontAwesomeIcon
                    className="bi bi-chevron-right"
                    icon={faChevronRight}
                  />
                  &nbsp;&nbsp;
                  <a href="#">Network Coverage and Availability</a>
                </li>
                <li>
                  <FontAwesomeIcon
                    className="bi bi-chevron-right"
                    icon={faChevronRight}
                  />
                  &nbsp;&nbsp;
                  <a href="#">Wi-Fi and Router Services</a>
                </li>
                <li>
                  <FontAwesomeIcon
                    className="bi bi-chevron-right"
                    icon={faChevronRight}
                  />
                  &nbsp;&nbsp;
                  <a href="#">Billing & Payment Services</a>
                </li>
              </ul>
            </div>

            <div className="col-lg-4 col-md-12">
              <h4>Follow Us</h4>
              <p>You can follow us on for more updates</p>
              <div className="social-links d-flex">
                <a href="">
                  <FontAwesomeIcon
                    className="bi bi-twitter-x"
                    icon={faTwitter}
                  />
                </a>
                <a href="">
                  <FontAwesomeIcon
                    className="bi bi-facebook"
                    icon={faFacebook}
                  />
                </a>
                <a href="">
                  <FontAwesomeIcon
                    className="bi bi-instagram"
                    icon={faInstagram}
                  />
                </a>
                <a href="">
                  <FontAwesomeIcon
                    className="bi bi-linkedin"
                    icon={faLinkedin}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="container copyright text-center mt-4">
          <div className="credits">
            Designed by&nbsp;
            <a href="#">InfinityNet Team</a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
