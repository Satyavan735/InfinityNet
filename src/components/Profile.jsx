/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import { PageTitle } from "./ContentSections";
import {
  Button,
  IconButton,
  Paper,
  styled,
  TextField,
  Tooltip
} from "@mui/material";
import { faCamera, faCloudUpload } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useAuth } from "../api/useAuth";
import { Form, Formik, useFormik } from "formik";
import { profilevalidationSchema } from "../assets/js/validationSchema";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { fetchCustomerProfile, updateCustomerDetails } from "../api/api";

const Profile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profileUpdated, setProfileUpdated] = useState(false);
  const [customerProfile, setCustomerProfile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  // Fetch profile when component mounts or profileUpdated changes
  useEffect(() => {
    const fetchProfile = async () => {
      if (user?.user_data?.id) {
        try {
          // First, check if data exists in localStorage
          const storedProfile = localStorage.getItem("customerProfile");

          if (storedProfile) {
            const Profile = JSON.parse(storedProfile);
            setCustomerProfile(Profile); // Load from localStorage
            // Set default image when profile is fetched
            setImagePreview(
              Profile?.profileImagePath ||
                "https://bootdey.com/img/Content/avatar/avatar7.png"
            );
          }
          // Fetch latest data from API
          const profile_data = await fetchCustomerProfile(user.user_data.id); // Await the Promise

          setCustomerProfile(profile_data); // Store fetched data in state
          // Set default image when profile is fetched
          setImagePreview(
            profile_data?.profileImagePath ||
              "https://bootdey.com/img/Content/avatar/avatar7.png"
          );
          localStorage.setItem("customerProfile", JSON.stringify(profile_data)); // Save to localStorage
        } catch (error) {
          console.error("Error fetching profile:", error);
        }
      }
    };
    fetchProfile();
  }, [user, profileUpdated]);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file)); // Generate preview URL
      formik.setFieldValue("profileimage", file); // Store file in Formik
    }
  };
  const inputStyles = (isEditing) => ({
    ...(isEditing
      ? {} // No style changes for outlined variant
      : {
          "& .MuiInput-underline:before": {
            borderBottom: "none !important"
          },
          "& .MuiInput-underline:after": {
            borderBottom: "none !important"
          },
          "& .MuiInput-underline:hover:before": {
            borderBottom: "none !important"
          },
          "& .Mui-focused": {
            outline: "none !important",
            border: "none !important",
            boxShadow: "none !important"
          },
          "& .MuiInputBase-input": {
            outline: "none !important",
            border: "none !important",
            boxShadow: "none !important"
          }
        })
  });
  //Handle Form Submission
  const handleCustomerDetails = async (values) => {
    console.log("Form Submitted");
    const formData = new FormData();
    formData.append("file", values.profileimage); // Image file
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
    formData.append("user_id", user.user_data.id);
    try {
      const response = await updateCustomerDetails(formData, user.user_data.id);
      // Trigger re-fetch in useEffect
      setProfileUpdated((prev) => !prev);
      toast.success(response, {
        position: "top-center"
      });
    } catch (error) {
      toast.error(error.message, {
        position: "top-center"
      });
    }
    setIsEditing(false);
  };

  // Get initial values based on customerProfile or user data
  const getInitialValues = () => {
    return {
      username: customerProfile?.email || user.user_data.email,
      profileimage: customerProfile?.profileImagePath || "",
      name: customerProfile?.name || user.user_data.name,
      email: customerProfile?.email || user.user_data.email,
      phone: customerProfile?.phone || "",
      alternate_number: customerProfile?.alternateNumber || "",
      district: customerProfile?.district || "",
      tal: customerProfile?.tal || "",
      area: customerProfile?.area || "",
      house_no: customerProfile?.houseNo || "",
      floor: customerProfile?.floor || "",
      extra: customerProfile?.extra || "",
      password: ""
    };
  };

  const formik = useFormik({
    initialValues: getInitialValues(),
    validationSchema: profilevalidationSchema,
    onSubmit: handleCustomerDetails,
    enableReinitialize: true // Now safe to use since initialValues are stable
  });
  // Reset form when canceling edit
  const handleCancel = () => {
    formik.resetForm({
      values: getInitialValues()
    });
    setImagePreview(
      customerProfile?.profileImagePath ||
        "https://bootdey.com/img/Content/avatar/avatar7.png"
    );
    setIsEditing(false);
  };
  return (
    <>
      <PageTitle
        title={"Profile"}
        desc={
          "View and manage your personal details, update account settings, and customize your preferences."
        }
      />
      <form onSubmit={formik.handleSubmit}>
        <div className="container mt-5 ">
          <div className={`main-body`}>
            <div className="row gutters-sm">
              <div className="col-md-4 mb-3">
                <Paper className="card ">
                  <div className="card-body">
                    <div className="d-flex flex-column align-items-center text-center ">
                      <div className="position-relative text-center">
                        <img
                          src={imagePreview}
                          alt="Admin"
                          className="rounded-circle "
                          width="150"
                          style={{
                            marginLeft: 0,
                            objectFit: "cover",
                            position: "relative"
                          }}
                        />
                        {isEditing && (
                          <div
                            style={{
                              position: "absolute",
                              bottom: "40%",
                              right: "15%",
                              background: "rgba(230, 232, 234, 0.7)",
                              borderRadius: "50%",
                              padding: "5px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              cursor: "pointer"
                            }}
                          >
                            <Tooltip title="Upload Profile Image">
                              <IconButton component="label">
                                <FontAwesomeIcon icon={faCamera} size="lg" />
                                <input
                                  type="file"
                                  name="profileimage"
                                  accept="image/*"
                                  hidden
                                  onChange={handleImageChange} // Handle File Change
                                />
                              </IconButton>
                            </Tooltip>
                          </div>
                        )}
                        <div className="mt-3">
                          <h4>
                            {customerProfile?.name || user.user_data.name}
                          </h4>
                          <p className="text-secondary mb-1">
                            {customerProfile?.email || user.user_data.email}
                          </p>
                          <p className="text-muted font-size-sm">
                            Contact:{customerProfile?.phone}
                          </p>
                        </div>
                        {formik.touched.profileimage &&
                          formik.errors.profileimage && (
                            <div className="text-danger">
                              {formik.errors.profileimage}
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
                          size="small"
                          slotProps={{
                            input: { readOnly: isEditing ? false : true }
                          }}
                          id="username"
                          variant={isEditing ? "outlined" : "standard"}
                          value={formik.values.username}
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
                          sx={inputStyles(isEditing)}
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
                          size="small"
                          slotProps={{
                            input: { readOnly: isEditing ? false : true }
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
                          sx={inputStyles(isEditing)}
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

                      <div className="col-sm-7">
                        <TextField
                          name="name"
                          id="name"
                          size="small"
                          type="text"
                          slotProps={{
                            input: { readOnly: isEditing ? false : true }
                          }}
                          variant={isEditing ? "outlined" : "standard"}
                          value={formik.values.name}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          error={
                            formik.touched.name && Boolean(formik.errors.name)
                          }
                          helperText={formik.touched.name && formik.errors.name}
                          className="w-100 text-secondary"
                          sx={inputStyles(isEditing)}
                        />
                      </div>
                    </div>
                    <hr />
                    <div className="row">
                      <div className="col-sm-3">
                        <h6 className="mt-1">Email</h6>
                      </div>

                      <div className="col-sm-7">
                        <TextField
                          name="email"
                          type="email"
                          size="small"
                          slotProps={{
                            input: { readOnly: isEditing ? false : true }
                          }}
                          id="email"
                          variant={isEditing ? "outlined" : "standard"}
                          value={formik.values.email}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          error={
                            formik.touched.email && Boolean(formik.errors.email)
                          }
                          helperText={
                            formik.touched.email && formik.errors.email
                          }
                          className="w-100 text-secondary"
                          sx={inputStyles(isEditing)}
                        />
                      </div>
                    </div>
                    <hr />
                    <div className="row">
                      <div className="col-sm-3">
                        <h6 className="mt-1">Phone</h6>
                      </div>

                      <div className="col-sm-7">
                        <TextField
                          name="phone"
                          type="number"
                          size="small"
                          slotProps={{
                            input: {
                              input: { readOnly: isEditing ? false : true },
                              maxLength: 10 // Setting max length to 10
                            }
                          }}
                          id="phone"
                          variant={isEditing ? "outlined" : "standard"}
                          value={formik.values.phone} // Keep controlled behavior
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          error={
                            formik.touched.phone && Boolean(formik.errors.phone)
                          }
                          helperText={
                            formik.touched.phone && formik.errors.phone
                          }
                          className="w-100 text-secondary"
                          sx={inputStyles(isEditing)}
                        />
                      </div>
                    </div>
                    <hr />
                    <div className="row">
                      <div className="col-sm-3">
                        <h6 className="mt-1">Alternative Number</h6>
                      </div>

                      <div className="col-sm-7">
                        <TextField
                          name="alternate_number"
                          type="number"
                          size="small"
                          slotProps={{
                            input: {
                              input: { readOnly: isEditing ? false : true },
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
                          sx={inputStyles(isEditing)}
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

                      <div className="col-sm-7">
                        <TextField
                          name="district"
                          type="text"
                          size="small"
                          slotProps={{
                            input: { readOnly: isEditing ? false : true }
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
                          sx={inputStyles(isEditing)}
                        />
                      </div>
                    </div>
                    <hr />
                    <div className="row">
                      <div className="col-sm-3">
                        <h6 className="mt-1">Tal</h6>
                      </div>

                      <div className="col-sm-7">
                        <TextField
                          name="tal"
                          type="text"
                          size="small"
                          slotProps={{
                            input: { readOnly: isEditing ? false : true }
                          }}
                          id="tal"
                          variant={isEditing ? "outlined" : "standard"}
                          value={formik.values.tal}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          error={
                            formik.touched.tal && Boolean(formik.errors.tal)
                          }
                          helperText={formik.touched.tal && formik.errors.tal}
                          className="w-100 text-secondary"
                          sx={inputStyles(isEditing)}
                        />
                      </div>
                    </div>
                    <hr />
                    <div className="row">
                      <div className="col-sm-3">
                        <h6 className="mt-1">Area</h6>
                      </div>

                      <div className="col-sm-7">
                        <TextField
                          name="area"
                          type="text"
                          size="small"
                          slotProps={{
                            input: { readOnly: isEditing ? false : true }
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
                          sx={inputStyles(isEditing)}
                        />
                      </div>
                    </div>
                    <hr />
                    <div className="row">
                      <div className="col-sm-3">
                        <h6 className="mt-1">Floor</h6>
                      </div>

                      <div className="col-sm-7">
                        <TextField
                          type="text"
                          name="floor"
                          size="small"
                          slotProps={{
                            input: { readOnly: isEditing ? false : true }
                          }}
                          id="floor"
                          variant={isEditing ? "outlined" : "standard"}
                          value={formik.values.floor}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          error={
                            formik.touched.floor && Boolean(formik.errors.floor)
                          }
                          helperText={
                            formik.touched.floor && formik.errors.floor
                          }
                          className="w-100 text-secondary"
                          sx={inputStyles(isEditing)}
                        />
                      </div>
                    </div>
                    <hr />
                    <div className="row">
                      <div className="col-sm-3">
                        <h6 className="mt-1">House No</h6>
                      </div>
                      <div className="col-sm-7">
                        <TextField
                          type="number"
                          name="house_no"
                          size="small"
                          slotProps={{
                            input: { readOnly: isEditing ? false : true }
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
                          sx={inputStyles(isEditing)}
                        />
                      </div>
                    </div>

                    <hr />
                    <div className="row">
                      <div className="col-sm-3">
                        <h6 className="mt-1">Extra</h6>
                      </div>

                      <div className="col-sm-7">
                        <TextField
                          type="text"
                          name="extra"
                          size="small"
                          multiline
                          maxRows={4}
                          slotProps={{
                            input: { readOnly: isEditing ? false : true }
                          }}
                          id="extra"
                          variant={isEditing ? "outlined" : "standard"}
                          value={formik.values.extra}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          error={
                            formik.touched.extra && Boolean(formik.errors.extra)
                          }
                          helperText={
                            formik.touched.extra && formik.errors.extra
                          }
                          className="w-100 text-secondary"
                          sx={inputStyles(isEditing)}
                        />
                      </div>
                    </div>
                    <hr />
                    <div className="row">
                      <div className="col-sm-12 d-flex justify-content-start gap-4 mx-3">
                        {isEditing ? (
                          <>
                            <Button
                              type="submit" // This submits the form
                              variant="contained"
                              sx={{ background: "#021123", color: "#fff" }}
                            >
                              Save
                            </Button>
                            <Button
                              type="button" // This submits the form
                              variant="outlined"
                              onClick={handleCancel}
                            >
                              Cancel
                            </Button>
                          </>
                        ) : (
                          <Button
                            type="button"
                            variant="outlined"
                            sx={{ textTransform: "capitalize" }}
                            onClick={(e) => {
                              e.preventDefault(); // Extra safety
                              setIsEditing(true);
                            }}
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
        </div>
      </form>
    </>
  );
};

export default Profile;
