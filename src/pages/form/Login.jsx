/* eslint-disable no-unused-vars */
import React from "react";
import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  IconButton,
  Input,
  InputAdornment,
  InputLabel,
  TextField,
  Typography
} from "@mui/material";
import { Formik, useFormik } from "formik";
import * as yup from "yup"; //Used for validation
import useMediaQuery from "@mui/material/useMediaQuery";
import { Link, useNavigate } from "react-router-dom";
import style from "../../assets/css/Login.module.css";
import { faUser, faEnvelope, faLock } from "@fortawesome/free-solid-svg-icons";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle } from "@fortawesome/free-brands-svg-icons";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { AuthProvider } from "../../api/AuthProvider";
import { useAuth } from "../../api/useAuth";
import { toast } from "react-toastify";

const validationSchema = yup.object({
  email: yup
    .string("Enter your email")
    .email("Enter a valid email")
    .required("Email is required"),
  password: yup
    .string("Enter your password")
    .min(8, "Password should be of minimum 8 characters length")
    .required("Password is required")
});
const Login = () => {
  const navigate = useNavigate();
  const isNonMobile = useMediaQuery("(min-width:600px)");
  const { login } = useAuth();
  const handleLogin = async (values, { resetForm }) => {
    try {
      const role = await login({
        email: values.email,
        password: values.password
      });
      //Redirect based on role
      if (role === "ADMIN") {
        navigate("/admin"); // Redirect to Dashboard after login
      } else {
        navigate("/customer");
      }

      resetForm(); // Reset the form after successful submission
    } catch (error) {
      toast.error(error.message, {
        position: "top-center"
      });
    }
  };
  const [showPassword, setShowPassword] = React.useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const handleMouseUpPassword = (event) => {
    event.preventDefault();
  };
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      rememberMe: false
    },
    validationSchema: validationSchema,
    onSubmit: handleLogin
  });

  return (
    <>
      <div className={style.main}>
        {/* <!-- Sing in  Form --> */}
        <section className={style["sign-in"]}>
          <div className={style.container}>
            <div className={style["signin-content"]}>
              <div className={style["signin-image}"]}>
                <figure>
                  <img
                    src="/images/Login_img.svg"
                    height="500px"
                    width="500px"
                    alt="sing up image"
                  />
                </figure>
              </div>

              <div className={style["signin-form"]}>
                <h2 className={`${style["form-title"]} fw-bold`}>Sign In</h2>
                <form
                  onSubmit={formik.handleSubmit}
                  className={style["register-form"]}
                  id="login-form"
                >
                  <div className={style["form-group"]}>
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
                  <div className={style["form-group"]}>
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
                        "& input": {
                          fontSize: "13px",
                          borderBottom: "none"
                        },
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
                    className={`${style["form-group"]} ${style.forgetPassword}`}
                  >
                    <FormGroup>
                      <FormControlLabel
                        sx={{ mt: "13px" }}
                        control={
                          <Checkbox
                            name="rememberMe"
                            checked={formik.values.rememberMe}
                            onChange={formik.handleChange}
                          />
                        }
                        label=<Typography sx={{ fontSize: "13px" }}>
                          Remember me
                        </Typography>
                      />
                    </FormGroup>
                    <Typography
                      sx={{ fontSize: "13px", mt: "20px", mr: "10px" }}
                    >
                      <a
                        className={style["signup-image-link"]}
                        href="/register"
                      >
                        Forgot Password?
                      </a>
                    </Typography>
                  </div>
                  <div
                    className={`${style["form-group"]} ${style["form-button"]}`}
                  >
                    <button
                      type="submit"
                      name="signin"
                      id="signin"
                      className={style["form-submit"]}
                    >
                      Log in
                    </button>
                  </div>
                  <div className={style["social-login"]}>
                    <Typography sx={{ fontSize: "13px" }}>
                      Or login with
                    </Typography>
                    <ul className={style.socials}>
                      <li>
                        <Link to="#">
                          <i
                            className={`${style["display-flex-center"]} ${style.zmdi} ${style["zmdi-google"]}`}
                          >
                            <FontAwesomeIcon icon={faGoogle} />
                          </i>
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div className={style.register_link}>
                    <Typography sx={{ fontSize: "13px", mt: "14px" }}>
                      Don't have an account?
                      <Link
                        className={style["signup-image-link"]}
                        to="/register"
                      >
                        Sign up here!
                      </Link>
                    </Typography>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Login;
