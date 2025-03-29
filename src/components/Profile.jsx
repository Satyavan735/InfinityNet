/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { PageTitle } from "./ContentSections";
import { Button, Paper, styled, TextField } from "@mui/material";
import { faCloudUpload } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useAuth } from "../api/useAuth";
import { Form, Formik, useFormik } from "formik";
import { validationSchema } from "../assets/js/validationSchema";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { updateCustomerDetails } from "../api/api";

const Profile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();
  const role = localStorage.getItem("role");
  console.log(user.user_data.id);
  const VisuallyHiddenInput = styled("input")({
    clip: "rect(0 0 0 0)",
    clipPath: "inset(50%)",
    height: 1,
    overflow: "hidden",
    position: "absolute",
    bottom: 0,
    left: 0,
    whiteSpace: "nowrap",
    width: 1
  });

  //Handle Form Submission
  const handleCustomerDetails = async (values) => {
    const formData = new FormData();
    formData.append("file", values.profileImage); // Image file
    formData.append("name", values.name);
    formData.append("email", values.email);
    formData.append("phone", values.phone);
    formData.append("alternate_number", values.alternate_number);
    formData.append("district", values.district);
    formData.append("tal", values.tal);
    formData.append("area", values.area);
    formData.append("house_no", values.house_no);
    formData.append("floor", values.floor);
    formData.append("extra", values.extra);
    console.log(formData);
    try {
      const response = await updateCustomerDetails(
        {
          formData: formData
        },
        { user_id: user.user_data.id }
      );
      toast.success(response, {
        position: "top-center"
      });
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
      profileimage: null,
      name: user.user_data.name,
      email: user.user_data.email,
      phone: "",
      alternate_number: "",
      district: "",
      tal: "",
      area: "",
      house_no: "",
      floor: "",
      extra: "",
      password: "",
      username: ""
    },
    validationSchema: validationSchema,
    onSubmit: handleCustomerDetails
  });
  return (
    <>
      <PageTitle
        title={"Profile"}
        desc={
          "View and manage your personal details, update account settings, and customize your preferences."
        }
      />
      <div className="container mt-5 ">
        {/* <form onSubmit={formik.handleSubmit}> */}
        <div className={`main-body`}>
          <div className="row gutters-sm">
            <div className="col-md-4 mb-3">
              <Paper className="card">
                <div className="card-body">
                  <div className="d-flex flex-column align-items-center text-center">
                    <img
                      src="https://bootdey.com/img/Content/avatar/avatar7.png"
                      alt="Admin"
                      className="rounded-circle"
                      width="150"
                    />
                    <div className="mt-3">
                      <h4>{user.user_data.name}</h4>
                      <p className="text-secondary mb-1">
                        {user.user_data.email}
                      </p>
                      <p className="text-muted font-size-sm">
                        Bay Area, San Francisco, CA
                      </p>

                      <Button
                        component="label"
                        role={undefined}
                        variant="contained"
                        tabIndex={-1}
                        startIcon={<FontAwesomeIcon icon={faCloudUpload} />}
                        className=" upload-profile-button "
                      >
                        Upload Profile Image
                        <VisuallyHiddenInput
                          name="profileimage"
                          type="file"
                          onChange={(event) => {
                            formik.setFieldValue(
                              "profile",
                              event.currentTarget.files[0]
                            ); // Store file in Formik
                          }}
                          onBlur={formik.handleBlur}
                        />
                      </Button>
                      {formik.touched.profile && formik.errors.profile && (
                        <div className="text-danger">
                          {formik.errors.profile}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Paper>
              <Paper className="card mb-3 mt-3">
                <div className="card-header">Account Information</div>
                <div className="card-body">
                  <div className="row">
                    <div className="col-sm-3  ">
                      <h6 className="mt-1">Username</h6>
                    </div>

                    <div className="col-sm-9">
                      <TextField
                        name="username"
                        type="text"
                        slotProps={{
                          input: { readOnly: !isEditing }
                        }}
                        id="username"
                        variant={isEditing ? "outlined" : "standard"}
                        value={formik.values.username || user.user_data.email}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.username &&
                          Boolean(formik.errors.username)
                        }
                        helperText={
                          formik.touched.username && formik.errors.username
                        }
                        className="w-100 text-secondary"
                        sx={{
                          "& .MuiInput-underline:before": {
                            borderBottom: "none" // Removes the bottom border
                          },
                          "& .MuiInput-underline:hover:before": {
                            borderBottom: "none" // Removes the hover effect bottom border
                          },
                          "& .MuiInput-underline:after": {
                            borderBottom: "none" // Removes the focus border
                          },
                          "& .Mui-focused .MuiInput-underline:after": {
                            borderBottom: "2px solid #1976d2 !important" // Add bottom border when focused (you can change the color)
                          }
                        }}
                      />
                    </div>
                  </div>
                  <hr />
                  <div className="row">
                    <div className="col-sm-3">
                      <h6 className="mt-1">Password</h6>
                    </div>

                    <div className="col-sm-9">
                      <TextField
                        name="password"
                        type="text"
                        slotProps={{
                          input: { readOnly: !isEditing }
                        }}
                        id="password"
                        variant={isEditing ? "outlined" : "standard"}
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
                        className="w-100 text-secondary"
                        sx={{
                          "& .MuiInput-underline:before": {
                            borderBottom: "none" // Removes the bottom border
                          },
                          "& .MuiInput-underline:hover:before": {
                            borderBottom: "none" // Removes the hover effect bottom border
                          },
                          "& .MuiInput-underline:after": {
                            borderBottom: "none" // Removes the focus border
                          },
                          "& .Mui-focused .MuiInput-underline:after": {
                            borderBottom: "2px solid #1976d2 !important" // Add bottom border when focused (you can change the color)
                          }
                        }}
                      />
                    </div>
                  </div>
                </div>
              </Paper>
            </div>
            <div className="col-md-8">
              <Paper className="card mb-3" sx={{ paddingBottom: "2.5rem" }}>
                <div className="card-header">Personal Information</div>
                <div className="card-body">
                  <div className="row">
                    <div className="col-sm-3  ">
                      <h6 className="mt-1">Full Name</h6>
                    </div>

                    <div className="col-sm-9">
                      <TextField
                        name="name"
                        id="name"
                        type="text"
                        slotProps={{
                          input: { readOnly: !isEditing }
                        }}
                        variant={isEditing ? "outlined" : "standard"}
                        value={formik.values.name || user.user_data.name}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.name && Boolean(formik.errors.name)
                        }
                        helperText={formik.touched.name && formik.errors.name}
                        className="w-100 text-secondary"
                        sx={{
                          "& .MuiInput-underline:before": {
                            borderBottom: "none" // Removes the bottom border
                          },
                          "& .MuiInput-underline:hover:before": {
                            borderBottom: "none" // Removes the hover effect bottom border
                          },
                          "& .MuiInput-underline:after": {
                            borderBottom: "none" // Removes the focus border
                          },
                          "& .Mui-focused .MuiInput-underline:after": {
                            borderBottom: "2px solid #1976d2 !important" // Add bottom border when focused (you can change the color)
                          }
                        }}
                      />
                    </div>
                  </div>
                  <hr />
                  <div className="row">
                    <div className="col-sm-3">
                      <h6 className="mt-1">Email</h6>
                    </div>

                    <div className="col-sm-9">
                      <TextField
                        name="email"
                        type="email"
                        slotProps={{
                          input: { readOnly: !isEditing }
                        }}
                        id="email"
                        variant={isEditing ? "outlined" : "standard"}
                        value={formik.values.email || user.user_data.email}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.email && Boolean(formik.errors.email)
                        }
                        helperText={formik.touched.email && formik.errors.email}
                        className="w-100 text-secondary"
                        sx={{
                          "& .MuiInput-underline:before": {
                            borderBottom: "none" // Removes the bottom border
                          },
                          "& .MuiInput-underline:hover:before": {
                            borderBottom: "none" // Removes the hover effect bottom border
                          },
                          "& .MuiInput-underline:after": {
                            borderBottom: "none" // Removes the focus border
                          },
                          "& .Mui-focused .MuiInput-underline:after": {
                            borderBottom: "2px solid #1976d2 !important" // Add bottom border when focused (you can change the color)
                          }
                        }}
                      />
                    </div>
                  </div>
                  <hr />
                  <div className="row">
                    <div className="col-sm-3">
                      <h6 className="mt-1">Phone</h6>
                    </div>

                    <div className="col-sm-9">
                      <TextField
                        name="phone"
                        type="number"
                        slotProps={{
                          input: {
                            readOnly: true,
                            maxLength: 10 // Setting max length to 10
                          }
                        }}
                        id="phone"
                        variant={isEditing ? "outlined" : "standard"}
                        value={formik.values.phone}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.phone && Boolean(formik.errors.phone)
                        }
                        helperText={formik.touched.phone && formik.errors.phone}
                        className="w-100 text-secondary"
                        sx={{
                          "& .MuiInput-underline:before": {
                            borderBottom: "none" // Removes the bottom border
                          },
                          "& .MuiInput-underline:hover:before": {
                            borderBottom: "none" // Removes the hover effect bottom border
                          },
                          "& .MuiInput-underline:after": {
                            borderBottom: "none" // Removes the focus border
                          },
                          "& .Mui-focused .MuiInput-underline:after": {
                            borderBottom: "2px solid #1976d2 !important" // Add bottom border when focused (you can change the color)
                          }
                        }}
                      />
                    </div>
                  </div>
                  <hr />
                  <div className="row">
                    <div className="col-sm-3">
                      <h6 className="mt-1">Alternative Number</h6>
                    </div>

                    <div className="col-sm-9">
                      <TextField
                        name="alternate_number"
                        type="number"
                        slotProps={{
                          input: {
                            readOnly: true,
                            maxLength: 10
                          }
                        }}
                        id="alternate_number"
                        variant={isEditing ? "outlined" : "standard"}
                        value={formik.values.alternate_number}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.alternate_number &&
                          Boolean(formik.errors.alternate_number)
                        }
                        helperText={
                          formik.touched.alternate_number &&
                          formik.errors.alternate_number
                        }
                        className="w-100 text-secondary"
                        sx={{
                          "& .MuiInput-underline:before": {
                            borderBottom: "none" // Removes the bottom border
                          },
                          "& .MuiInput-underline:hover:before": {
                            borderBottom: "none" // Removes the hover effect bottom border
                          },
                          "& .MuiInput-underline:after": {
                            borderBottom: "none" // Removes the focus border
                          },
                          "& .Mui-focused .MuiInput-underline:after": {
                            borderBottom: "2px solid #1976d2 !important" // Add bottom border when focused (you can change the color)
                          }
                        }}
                      />
                    </div>
                  </div>
                </div>
              </Paper>

              <Paper className="card mb-3 " sx={{ marginTop: "1rem" }}>
                <div className="card-header">Address Information</div>
                <div className="card-body">
                  <div className="row">
                    <div className="col-sm-3  ">
                      <h6 className="mt-1">District</h6>
                    </div>

                    <div className="col-sm-9">
                      <TextField
                        name="district"
                        type="text"
                        slotProps={{
                          input: { readOnly: !isEditing }
                        }}
                        id="district"
                        variant={isEditing ? "outlined" : "standard"}
                        value={formik.values.district}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.district &&
                          Boolean(formik.errors.district)
                        }
                        helperText={
                          formik.touched.district && formik.errors.district
                        }
                        className="w-100 text-secondary"
                        sx={{
                          "& .MuiInput-underline:before": {
                            borderBottom: "none" // Removes the bottom border
                          },
                          "& .MuiInput-underline:hover:before": {
                            borderBottom: "none" // Removes the hover effect bottom border
                          },
                          "& .MuiInput-underline:after": {
                            borderBottom: "none" // Removes the focus border
                          },
                          "& .Mui-focused .MuiInput-underline:after": {
                            borderBottom: "2px solid #1976d2 !important" // Add bottom border when focused (you can change the color)
                          }
                        }}
                      />
                    </div>
                  </div>
                  <hr />
                  <div className="row">
                    <div className="col-sm-3">
                      <h6 className="mt-1">Tal</h6>
                    </div>

                    <div className="col-sm-9">
                      <TextField
                        name="tal"
                        type="text"
                        slotProps={{
                          input: { readOnly: !isEditing }
                        }}
                        id="tal"
                        variant={isEditing ? "outlined" : "standard"}
                        value={formik.values.tal}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.tal && Boolean(formik.errors.tal)}
                        helperText={formik.touched.tal && formik.errors.tal}
                        className="w-100 text-secondary"
                        sx={{
                          "& .MuiInput-underline:before": {
                            borderBottom: "none" // Removes the bottom border
                          },
                          "& .MuiInput-underline:hover:before": {
                            borderBottom: "none" // Removes the hover effect bottom border
                          },
                          "& .MuiInput-underline:after": {
                            borderBottom: "none" // Removes the focus border
                          },
                          "& .Mui-focused .MuiInput-underline:after": {
                            borderBottom: "2px solid #1976d2 !important" // Add bottom border when focused (you can change the color)
                          }
                        }}
                      />
                    </div>
                  </div>
                  <hr />
                  <div className="row">
                    <div className="col-sm-3">
                      <h6 className="mt-1">Area</h6>
                    </div>

                    <div className="col-sm-9">
                      <TextField
                        name="area"
                        type="text"
                        slotProps={{
                          input: { readOnly: !isEditing }
                        }}
                        id="area"
                        variant={isEditing ? "outlined" : "standard"}
                        value={formik.values.area}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.area && Boolean(formik.errors.area)
                        }
                        helperText={formik.touched.area && formik.errors.area}
                        className="w-100 text-secondary"
                        sx={{
                          "& .MuiInput-underline:before": {
                            borderBottom: "none" // Removes the bottom border
                          },
                          "& .MuiInput-underline:hover:before": {
                            borderBottom: "none" // Removes the hover effect bottom border
                          },
                          "& .MuiInput-underline:after": {
                            borderBottom: "none" // Removes the focus border
                          },
                          "& .Mui-focused .MuiInput-underline:after": {
                            borderBottom: "2px solid #1976d2 !important" // Add bottom border when focused (you can change the color)
                          }
                        }}
                      />
                    </div>
                  </div>
                  <hr />
                  <div className="row">
                    <div className="col-sm-3">
                      <h6 className="mt-1">Floor</h6>
                    </div>

                    <div className="col-sm-9">
                      <TextField
                        type="text"
                        name="floor"
                        slotProps={{
                          input: { readOnly: !isEditing }
                        }}
                        id="floor"
                        variant={isEditing ? "outlined" : "standard"}
                        value={formik.values.floor}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.floor && Boolean(formik.errors.floor)
                        }
                        helperText={formik.touched.floor && formik.errors.floor}
                        className="w-100 text-secondary"
                        sx={{
                          "& .MuiInput-underline:before": {
                            borderBottom: "none" // Removes the bottom border
                          },
                          "& .MuiInput-underline:hover:before": {
                            borderBottom: "none" // Removes the hover effect bottom border
                          },
                          "& .MuiInput-underline:after": {
                            borderBottom: "none" // Removes the focus border
                          },
                          "& .Mui-focused .MuiInput-underline:after": {
                            borderBottom: "2px solid #1976d2 !important" // Add bottom border when focused (you can change the color)
                          }
                        }}
                      />
                    </div>
                  </div>
                  <hr />
                  <div className="row">
                    <div className="col-sm-3">
                      <h6 className="mt-1">House No</h6>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-sm-9">
                      <TextField
                        type="number"
                        name="house_no"
                        slotProps={{
                          input: { readOnly: !isEditing }
                        }}
                        id="house_no"
                        variant={isEditing ? "outlined" : "standard"}
                        value={formik.values.house_no}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.house_no &&
                          Boolean(formik.errors.house_no)
                        }
                        helperText={
                          formik.touched.house_no && formik.errors.house_no
                        }
                        className="w-100 text-secondary"
                        sx={{
                          "& .MuiInput-underline:before": {
                            borderBottom: "none" // Removes the bottom border
                          },
                          "& .MuiInput-underline:hover:before": {
                            borderBottom: "none" // Removes the hover effect bottom border
                          },
                          "& .MuiInput-underline:after": {
                            borderBottom: "none" // Removes the focus border
                          },
                          "& .Mui-focused .MuiInput-underline:after": {
                            borderBottom: "2px solid #1976d2 !important" // Add bottom border when focused (you can change the color)
                          }
                        }}
                      />
                    </div>
                  </div>
                  <hr />
                  <div className="row">
                    <div className="col-sm-3">
                      <h6 className="mt-1">Extra</h6>
                    </div>

                    <div className="col-sm-9">
                      <TextField
                        type="text"
                        name="extra"
                        multiline
                        maxRows={4}
                        slotProps={{
                          input: { readOnly: true }
                        }}
                        id="extra"
                        variant={isEditing ? "outlined" : "standard"}
                        value={formik.values.extra}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.extra && Boolean(formik.errors.extra)
                        }
                        helperText={formik.touched.extra && formik.errors.extra}
                        className="w-100 text-secondary"
                        sx={{
                          "& .MuiInput-underline:before": {
                            borderBottom: "none" // Removes the bottom border
                          },
                          "& .MuiInput-underline:hover:before": {
                            borderBottom: "none !important" // Removes the hover effect bottom border
                          },
                          "& .MuiInput-underline:after": {
                            borderBottom: "none" // Removes the focus border
                          },
                          "& .Mui-focused .MuiInput-underline:after": {
                            borderBottom: "2px solid #1976d2 !important" // Add bottom border when focused (you can change the color)
                          }
                        }}
                      />
                    </div>
                  </div>
                  <hr />
                  <div className="row">
                    <div className="col-sm-12 d-flex justify-content-between">
                      {isEditing ? (
                        <Button
                          type="submit" // This submits the form
                          variant="contained"
                          className="mx-5"
                          sx={{ background: "#021123", color: "#fff" }}
                          onClick={() => setIsEditing(false)} // Disable editing mode after submitting
                        >
                          Save
                        </Button>
                      ) : (
                        <Button
                          type="button"
                          variant="contained"
                          className="upload-profile-button"
                          onClick={() => setIsEditing(true)} // Enable editing mode
                        >
                          Edit Profile
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </Paper>
            </div>
          </div>
        </div>
        {/* </form> */}
      </div>
    </>
  );
};

export default Profile;
