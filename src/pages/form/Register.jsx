/* eslint-disable no-unused-vars */
import React from "react";
import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  FormHelperText,
  IconButton,
  Input,
  InputAdornment,
  InputLabel,
  TextField,
  Typography
} from "@mui/material";
import { Formik, useFormik } from "formik";
import * as yup from "yup";
import useMediaQuery from "@mui/material/useMediaQuery";
import { Link, useNavigate } from "react-router-dom";
import style from "../../assets/css/Login.module.css";
import { faUser, faEnvelope, faLock } from "@fortawesome/free-solid-svg-icons";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle } from "@fortawesome/free-brands-svg-icons";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { registerUser } from "../../api/api";
import { toast } from "react-toastify";

const validationSchema = yup.object({
  name: yup.string("Enter your name").required("Name is required"),
  email: yup
    .string("Enter your email")
    .email("Enter a valid email")
    .required("Email is required"),
  password: yup
    .string("Enter your password")
    .min(8, "Password should be of minimum 8 characters length")
    .required("Password is required"),
  confirmpassword: yup
    .string("Confirm your password")
    .oneOf([yup.ref("password"), null], "Passwords must match")
    .required("Confirm Password is required"),
  terms: yup
    .boolean()
    .oneOf([true], "You must accept the terms and conditions")
    .required("You must accept the terms and conditions")
});

const Register = () => {
  const navigate = useNavigate();
  const isNonMobile = useMediaQuery("(min-width:600px)");

  const [showPassword, setShowPassword] = React.useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const handleMouseUpPassword = (event) => {
    event.preventDefault();
  };
  const handleFormSubmit = async (values, { resetForm }) => {
    try {
      const response = await registerUser({
        name: values.name,
        email: values.email,
        password: values.password
      });
      if (response.data.message === "User registered successfully") {
        toast.success("Registration successful! Please login.", {
          position: "top-center",
          autoClose: 3000,
          onClose: () => setTimeout(navigate("/login"), 3000)
        });
      }

      resetForm(); // Reset the form after successful submission
    } catch (error) {
      toast.error(error.message, {
        position: "top-center"
      });
    }
  };
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmpassword: "",
      terms: false
    },
    validationSchema: validationSchema,
    onSubmit: handleFormSubmit
  });
  const getMarginBottom = (field) =>
    formik.touched[field] && formik.errors[field] ? "10px" : "25px";

  return (
    <>
      <div className={style.main}>
        {/* <!-- Sign up form --> */}
        <section className={style.signup}>
          <div className={style.container}>
            <div
              className={style["signup-content"]}
              style={{ padding: "60px 0" }}
            >
              <div className={style["signup-form"]}>
                <h2 className={`${style["form-title"]} fw-bold`}>Sign up</h2>
                <form
                  onSubmit={formik.handleSubmit}
                  className={style["register-form"]}
                  id="register-form"
                >
                  <div
                    className={style["form-group"]}
                    style={{ marginBottom: getMarginBottom("name") }}
                  >
                    <TextField
                      fullWidth
                      name="name"
                      id="name"
                      type="text"
                      placeholder="Your Name"
                      sx={{
                        "& input": { fontSize: "13px" } // Set font size for input
                      }}
                      slotProps={{
                        input: {
                          startAdornment: (
                            <InputAdornment position="start">
                              <FontAwesomeIcon
                                icon={faUser}
                                style={{ color: "black" }}
                              />
                            </InputAdornment>
                          )
                        }
                      }}
                      variant="standard"
                      value={formik.values.name}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched.name && Boolean(formik.errors.name)}
                      helperText={formik.touched.name && formik.errors.name}
                    />
                  </div>
                  <div
                    className={style["form-group"]}
                    style={{ marginBottom: getMarginBottom("email") }}
                  >
                    <TextField
                      fullWidth
                      name="email"
                      id="email"
                      type="email"
                      placeholder="Your Email"
                      sx={{
                        "& input": { fontSize: "13px" } // Set font size for input
                      }}
                      slotProps={{
                        input: {
                          startAdornment: (
                            <InputAdornment position="start">
                              <FontAwesomeIcon
                                icon={faEnvelope}
                                style={{ color: "black" }}
                              />
                            </InputAdornment>
                          )
                        }
                      }}
                      variant="standard"
                      value={formik.values.email}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.email && Boolean(formik.errors.email)
                      }
                      helperText={formik.touched.email && formik.errors.email}
                    />
                  </div>
                  <div
                    className={style["form-group"]}
                    style={{ marginBottom: getMarginBottom("password") }}
                  >
                    <TextField
                      id="password"
                      name="password"
                      placeholder="Password"
                      type={showPassword ? "text" : "password"}
                      variant="standard" // Ensures we get the default underline style
                      fullWidth
                      slotProps={{
                        disableUnderline: true,
                        input: {
                          startAdornment: (
                            <InputAdornment position="start">
                              <FontAwesomeIcon
                                icon={faLock}
                                style={{ color: "black" }}
                              />
                            </InputAdornment>
                          ),
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                aria-label={
                                  showPassword
                                    ? "hide the password"
                                    : "display the password"
                                }
                                onClick={handleClickShowPassword}
                                onMouseDown={handleMouseDownPassword}
                                onMouseUp={handleMouseUpPassword}
                              >
                                {showPassword ? (
                                  <VisibilityOff />
                                ) : (
                                  <Visibility />
                                )}
                              </IconButton>
                            </InputAdornment>
                          )
                        }
                      }}
                      sx={{
                        "& input": { fontSize: "13px", border: "none" },
                        "& .MuiInputBase-root input:focus": {
                          borderBottom: "none !important",
                          outline: "none !important"
                        } // Ensures input font size
                      }}
                      value={formik.values.password}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.password &&
                        Boolean(formik.errors.password)
                      }
                      helperText={
                        formik.touched.password && formik.errors.password
                      }
                    />
                  </div>
                  <div
                    className={style["form-group"]}
                    style={{
                      marginBottom:
                        formik.touched.confirmpassword &&
                        formik.errors.confirmpassword
                          ? "0"
                          : "25px"
                    }}
                  >
                    <TextField
                      id="confirmpassword"
                      name="confirmpassword"
                      placeholder="Repeat your password"
                      type={showPassword ? "text" : "password"}
                      variant="standard" // Ensures we get the default underline style
                      fullWidth
                      slotProps={{
                        disableUnderline: true,
                        input: {
                          startAdornment: (
                            <InputAdornment position="start">
                              <FontAwesomeIcon
                                icon={faLock}
                                style={{ color: "black" }}
                              />
                            </InputAdornment>
                          ),
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                aria-label={
                                  showPassword
                                    ? "hide the password"
                                    : "display the password"
                                }
                                onClick={handleClickShowPassword}
                                onMouseDown={handleMouseDownPassword}
                                onMouseUp={handleMouseUpPassword}
                              >
                                {showPassword ? (
                                  <VisibilityOff />
                                ) : (
                                  <Visibility />
                                )}
                              </IconButton>
                            </InputAdornment>
                          )
                        }
                      }}
                      sx={{
                        "& input": { fontSize: "13px", border: "none" },
                        "& .MuiInputBase-root input:focus": {
                          borderBottom: "none !important",
                          outline: "none !important"
                        } // Ensures input font size
                      }}
                      value={formik.values.confirmpassword}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.confirmpassword &&
                        Boolean(formik.errors.confirmpassword)
                      }
                      helperText={
                        formik.touched.confirmpassword &&
                        formik.errors.confirmpassword
                      }
                    />
                  </div>
                  <div
                    className={style["form-group"]}
                    style={{ marginBottom: getMarginBottom("terms") }}
                  >
                    <FormControl
                      component="fieldset"
                      error={
                        formik.touched.terms && Boolean(formik.errors.terms)
                      }
                    >
                      <FormGroup>
                        <FormControlLabel
                          sx={{ mt: "13px" }}
                          control={
                            <Checkbox
                              name="terms"
                              checked={formik.values.terms}
                              onChange={formik.handleChange}
                              onBlur={formik.handleBlur}
                            />
                          }
                          label=<Typography
                            sx={{
                              fontSize: "13px",
                              display: "flex",
                              alignItems: "center",
                              whiteSpace: "nowrap"
                            }}
                          >
                            I agree all statements in&nbsp;
                            <a className={style["term-service"]} href="/terms">
                              Terms of service
                            </a>
                          </Typography>
                        />
                        {formik.touched.terms && formik.errors.terms && (
                          <FormHelperText sx={{ mt: "0", ml: "30px" }}>
                            {formik.errors.terms}
                          </FormHelperText>
                        )}
                      </FormGroup>
                    </FormControl>
                  </div>
                  <div
                    className={`${style["form-group"]} ${style["form-button"]}`}
                  >
                    <button
                      type="submit"
                      name="signup"
                      id="signup"
                      className={style["form-submit"]}
                      style={{ marginTop: "0" }}
                    >
                      Register
                    </button>
                    <Typography
                      sx={{
                        fontSize: "13px",
                        mt: "14px"
                      }}
                    >
                      Already have an account?{" "}
                      <Link className={style["signup-image-link"]} to="/login">
                        Sign in here!
                      </Link>
                    </Typography>
                  </div>
                </form>
              </div>
              <div className={style["signup-image"]}>
                <figure>
                  <img src="/images/sign_up.svg" alt="sing up image" />
                </figure>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Register;
