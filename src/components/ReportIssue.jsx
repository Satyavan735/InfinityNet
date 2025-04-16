/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Divider,
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography
} from "@mui/material";
import { PageTitle } from "./ContentSections";
import { Formik, Form } from "formik";
import * as Yup from "yup"; // Import Yup for validation
import { activePlanService, issueService } from "../api/api";
import { toast } from "react-toastify";
import { useAuth } from "../api/useAuth";

const ReportIssue = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [activePlans, setActivePlans] = useState(null);
  const loadActivePlan = async () => {
    try {
      setLoading(true);
      const response = await activePlanService.getActivePlanByUserID(
        user.user_data.id
      );
      // Add serial numbers to each item
      const dataWithSerialNumbers = response.data.map((item, index) => ({
        ...item,
        srNo: index + 1 // 1-based indexing
      }));
      setActivePlans(dataWithSerialNumbers);
    } catch (err) {
      console.error("Error loading active plan:");
    } finally {
      setLoading(false);
    }
  };

  console.log(user);
  const initialValues = {
    userId: user.user_data.id || "",
    customerName: user.user_data.name || "",
    customerEmail: user.user_data.email || "",
    connectionId: "",
    issue: ""
  };

  // Yup validation schema
  const validationSchema = Yup.object({
    customerName: Yup.string().required("Name is required"),
    customerEmail: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    connectionId: Yup.string().required("Connection ID is required"),
    issue: Yup.string().required("Issue description is required")
  });

  const handleSubmit = async (values, { resetForm }) => {
    console.log(values);
    try {
      const response = await issueService.createIssue(values);
      console.log("Issue submitted:", response.data);
      toast.success("Issue reported successfully.", {
        position: "bottom-right"
      });
      resetForm();
    } catch (error) {
      console.error("Error reporting issue:", error);
      toast.error("Failed to report the issue. Please try again.", {
        position: "bottom-right"
      });
    }
  };
  useEffect(() => {
    loadActivePlan();
  }, []);
  return (
    <>
      <PageTitle
        title={"Report an Issue"}
        desc={
          "Submit service-related problems or billing concerns for quick resolution"
        }
      />
      <section id="contact" className="contact section section-padding">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row gy-4">
            <div className="col-lg-8 mx-auto">
              <Paper elevation={2} sx={{ p: 3 }}>
                <Typography
                  variant="h5"
                  gutterBottom
                  sx={{ fontWeight: "bold", color: "primary.main" }}
                >
                  Report Connectivity Issue
                </Typography>
                <Divider sx={{ mb: 3 }} />

                <Formik
                  initialValues={initialValues}
                  validationSchema={validationSchema} // Add validation schema here
                  onSubmit={handleSubmit}
                >
                  {({
                    values,
                    touched,
                    errors,
                    handleChange,
                    handleBlur,
                    isSubmitting,
                    enableReinitialize
                  }) => (
                    <Form>
                      <Grid container spacing={2} sx={{ mb: 2 }}>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            fullWidth
                            type="text"
                            name="customerName"
                            label="Your Name"
                            variant="outlined"
                            margin="dense"
                            value={values.customerName} // bind value to Formik value
                            onChange={handleChange} // bind onChange
                            onBlur={handleBlur} // bind onBlur
                            sx={{
                              fontSize: "14px",
                              "& .MuiOutlinedInput-root": {
                                borderRadius: 0,
                                fontSize: "14px"
                              },
                              "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
                                {
                                  borderColor: "#68a4c4"
                                },
                              "& label.Mui-focused": {
                                color: "#68a4c4"
                              }
                            }}
                            slotProps={{
                              input: {
                                style: { fontSize: "14px" }
                              }
                            }}
                            error={
                              touched.customerName &&
                              Boolean(errors.customerName)
                            }
                            helperText={
                              touched.customerName && errors.customerName
                            }
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <FormControl
                            fullWidth
                            margin="dense"
                            error={
                              touched.connectionId &&
                              Boolean(errors.connectionId)
                            }
                            sx={{
                              "& .MuiOutlinedInput-root": {
                                borderRadius: 0,
                                fontSize: "14px"
                              },
                              "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
                                {
                                  borderColor: "#68a4c4"
                                },
                              "& .MuiInputLabel-root.Mui-focused": {
                                color: "#68a4c4"
                              }
                            }}
                          >
                            <InputLabel id="connectionId-label">
                              Connection ID
                            </InputLabel>
                            <Select
                              labelId="connectionId-label"
                              name="connectionId"
                              value={values.connectionId}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              label="Connection ID"
                              disabled={loading || !activePlans?.length}
                              sx={{ fontSize: "13px" }}
                            >
                              {activePlans?.map((plan) => (
                                <MenuItem
                                  key={plan.connectionId}
                                  value={plan.connectionId}
                                >
                                  {plan.connectionId}
                                </MenuItem>
                              ))}
                            </Select>
                            <FormHelperText>
                              {touched.connectionId && errors.connectionId}
                            </FormHelperText>
                          </FormControl>
                        </Grid>
                      </Grid>

                      <Box sx={{ mb: 2 }}>
                        <TextField
                          fullWidth
                          name="customerEmail"
                          label="Your Email"
                          type="email"
                          variant="outlined"
                          margin="dense"
                          value={values.customerEmail} // bind value to Formik value
                          onChange={handleChange} // bind onChange
                          onBlur={handleBlur} // bind onBlur
                          sx={{
                            fontSize: "14px",
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 0,
                              fontSize: "14px"
                            },
                            "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
                              {
                                borderColor: "#68a4c4"
                              },
                            "& label.Mui-focused": {
                              color: "#68a4c4"
                            }
                          }}
                          slotProps={{
                            input: {
                              style: { fontSize: "14px" }
                            }
                          }}
                          error={
                            touched.customerEmail &&
                            Boolean(errors.customerEmail)
                          }
                          helperText={
                            touched.customerEmail && errors.customerEmail
                          }
                        />
                      </Box>

                      <Box sx={{ mb: 2 }}>
                        <TextField
                          type="text"
                          fullWidth
                          name="issue"
                          label="Connectivity Issue"
                          variant="outlined"
                          margin="dense"
                          multiline
                          rows={4}
                          value={values.issue} // bind value to Formik value
                          onChange={handleChange} // bind onChange
                          onBlur={handleBlur} // bind onBlur
                          sx={{
                            fontSize: "14px",
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 0,
                              fontSize: "14px"
                            },
                            "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
                              {
                                borderColor: "#68a4c4"
                              },
                            "& label.Mui-focused": {
                              color: "#68a4c4"
                            }
                          }}
                          slotProps={{
                            input: {
                              style: { fontSize: "14px" }
                            }
                          }}
                          error={touched.issue && Boolean(errors.issue)}
                          helperText={touched.issue && errors.issue}
                        />
                      </Box>

                      <Box sx={{ textAlign: "center", mt: 3 }}>
                        <Button
                          type="submit"
                          variant="contained"
                          size="large"
                          disabled={isSubmitting}
                          sx={{
                            backgroundColor: "#68a4c4",
                            textTransform: "none",
                            px: 4,
                            py: 1,
                            fontSize: "1rem",
                            borderRadius: "20px",
                            "&:hover": {
                              backgroundColor: "#5a94b2"
                            }
                          }}
                        >
                          Report Issue
                        </Button>
                      </Box>
                    </Form>
                  )}
                </Formik>
              </Paper>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ReportIssue;
