/* eslint-disable no-unused-vars */
import React from "react";
import { Box, Button, TextField } from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useNavigate } from "react-router-dom";
import style from "../../assets/css/Login.module.css";
const Register = () => {
  return (
    <>
      <div className={style.main}>
        {/* <!-- Sign up form --> */}
        <section className={style.signup}>
          <div className={style.container}>
            <div className={style["signup-content"]}>
              <div className={style["signup-form"]}>
                <h2 className={style["form-title"]}>Sign up</h2>
                <form
                  method="POST"
                  className={style["register-form"]}
                  id="register-form"
                >
                  <div className={style["form-group"]}>
                    <label htmlFor="name">
                      <i
                        className={`${style.zmdi} ${style["zmdi-account"]} ${style["material-icons-name"]}`}
                      ></i>
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      placeholder="Your Name"
                    />
                  </div>
                  <div className={style["form-group"]}>
                    <label htmlFor="email">
                      <i className={`${style.zmdi} ${style["zmdi-email"]}`}></i>
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      placeholder="Your Email"
                    />
                  </div>
                  <div className={style["form-group"]}>
                    <label htmlFor="pass">
                      <i className={`${style.zmdi} ${style["zmdi-lock"]}`}></i>
                    </label>
                    <input
                      type="password"
                      name="pass"
                      id="pass"
                      placeholder="Password"
                    />
                  </div>
                  <div className={style["form-group"]}>
                    <label htmlFor="re-pass">
                      <i
                        className={`${style.zmdi} ${style["zmdi-lock-outline"]}`}
                      ></i>
                    </label>
                    <input
                      type="password"
                      name="re_pass"
                      id="re_pass"
                      placeholder="Repeat your password"
                    />
                  </div>
                  <div className={style["form-group"]}>
                    <input
                      type="checkbox"
                      name="agree-term"
                      id="agree-term"
                      className={style["agree-term"]}
                    />
                    <label
                      htmlFor="agree-term"
                      className={style["label-agree-term"]}
                    >
                      <span>
                        <span></span>
                      </span>
                      I agree all statements in
                      <a href="#" className={style["term-service"]}>
                        Terms of service
                      </a>
                    </label>
                  </div>
                  <div
                    className={`${style["form-group"]} ${style["form-button"]}`}
                  >
                    <input
                      type="submit"
                      name="signup"
                      id="signup"
                      className={style["form-submit"]}
                      value="Register"
                    />
                  </div>
                </form>
              </div>
              <div className={style["signup-image"]}>
                <figure>
                  <img src="images/signup-image.jpg" alt="sing up image" />
                </figure>
                <a href="#" className={style["signup-image-link"]}>
                  I am already member
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Register;
