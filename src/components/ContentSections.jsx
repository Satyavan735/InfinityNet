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
import Typography from "@mui/material/Typography";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faReceipt,
  faTags,
  faTowerCell,
  faWifi
} from "@fortawesome/free-solid-svg-icons";

// const tiers = [
//   {
//     title: "Basic Plan",
//     price: "₹499/month",
//     description: [
//       "🚀 Speed: 50 Mbps",
//       "🌐 Bandwidth: 100 GB",
//       "🔗 Protocol: IPv4 / IPv6",
//       "📡 Data Transfer Speed: 50 Mbps (Download) / 10 Mbps (Upload)",
//       "📶 Type of Connectivity: Broadband",
//       "🔌 Connection Type: Fiber / DSL",
//       "🔧 Wire Type: Copper",
//       "📡 Wire Code: CAT5",
//       "🔑 Security Deposit: ₹500 (Refundable)",
//       "📆 Contract: No contract, cancel anytime",
//       "🎁 Extras: 24/7 Customer Support"
//     ],
//     buttonText: "Choose Basic",
//     buttonVariant: "outlined",
//     buttonColor: "primary"
//   },
//   {
//     title: "Standard Plan",
//     price: "₹899/month",
//     description: [
//       "🚀 Speed: 100 Mbps",
//       "🌐 Bandwidth: 250 GB",
//       "🔗 Protocol: IPv4 / IPv6",
//       "📡 Data Transfer Speed: 100 Mbps (Download) / 30 Mbps (Upload)",
//       "📶 Type of Connectivity: Fiber Broadband",
//       "🔌 Connection Type: Fiber / Cable",
//       "🔧 Wire Type: Fiber Optic",
//       "📡 Wire Code: CAT6",
//       "🔑 Security Deposit: ₹1,000 (Refundable)",
//       "📆 Contract: 6-month minimum",
//       "🎁 Extras: Free Router, Parental Control, 24/7 Support"
//     ],
//     buttonText: "Choose Standard",
//     buttonVariant: "contained",
//     buttonColor: "secondary"
//   },
//   {
//     title: "Premium Plan",
//     price: "₹1,499/month",
//     description: [
//       "🚀 Speed: 200 Mbps",
//       "🌐 Bandwidth: Unlimited",
//       "🔗 Protocol: IPv4 / IPv6",
//       "📡 Data Transfer Speed: 200 Mbps (Download) / 75 Mbps (Upload)",
//       "📶 Type of Connectivity: High-Speed Fiber",
//       "🔌 Connection Type: Fiber",
//       "🔧 Wire Type: Fiber Optic",
//       "📡 Wire Code: CAT6a",
//       "🔑 Security Deposit: ₹2,000 (Refundable)",
//       "📆 Contract: 12-month minimum",
//       "🎁 Extras: Free Router, Static IP, Dedicated Support"
//     ],
//     buttonText: "Choose Premium",
//     buttonVariant: "contained",
//     buttonColor: "secondary"
//   },
//   {
//     title: "Business Plan",
//     price: "₹2,499/month",
//     description: [
//       "🚀 Speed: 500 Mbps",
//       "🌐 Bandwidth: Unlimited",
//       "🔗 Protocol: IPv6 / Static IP",
//       "📡 Data Transfer Speed: 500 Mbps (Download) / 150 Mbps (Upload)",
//       "📶 Type of Connectivity: Business-Grade Fiber",
//       "🔌 Connection Type: Fiber",
//       "🔧 Wire Type: Fiber Optic",
//       "📡 Wire Code: CAT7",
//       "🔑 Security Deposit: ₹3,000 (Refundable)",
//       "📆 Contract: 12-month minimum",
//       "🎁 Extras: Dedicated Support, Business-Grade Router, No Throttling"
//     ],
//     buttonText: "Choose Business",
//     buttonVariant: "contained",
//     buttonColor: "primary"
//   },
//   {
//     title: "Ultra Plan",
//     price: "₹3,999/month",
//     description: [
//       "🚀 Speed: 750 Mbps",
//       "🌐 Bandwidth: Unlimited",
//       "🔗 Protocol: IPv6 / Static IP",
//       "📡 Data Transfer Speed: 750 Mbps (Download) / 250 Mbps (Upload)",
//       "📶 Type of Connectivity: Enterprise Fiber",
//       "🔌 Connection Type: Dedicated Leased Line",
//       "🔧 Wire Type: Fiber Optic",
//       "📡 Wire Code: CAT7a",
//       "🔑 Security Deposit: ₹5,000 (Refundable)",
//       "📆 Contract: 12-month minimum",
//       "🎁 Extras: Dedicated Support, Business-Grade Router, VPN Support"
//     ],
//     buttonText: "Choose Ultra",
//     buttonVariant: "contained",
//     buttonColor: "secondary"
//   },
//   {
//     title: "Gigabit Plan",
//     price: "₹5,999/month",
//     description: [
//       "🚀 Speed: 1 Gbps",
//       "🌐 Bandwidth: Unlimited",
//       "🔗 Protocol: IPv6 / Static IP",
//       "📡 Data Transfer Speed: 1 Gbps (Download) / 500 Mbps (Upload)",
//       "📶 Type of Connectivity: Corporate-Grade Fiber",
//       "🔌 Connection Type: Dedicated Leased Line",
//       "🔧 Wire Type: Fiber Optic",
//       "📡 Wire Code: CAT8",
//       "🔑 Security Deposit: ₹10,000 (Refundable)",
//       "📆 Contract: 24-month minimum",
//       "🎁 Extras: Dedicated Support, Enterprise Router, DDoS Protection"
//     ],
//     buttonText: "Choose Gigabit",
//     buttonVariant: "contained",
//     buttonColor: "primary"
//   }
// ];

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
                  <FontAwesomeIcon
                    style={{ fontSize: "28px", color: "#000" }} // Adjust size as needed
                    icon={faTags}
                  />
                </div>
                <a href="service-details.html" className="stretched-link">
                  <h3>Internet Plans and Packages</h3>
                </a>
                <p>
                  Various broadband and mobile data plans with different speeds,
                  data limits, and pricing. Options include prepaid, postpaid,
                  fiber, DSL.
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
                  <FontAwesomeIcon
                    style={{ fontSize: "28px", color: "#000" }} // Adjust size as needed
                    icon={faTowerCell}
                  />
                </div>
                <a href="service-details.html" className="stretched-link">
                  <h3>Network Coverage and Availability</h3>
                </a>
                <p>
                  Information on service availability in specific regions. Maps
                  or tools to check 4G, 5G, or fiber-optic network coverage.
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
                  <FontAwesomeIcon
                    style={{ fontSize: "28px", color: "#000" }} // Adjust size as needed
                    icon={faWifi}
                  />
                </div>
                <a href="service-details.html" className="stretched-link">
                  <h3>Wi-Fi and Router Services</h3>
                </a>
                <p>
                  Rental or purchase of routers and modems. Installation and
                  configuration support for home networks.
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
                  <FontAwesomeIcon
                    style={{ fontSize: "28px", color: "#000" }} // Adjust size as needed
                    icon={faReceipt}
                  />
                </div>
                <a href="service-details.html" className="stretched-link">
                  <h3>Billing & Payment Services</h3>
                </a>
                <p>
                  Online bill payments and auto-renewal options. Flexible
                  payment methods (credit card, PayPal, bank transfer, etc.).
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
              <h3>About Us - InfinityNet</h3>
              <p className="fst-italic">
                At InfinityNet, we believe that fast, reliable, and affordable
                internet should be accessible to everyone. We are committed to
                providing seamless connectivity with flexible internet plans
                that cater to the diverse needs of our customers. Whether you
                need high-speed internet for work, entertainment, or gaming, we
                have the perfect plan for you.
              </p>
              <ul>
                <li>
                  <i className="bi bi-check2-all"></i>{" "}
                  <span>
                    Who We Are InfinityNet is built on a foundation of
                    innovation and customer satisfaction. We strive to bridge
                    the digital divide by offering high-speed, secure, and
                    stable internet to homes, businesses, and enterprises.
                    Whether you need internet for remote work, streaming,
                    gaming, or smart home devices, we ensure uninterrupted
                    access to the digital world.
                  </span>
                </li>
                <li>
                  <i className="bi bi-check2-all"></i>{" "}
                  <span>
                    What We Offer Reliable High-Speed Internet – Enjoy
                    lightning-fast browsing, streaming, and gaming with our
                    advanced fiber-optic and wireless network solutions.
                    Flexible Internet Plans – Choose from a range of affordable
                    plans customized to suit individual users, families, and
                    businesses.
                  </span>
                </li>
                <li>
                  <i className="bi bi-check2-all"></i>{" "}
                  <span>
                    Advanced Security – Our network infrastructure is built with
                    the latest security protocols to protect your data and
                    privacy. 24/7 Customer Support – Our dedicated support team
                    is always available to assist you with any connectivity
                    issues or inquiries.
                  </span>
                </li>
              </ul>
              <p>
                Our Mission To empower communities and businesses with
                cutting-edge internet solutions that enhance digital
                experiences, drive productivity, and unlock new opportunities in
                the ever-evolving digital landscape. Our Vision To become a
                trusted leader in the internet service industry, bringing
                next-generation connectivity solutions to every home and
                business, ensuring that no one is left behind in the digital
                revolution.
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
              <h3>Customer Support</h3>
              <p className="fst-italic">
                Redefines user assistance by offering a seamless, AI-driven, and
                omnichannel support experience. Leveraging 24/7 AI chatbots for
                instant troubleshooting, predictive analytics to preemptively
                resolve issues, and a team of specialized human agents for
                complex cases, InfinityNet ensures rapid response times and
                minimal downtime. Customers can access support via multiple
                touchpoints—including live chat, voice calls, video assistance,
                and in-app messaging—while an integrated ticketing system tracks
                and escalates issues in real time.
              </p>
              <ul>
                <li>
                  <i className="bi bi-check"></i>
                  <span>
                    Personalized service tiers, from basic self-help guides to
                    premium dedicated account managers, cater to diverse needs,
                    ensuring every user receives tailored, efficient, and
                    proactive support. This approach not only enhances
                    satisfaction but also transforms customer service into a
                    dynamic, value-added feature of InfinityNet’s offerings.{" "}
                  </span>
                </li>
                <li>
                  <i className="bi bi-check"></i> <span></span>
                </li>
                <li>
                  <i className="bi bi-check"></i> <span></span>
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
              <h3>Reasonable Pricing</h3>
              <p className="fst-italic">
                Ensures affordability without compromising quality by offering
                transparent, flexible, and value-driven internet plans. Unlike
                traditional ISPs with rigid pricing tiers, InfinityNet adopts a
                dynamic model where customers pay based on actual usage, with
                scalable options ranging from budget-friendly basic speeds to
                premium high-performance bandwidth.
              </p>
              <p>
                Introductory discounts, no hidden fees, and customizable bundles
                (such as pay-as-you-go or family-sharing plans) cater to diverse
                budgets, while loyalty rewards and referral incentives further
                enhance cost efficiency. By leveraging smart network
                optimization and infrastructure efficiencies, InfinityNet
                delivers high-speed connectivity at competitive rates, making
                reliable internet access accessible to all—whether for casual
                browsing, remote work, or data-intensive applications. This
                customer-centric approach prioritizes fairness, ensuring users
                get the best possible service at a price that aligns with their
                needs.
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
              <h3>Connectivity Restored – Enjoy Seamless Internet Again!</h3>
              <p></p>
              <ul>
                <li>
                  <i className="bi bi-check"></i>{" "}
                  <span>
                    We are happy to inform you that the recent connectivity
                    issue has been successfully resolved. Our technical team
                    worked swiftly to identify and fix the problem, ensuring
                    that your internet experience remains fast, stable, and
                    uninterrupted.
                  </span>
                </li>
                <li>
                  <i className="bi bi-check"></i>
                  <span>
                    We sincerely appreciate your patience and cooperation during
                    this time. If you are still facing any issues, <br />
                    we recommend:
                    <br />✔ Restarting your router to refresh the connection.
                    <br /> ✔ Checking your network settings for any local
                    disruptions.
                    <br /> ✔ Reaching out to our 24/7 support team for further
                    assistance.
                  </span>
                </li>
                <li>
                  <i className="bi bi-check"></i>{" "}
                  <span>
                    At InfinityNet, your seamless online experience is our top
                    priority. Thank you for trusting us, and enjoy your
                    ultra-fast, reliable connectivity once again!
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
              <h3>High Speed</h3>
              <p className="fst-italic">
                Is a revolutionary approach where internet speeds are
                dynamically allocated based on real-time user demand and
                application requirements. Instead of fixed bandwidth plans,
                customers can instantly scale their connection speeds—from 100
                Mbps for basic browsing to 1 Gbps+ for 4K streaming, gaming, or
                large file downloads—through an intuitive app or web portal.
              </p>
              <p>
                Powered by AI-driven network optimization and cloud-based load
                balancing, InfinityNet ensures seamless performance during peak
                hours while offering flexible, pay-as-you-boost pricing. This
                model prioritizes efficiency, allowing users to pay only for the
                speed they need, when they need it, making high-performance
                internet more accessible and adaptable than traditional static
                plans.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export const Pricing = ({ activePlan, packages, onPlanSelect }) => {
  // Function to get button properties based on title
  const getButtonProperties = (title) => {
    switch (title) {
      case "Basic Plan":
        return {
          buttonText: "Choose Basic",
          buttonVariant: "outlined",
          buttonColor: "primary"
        };
      case "Standard Plan":
        return {
          buttonText: "Choose Standard",
          buttonVariant: "outlined", // Special styling for Standard
          isSpecial: true // Flag for special styling
        };
      case "Premium Plan":
        return {
          buttonText: "Choose Premium",
          buttonVariant: "contained",
          buttonColor: "secondary"
        };
      case "Business Plan":
        return {
          buttonText: "Choose Business",
          buttonVariant: "contained",
          buttonColor: "primary"
        };
      case "Ultra Plan":
        return {
          buttonText: "Choose Ultra",
          buttonVariant: "outlined", // Special styling for Ultra
          isSpecial: true // Flag for special styling
        };
      case "Gigabit Plan":
        return {
          buttonText: "Choose Gigabit",
          buttonVariant: "contained",
          buttonColor: "primary"
        };
      default:
        return {
          buttonText: "Choose Plan",
          buttonVariant: "contained",
          buttonColor: "primary"
        };
    }
  };
  const handlePlanSelect = (selectedPlan) => {
    //Call the parent component's handler with the selected plan data
    if (onPlanSelect) {
      onPlanSelect(selectedPlan);
    }
  };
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
          {packages.map((tier) => {
            const buttonProps = getButtonProperties(tier.title);
            const isSpecial = buttonProps.isSpecial || false;
            const isActivePlan =
              activePlan && activePlan.planName === tier.title;

            return (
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
                    <Typography
                      component="h3"
                      variant="h6"
                      sx={{
                        color:
                          tier.title === "Standard Plan" ||
                          tier.title === "Ultra Plan"
                            ? "white"
                            : "inherit"
                      }}
                    >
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
                  <Typography
                    component="h3"
                    variant="h3"
                    mt="10px"
                    sx={{
                      color:
                        tier.title === "Standard Plan" ||
                        tier.title === "Ultra Plan"
                          ? "white"
                          : "inherit"
                    }}
                  >
                    {tier.price}
                  </Typography>
                  <Typography
                    component="h3"
                    variant="h6"
                    sx={{
                      color:
                        tier.title === "Standard Plan" ||
                        tier.title === "Ultra Plan"
                          ? "white"
                          : "inherit"
                    }}
                  >
                    per month
                  </Typography>
                  <Divider
                    sx={{ my: 2, opacity: 0.8, borderColor: "divider" }}
                  />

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
                      isActivePlan ? "contained" : buttonProps.buttonVariant
                    }
                    color={isActivePlan ? "success" : buttonProps.buttonColor}
                    disabled={isActivePlan}
                    sx={{
                      textTransform: "capitalize",
                      ...(isActivePlan && isSpecial
                        ? {
                            backgroundColor: "#f5f5f5 !important", // light gray background
                            color: "#555 !important", // darker gray text
                            border: "1px solid #ccc",
                            "&:hover": {
                              backgroundColor: "#e0e0e0 !important"
                            }
                          }
                        : isActivePlan
                        ? {
                            backgroundColor: "#b2fab4", // Light green
                            color: "#1b5e20", // Dark green text
                            "&:hover": {
                              backgroundColor: "#a5d6a7"
                            }
                          }
                        : isSpecial
                        ? {
                            backgroundColor: "transparent",
                            border: "2px solid #68a4c4",
                            color: "#68a4c4",
                            "&:hover": {
                              backgroundColor: "#68a4c4",
                              color: "white"
                            }
                          }
                        : {
                            backgroundColor: "primary.main",
                            color: "white",
                            "&:hover": {
                              backgroundColor: "#021123"
                            }
                          })
                    }}
                    onClick={() => handlePlanSelect(tier)}
                  >
                    {isActivePlan ? "Active Plan" : buttonProps.buttonText}
                  </Button>
                </CardActions>
              </Card>
            );
          })}
        </Box>
      </Container>
    </>
  );
};
