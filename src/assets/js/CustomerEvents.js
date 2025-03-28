import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "aos/dist/aos.css";
import AOS from "aos";
import "aos/dist/aos.js";
import "glightbox/dist/css/glightbox.css";
import GLightbox from "glightbox";
import PureCounter from "@srexi/purecounterjs";
import "swiper/css";
import "swiper/swiper-bundle.css";
import { Swiper } from "swiper/react";
import "waypoints/lib/noframework.waypoints.js";
import imagesLoaded from "imagesloaded";
import Isotope from "isotope-layout";

const CustomerEvents = () => {
  useEffect(() => {
    /**
     * Apply .scrolled class to the body as the page is scrolled down
     */
    const toggleScrolled = () => {
      const selectBody = document.querySelector("body");
      const selectHeader = document.querySelector("#header");
      if (!selectHeader) return;
      if (
        !selectHeader.classList.contains("scroll-up-sticky") &&
        !selectHeader.classList.contains("sticky-top") &&
        !selectHeader.classList.contains("fixed-top")
      )
        return;
      window.scrollY > 100
        ? selectBody.classList.add("scrolled")
        : selectBody.classList.remove("scrolled");
    };

    window.addEventListener("scroll", toggleScrolled);
    toggleScrolled();

    /**
     * Mobile nav toggle
     */
    const mobileNavToggleBtn = document.querySelector(".mobile-nav-toggle");
    if (mobileNavToggleBtn) {
      mobileNavToggleBtn.addEventListener("click", () => {
        document.querySelector("body").classList.toggle("mobile-nav-active");
        mobileNavToggleBtn.classList.toggle("bi-list");
        mobileNavToggleBtn.classList.toggle("bi-x");
      });
    }

    /**
     * Scroll top button
     */
    const scrollTop = document.querySelector(".scroll-top");

    // Define toggleScrollTop globally
    const toggleScrollTop = () => {
      if (scrollTop) {
        window.scrollY > 100
          ? scrollTop.classList.add("active")
          : scrollTop.classList.remove("active");
      }
    };

    if (scrollTop) {
      scrollTop.addEventListener("click", (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      window.addEventListener("scroll", toggleScrollTop);
      toggleScrollTop();
    }

    /**
     * Animation on Scroll (AOS)
     */
    AOS.init({
      duration: 600,
      easing: "ease-in-out",
      once: true,
      mirror: false,
    });

    /**
     * Initiate GLightbox
     */
    GLightbox({ selector: ".glightbox" });

    /**
     * Initiate PureCounter
     */
    new PureCounter();

    /**
     * Animate the skills items on reveal using Waypoints
     */
    document.querySelectorAll(".skills-animation").forEach((item) => {
      new window.Waypoint({
        element: item,
        offset: "80%",
        handler: function () {
          let progress = item.querySelectorAll(".progress .progress-bar");
          progress.forEach((el) => {
            el.style.width = el.getAttribute("aria-valuenow") + "%";
          });
        },
      });
    });

    /**
     * Init Isotope layout
     */
    document.querySelectorAll(".isotope-layout").forEach((isotopeItem) => {
      let layout = isotopeItem.getAttribute("data-layout") ?? "masonry";
      let filter = isotopeItem.getAttribute("data-default-filter") ?? "*";
      let sort = isotopeItem.getAttribute("data-sort") ?? "original-order";

      let initIsotope;
      imagesLoaded(isotopeItem.querySelector(".isotope-container"), function () {
        initIsotope = new Isotope(isotopeItem.querySelector(".isotope-container"), {
          itemSelector: ".isotope-item",
          layoutMode: layout,
          filter: filter,
          sortBy: sort,
        });
      });

      isotopeItem.querySelectorAll(".isotope-filters li").forEach((filters) => {
        filters.addEventListener("click", function () {
          isotopeItem.querySelector(".isotope-filters .filter-active").classList.remove("filter-active");
          this.classList.add("filter-active");
          initIsotope.arrange({ filter: this.getAttribute("data-filter") });
          if (typeof AOS.init === "function") AOS.init();
        });
      });
    });

    // Cleanup event listeners when the component unmounts
    return () => {
      window.removeEventListener("scroll", toggleScrolled);
      window.removeEventListener("scroll", toggleScrollTop);
    };
  }, []);

  return null; // This component is only for event handling, so no UI is rendered
};

export default CustomerEvents;
