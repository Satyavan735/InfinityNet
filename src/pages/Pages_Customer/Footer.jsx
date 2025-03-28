import React from "react";
import { Box, Typography, Divider, useTheme } from "@mui/material";
import { tokens } from "../../theme";
import { Link, NavLink } from "react-router-dom";
import {
  faEnvelope,
  faPhone,
  faAddressBook
} from "@fortawesome/free-solid-svg-icons";
import {
  faInstagram,
  faTwitter,
  faFacebook,
  faLinkedin
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Footer = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const hoverColor = "#535bf2"; // Hover color

  return (
    <Box
      component="footer"
      sx={{
        width: "100%",
        backgroundColor: `${colors.primary[500]}`,
        color: "#f7f7f7",
        borderTopLeftRadius: "0.5rem",
        borderTopRightRadius: "0.5rem",
        marginTop: "8rem",
        padding: "4rem 0"
      }}
    >
      <Box
        sx={{
          maxWidth: "142rem",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "1rem",
          padding: "0 5%",
          alignItems: "flex-start"
        }}
      >
        {/* Content 1 - Logo & Info */}
        <Box
          sx={{ maxWidth: "30%", textAlign: "left", alignSelf: "flex-start" }}
        >
          <img
            src="/images/Infinity Net Main Logo Dark.svg"
            alt="logo"
            style={{
              width: "15rem",
              height: "auto",
              marginBottom: "1rem",
              marginLeft: 0
            }}
          />
          <Typography
            variant="h5"
            sx={{
              fontSize: "14px",
              color: "#ccc",
              marginBottom: "2rem",
              transition: "color 0.3s ease-in-out",
              "&:hover": { color: hoverColor }
            }}
          >
            Welcome to InfinityNet, your ultimate destination for cutting-edge
            connectivity!
          </Typography>
        </Box>

        {/* Content 2 - Useful Links */}
        <Box sx={{ alignSelf: "flex-start", minHeight: "150px" }}>
          <Typography
            sx={{
              color: "#fff",
              fontWeight: 500,
              fontSize: "16px",
              marginBottom: "1.5rem",
              textTransform: "uppercase"
            }}
          >
            Useful Links
          </Typography>
          {["Home", "About", "Features", "Services", "Pricing", "Contact"].map(
            (item) => (
              <NavLink
                key={item}
                to={`/${item.toLowerCase()}`}
                style={({ isActive }) => ({
                  display: "block",
                  textDecoration: "none",
                  fontSize: "16px",
                  marginBottom: "0.5rem",
                  transition: "color 0.3s ease-in-out",
                  color: isActive ? "#fff" : "#ccc",
                  fontWeight: isActive ? "bold" : "normal"
                })}
                onMouseEnter={(e) => (e.target.style.color = hoverColor)}
                onMouseLeave={(e) =>
                  (e.target.style.color = e.target.classList.contains("active")
                    ? "#fff"
                    : "#ccc")
                }
              >
                {item}
              </NavLink>
            )
          )}
        </Box>

        {/* Content 3 - Our Services */}
        <Box sx={{ alignSelf: "flex-start", minHeight: "150px" }}>
          <Typography
            sx={{
              color: "#fff",
              fontWeight: 500,
              fontSize: "16px",
              marginBottom: "2rem",
              textTransform: "uppercase"
            }}
          >
            Our Services
          </Typography>
          {[
            "Contact Us",
            "Payment Method",
            "Delivery",
            "Return and Exchange"
          ].map((item) => (
            <Typography
              key={item}
              component="a"
              href="#"
              sx={{
                display: "block",
                textDecoration: "none",
                color: "#ccc",
                fontSize: "14px",
                marginBottom: "1rem",
                transition: "color 0.3s ease-in-out",
                "&:hover": { color: hoverColor }
              }}
            >
              {item}
            </Typography>
          ))}
        </Box>

        {/* Content 4 - Contact & Social Media Links */}
        <Box sx={{ alignSelf: "flex-start", minHeight: "150px" }}>
          <Typography
            sx={{
              color: "#fff",
              fontWeight: 500,
              fontSize: "16px",
              marginBottom: "2rem"
            }}
          >
            CONTACT US
          </Typography>
          {[
            {
              icon: faAddressBook,
              label: "Address:",
              text: "12 A IIMS, Pune, Maharashtra"
            },
            { icon: faPhone, label: "Phone:", text: "+91 8983561502" },
            {
              icon: faEnvelope,
              label: "Email:",
              text: "prajakta.technoworld@gmail.com"
            }
          ].map(({ icon, label, text }) => (
            <Typography
              key={label}
              sx={{
                color: "#ccc",
                fontSize: "14px",
                marginBottom: "1rem",
                display: "flex",
                alignItems: "center",
                transition: "color 0.3s ease-in-out",
                "&:hover": { color: hoverColor }
              }}
            >
              <FontAwesomeIcon icon={icon} />
              <strong>&nbsp;{label}</strong>&nbsp;{text}
            </Typography>
          ))}

          {/* Social Media Links */}
          <Box sx={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
            {[faFacebook, faInstagram, faTwitter, faLinkedin].map(
              (icon, index) => (
                <Link
                  key={index}
                  to="#"
                  style={{
                    color: "#ccc",
                    fontSize: "30px",
                    transition: "color 0.3s ease-in-out"
                  }}
                  onMouseEnter={(e) => (e.target.style.color = hoverColor)}
                  onMouseLeave={(e) => (e.target.style.color = "#ccc")}
                >
                  <FontAwesomeIcon icon={icon} />
                </Link>
              )
            )}
          </Box>
        </Box>
      </Box>
      <Divider
        orientation="horizontal"
        color="#ccc"
        sx={{ marginTop: "20px" }}
      />
      {/* Footer Bottom */}
      <Box
        sx={{
          textAlign: "center",
          padding: "1rem 0",
          color: "#4b4f56"
        }}
      >
        <Typography
          sx={{
            fontSize: "14px",
            transition: "color 0.3s ease-in-out",
            "&:hover": { color: hoverColor }
          }}
        >
          Designed and Developed by InfinityNet Team
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
