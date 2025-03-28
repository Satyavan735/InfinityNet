import React from "react";
import { NavLink } from "react-router-dom";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";

const tiers = [
  {
    title: "Basic Plan",
    price: "₹499/month",
    description: [
      "🚀 Speed: 50 Mbps",
      "🌐 Bandwidth: 100 GB",
      "🔗 Protocol: IPv4 / IPv6",
      "📡 Data Transfer Speed: 50 Mbps (Download) / 10 Mbps (Upload)",
      "📶 Type of Connectivity: Broadband",
      "🔌 Connection Type: Fiber / DSL",
      "🔧 Wire Type: Copper",
      "📡 Wire Code: CAT5",
      "🔑 Security Deposit: ₹500 (Refundable)",
      "📆 Contract: No contract, cancel anytime",
      "🎁 Extras: 24/7 Customer Support"
    ],
    buttonText: "Choose Basic",
    buttonVariant: "outlined",
    buttonColor: "primary"
  },
  {
    title: "Standard Plan",
    price: "₹899/month",
    description: [
      "🚀 Speed: 100 Mbps",
      "🌐 Bandwidth: 250 GB",
      "🔗 Protocol: IPv4 / IPv6",
      "📡 Data Transfer Speed: 100 Mbps (Download) / 30 Mbps (Upload)",
      "📶 Type of Connectivity: Fiber Broadband",
      "🔌 Connection Type: Fiber / Cable",
      "🔧 Wire Type: Fiber Optic",
      "📡 Wire Code: CAT6",
      "🔑 Security Deposit: ₹1,000 (Refundable)",
      "📆 Contract: 6-month minimum",
      "🎁 Extras: Free Router, Parental Control, 24/7 Support"
    ],
    buttonText: "Choose Standard",
    buttonVariant: "contained",
    buttonColor: "secondary"
  },
  {
    title: "Premium Plan",
    price: "₹1,499/month",
    description: [
      "🚀 Speed: 200 Mbps",
      "🌐 Bandwidth: Unlimited",
      "🔗 Protocol: IPv4 / IPv6",
      "📡 Data Transfer Speed: 200 Mbps (Download) / 75 Mbps (Upload)",
      "📶 Type of Connectivity: High-Speed Fiber",
      "🔌 Connection Type: Fiber",
      "🔧 Wire Type: Fiber Optic",
      "📡 Wire Code: CAT6a",
      "🔑 Security Deposit: ₹2,000 (Refundable)",
      "📆 Contract: 12-month minimum",
      "🎁 Extras: Free Router, Static IP, Dedicated Support"
    ],
    buttonText: "Choose Premium",
    buttonVariant: "contained",
    buttonColor: "secondary"
  },
  {
    title: "Business Plan",
    price: "₹2,499/month",
    description: [
      "🚀 Speed: 500 Mbps",
      "🌐 Bandwidth: Unlimited",
      "🔗 Protocol: IPv6 / Static IP",
      "📡 Data Transfer Speed: 500 Mbps (Download) / 150 Mbps (Upload)",
      "📶 Type of Connectivity: Business-Grade Fiber",
      "🔌 Connection Type: Fiber",
      "🔧 Wire Type: Fiber Optic",
      "📡 Wire Code: CAT7",
      "🔑 Security Deposit: ₹3,000 (Refundable)",
      "📆 Contract: 12-month minimum",
      "🎁 Extras: Dedicated Support, Business-Grade Router, No Throttling"
    ],
    buttonText: "Choose Business",
    buttonVariant: "contained",
    buttonColor: "primary"
  },
  {
    title: "Ultra Plan",
    price: "₹3,999/month",
    description: [
      "🚀 Speed: 750 Mbps",
      "🌐 Bandwidth: Unlimited",
      "🔗 Protocol: IPv6 / Static IP",
      "📡 Data Transfer Speed: 750 Mbps (Download) / 250 Mbps (Upload)",
      "📶 Type of Connectivity: Enterprise Fiber",
      "🔌 Connection Type: Dedicated Leased Line",
      "🔧 Wire Type: Fiber Optic",
      "📡 Wire Code: CAT7a",
      "🔑 Security Deposit: ₹5,000 (Refundable)",
      "📆 Contract: 12-month minimum",
      "🎁 Extras: Dedicated Support, Business-Grade Router, VPN Support"
    ],
    buttonText: "Choose Ultra",
    buttonVariant: "contained",
    buttonColor: "secondary"
  },
  {
    title: "Gigabit Plan",
    price: "₹5,999/month",
    description: [
      "🚀 Speed: 1 Gbps",
      "🌐 Bandwidth: Unlimited",
      "🔗 Protocol: IPv6 / Static IP",
      "📡 Data Transfer Speed: 1 Gbps (Download) / 500 Mbps (Upload)",
      "📶 Type of Connectivity: Corporate-Grade Fiber",
      "🔌 Connection Type: Dedicated Leased Line",
      "🔧 Wire Type: Fiber Optic",
      "📡 Wire Code: CAT8",
      "🔑 Security Deposit: ₹10,000 (Refundable)",
      "📆 Contract: 24-month minimum",
      "🎁 Extras: Dedicated Support, Enterprise Router, DDoS Protection"
    ],
    buttonText: "Choose Gigabit",
    buttonVariant: "contained",
    buttonColor: "primary"
  }
];

export const PageTitle = ({ title, desc }) => {
  return (
    <>
      <div className="page-title dark-background">
        <div className="container position-relative">
          <h1>{title}</h1>
          <p>{desc}</p>
          <nav className="breadcrumbs">
            <ol>
              <li>
                <NavLink to="/" className="active">
                  Home
                </NavLink>
              </li>
              <li className="current">{title}</li>
            </ol>
          </nav>
        </div>
      </div>
    </>
  );
};

export const SectionTitle = ({ title }) => {
  //  <!-- Section Title -->
  return (
    <div className="container section-title  section-padding">
      <h2>{title}</h2>
    </div>
  );
};
export const ServicesContent = ({ className }) => {
  return (
    <>
      {/* <!-- Featured Services Section -->section-padding */}
      <section
        id="featured-services"
        className={`featured-services section  ${className || ""}`}
      >
        <div className="container">
          <div className="row gy-4">
            <div
              className="col-lg-3 col-md-6"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="service-item item-cyan position-relative">
                <div className="icon">
                  <i className="bi bi-activity"></i>
                </div>
                <a href="service-details.html" className="stretched-link">
                  <h3>Nesciunt Mete</h3>
                </a>
                <p>
                  Provident nihil minus qui consequatur non omnis maiores. Eos
                  accusantium minus dolores iure perferendis tempore et
                  consequatur.
                </p>
              </div>
            </div>

            <div
              className="col-lg-3 col-md-6"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div className="service-item item-orange position-relative">
                <div className="icon">
                  <i className="bi bi-broadcast"></i>
                </div>
                <a href="service-details.html" className="stretched-link">
                  <h3>Eosle Commodi</h3>
                </a>
                <p>
                  Ut autem aut autem non a. Sint sint sit facilis nam iusto
                  sint. Libero corrupti neque eum hic non ut nesciunt dolorem.
                </p>
              </div>
            </div>

            <div
              className="col-lg-3 col-md-6"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div className="service-item item-teal position-relative">
                <div className="icon">
                  <i className="bi bi-easel"></i>
                </div>
                <a href="service-details.html" className="stretched-link">
                  <h3>Ledo Markt</h3>
                </a>
                <p>
                  Ut excepturi voluptatem nisi sed. Quidem fuga consequatur.
                  Minus ea aut. Vel qui id voluptas adipisci eos earum corrupti.
                </p>
              </div>
            </div>

            <div
              className="col-lg-3 col-md-6"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <div className="service-item item-red position-relative">
                <div className="icon">
                  <i className="bi bi-bounding-box-circles"></i>
                </div>
                <a href="service-details.html" className="stretched-link">
                  <h3>Asperiores Commodit</h3>
                </a>
                <p>
                  Non et temporibus minus omnis sed dolor esse consequatur.
                  Cupiditate sed error ea fuga sit provident adipisci neque.
                </p>
                <a href="service-details.html" className="stretched-link"></a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export const AboutUsContent = ({ className }) => {
  return (
    <>
      {/* <!-- About Section --> */}
      <section
        id="about"
        className={`about section light-background   ${className || ""} `}
      >
        <div className="container">
          <div className="row gy-4">
            <div
              className="col-lg-5 position-relative align-self-start animate__delay-1s"
              data-aos="fade-up"
            >
              <img src="/images/AboutUs.svg" className="img-fluid" alt="" />
            </div>
            <div
              className="col-lg-6 content mt-3 m-lg-5 animate__delay-2s"
              data-aos="fade-up"
            >
              <h3>
                Voluptatem dignissimos provident quasi corporis voluptates sit
                assumenda.
              </h3>
              <p className="fst-italic">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <ul>
                <li>
                  <i className="bi bi-check2-all"></i>{" "}
                  <span>
                    Ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </span>
                </li>
                <li>
                  <i className="bi bi-check2-all"></i>{" "}
                  <span>
                    Duis aute irure dolor in reprehenderit in voluptate velit.
                  </span>
                </li>
                <li>
                  <i className="bi bi-check2-all"></i>{" "}
                  <span>
                    Ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    Duis aute irure dolor in reprehenderit in voluptate trideta
                    storacalaperda mastiro dolore eu fugiat nulla pariatur.
                  </span>
                </li>
              </ul>
              <p>
                Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis
                aute irure dolor in reprehenderit in voluptate velit esse cillum
                dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                cupidatat non proident
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export const FeaturesContent = ({ className }) => {
  return (
    <>
      {/* <!-- Features Section --> */}
      <section
        id="features"
        className={`features section animate__animated animate__fadeInUp  ${
          className || ""
        }`}
      >
        <div className="container">
          <div className="row gy-4 align-items-center features-item">
            <div
              className="col-md-5 d-flex align-items-center animate__delay-1s"
              data-aos="zoom-out"
              data-aos-delay="100"
            >
              <img
                src="/images/Customersupport.svg"
                className="img-fluid"
                alt=""
              />
            </div>
            <div
              className="col-md-7 animate__delay-1s "
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <h3>
                Voluptatem dignissimos provident quasi corporis voluptates sit
                assumenda.
              </h3>
              <p className="fst-italic">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <ul>
                <li>
                  <i className="bi bi-check"></i>
                  <span>
                    {" "}
                    Ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </span>
                </li>
                <li>
                  <i className="bi bi-check"></i>{" "}
                  <span>
                    Duis aute irure dolor in reprehenderit in voluptate velit.
                  </span>
                </li>
                <li>
                  <i className="bi bi-check"></i>{" "}
                  <span>Ullam est qui quos consequatur eos accusamus.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="row gy-4 align-items-center features-item">
            <div
              className="col-md-5 order-1 order-md-2 d-flex align-items-center animate__delay-2s "
              data-aos="zoom-out"
              data-aos-delay="200"
            >
              <img src="/images/Pricing.svg" className="img-fluid" alt="" />
            </div>
            <div
              className="col-md-7 order-2 order-md-1 "
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <h3>Corporis temporibus maiores provident</h3>
              <p className="fst-italic">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <p>
                Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis
                aute irure dolor in reprehenderit in voluptate velit esse cillum
                dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                cupidatat non proident, sunt in culpa qui officia deserunt
                mollit anim id est laborum
              </p>
            </div>
          </div>

          <div className="row gy-4 align-items-center features-item">
            <div
              className="col-md-5 d-flex align-items-center "
              data-aos="zoom-out"
            >
              <img
                src="/images/ConnectionIssue.svg"
                className="img-fluid"
                alt=""
              />
            </div>
            <div className="col-md-7" data-aos="fade-up ">
              <h3>
                Sunt consequatur ad ut est nulla consectetur reiciendis animi
                voluptas
              </h3>
              <p>
                Cupiditate placeat cupiditate placeat est ipsam culpa. Delectus
                quia minima quod. Sunt saepe odit aut quia voluptatem hic
                voluptas dolor doloremque.
              </p>
              <ul>
                <li>
                  <i className="bi bi-check"></i>{" "}
                  <span>
                    Ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </span>
                </li>
                <li>
                  <i className="bi bi-check"></i>
                  <span>
                    {" "}
                    Duis aute irure dolor in reprehenderit in voluptate velit.
                  </span>
                </li>
                <li>
                  <i className="bi bi-check"></i>{" "}
                  <span>
                    Facilis ut et voluptatem aperiam. Autem soluta ad fugiat
                  </span>
                  .
                </li>
              </ul>
            </div>
          </div>

          <div className="row gy-4 align-items-center features-item">
            <div
              className="col-md-5 order-1 order-md-2 d-flex align-items-center "
              data-aos="zoom-out"
            >
              <img src="/images/SpeedTest.svg" className="img-fluid" alt="" />
            </div>
            <div className="col-md-7 order-2 order-md-1 " data-aos="fade-up ">
              <h3>
                Quas et necessitatibus eaque impedit ipsum animi consequatur
                incidunt in
              </h3>
              <p className="fst-italic">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <p>
                Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis
                aute irure dolor in reprehenderit in voluptate velit esse cillum
                dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                cupidatat non proident, sunt in culpa qui officia deserunt
                mollit anim id est laborum
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export const Pricing = () => {
  return (
    <>
      <Container
        id="pricing"
        sx={{
          pt: { xs: 4, sm: 12 },
          pb: { xs: 8, sm: 16 },
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: { xs: 3, sm: 6 }
        }}
      >
        <Box
          sx={{
            width: { sm: "100%", md: "60%" },
            textAlign: { sm: "left", md: "center" }
          }}
        >
          <Typography
            component="h2"
            variant="h4"
            gutterBottom
            sx={{ color: "text.primary" }}
          >
            Internet Plans
          </Typography>
          <Typography variant="body1" sx={{ color: "text.secondary" }}>
            Choose the best internet plan that suits your needs. We offer
            high-speed internet with reliable customer support.
          </Typography>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)"
            },
            gap: 3, // This sets spacing between columns and rows
            rowGap: 5, // Add extra spacing between rows
            width: "100%"
          }}
        >
          {tiers.map((tier) => (
            <Card
              key={tier.title}
              sx={{
                p: 2,
                flexGrow: 1,
                display: "flex",
                flexDirection: "column",
                gap: 2,
                ...((tier.title === "Standard Plan" ||
                  tier.title === "Ultra Plan") && {
                  background:
                    "radial-gradient(circle at 50% 0%, hsl(220, 20%, 35%), hsl(220, 30%, 6%))",
                  boxShadow: "0 8px 12px hsla(220, 20%, 42%, 0.2)",
                  color: "white"
                })
              }}
            >
              <CardContent>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between", // Ensures proper spacing
                    alignItems: "center", // Keeps them aligned on the same line
                    width: "100%" // Ensures full width usage
                  }}
                >
                  <Typography component="h3" variant="h6">
                    {tier.title}
                  </Typography>
                  {(tier.title === "Standard Plan" ||
                    tier.title === "Ultra Plan") && (
                    <Chip
                      icon={<AutoAwesomeIcon />}
                      label="Recommended"
                      sx={{
                        backgroundColor: "#FFD700",
                        color: "black"
                      }}
                    />
                  )}
                </Box>
                <Typography component="h3" variant="h3" mt="10px">
                  {tier.price}
                </Typography>
                <Typography component="h3" variant="h6">
                  per month
                </Typography>
                <Divider sx={{ my: 2, opacity: 0.8, borderColor: "divider" }} />

                {[
                  "Speed",
                  "Bandwidth",
                  "Data Transfer Speed",
                  "Connection Type",
                  "Wire Type",
                  "Wire Code",
                  "Security Deposit"
                ].map((factor) => (
                  <Box
                    key={factor}
                    sx={{
                      py: 1,
                      display: "flex",
                      gap: 1.5,
                      alignItems: "center"
                    }}
                  >
                    <CheckCircleRoundedIcon
                      sx={{
                        width: 20,
                        color:
                          tier.title === "Standard Plan" ||
                          tier.title === "Ultra Plan"
                            ? "primary.light"
                            : "primary.main"
                      }}
                    />
                    <Typography variant="subtitle2" component="span">
                      {factor}:{" "}
                      <strong>
                        {tier.description
                          .find((item) => item.includes(factor + ":"))
                          ?.split(": ")[1] ?? "N/A"}
                      </strong>
                    </Typography>
                  </Box>
                ))}
              </CardContent>
              <CardActions>
                <Button
                  fullWidth
                  variant={
                    tier.title === "Standard Plan" ||
                    tier.title === "Ultra Plan"
                      ? "outlined"
                      : tier.buttonVariant
                  }
                  color={tier.buttonColor}
                  sx={{
                    textTransform: "uppercase",
                    backgroundColor:
                      tier.title === "Standard Plan" ||
                      tier.title === "Ultra Plan"
                        ? "transparent"
                        : "primary.main",
                    border:
                      tier.title === "Standard Plan" ||
                      tier.title === "Ultra Plan"
                        ? "2px solid #68a4c4"
                        : "none",
                    color:
                      tier.title === "Standard Plan" ||
                      tier.title === "Ultra Plan"
                        ? "#68a4c4"
                        : "white",
                    "&:hover": {
                      backgroundColor:
                        tier.title === "Standard Plan" ||
                        tier.title === "Ultra Plan"
                          ? "#68a4c4"
                          : "#021123",
                      color: "white"
                    }
                  }}
                >
                  {tier.buttonText}
                </Button>
              </CardActions>
            </Card>
          ))}
        </Box>
      </Container>
    </>
  );
};
