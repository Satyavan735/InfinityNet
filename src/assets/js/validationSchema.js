import * as yup from "yup";
export const profilevalidationSchema = yup.object({
  name: yup.string("Enter your name").required("Name is required"),
  email: yup
    .string("Enter your email")
    .email("Enter a valid email")
    .required("Email is required"),
  password: yup
    .string("Enter your password")
    .min(8, "Password should be of minimum 8 characters length"),
  profileimage: yup
    .mixed()
    .nullable() // Allows null values initially
    .test("fileSize", "File size should be less than 2MB", value => {
      if (!value || typeof value === "string") return true; // Ignore validation if no file is selected
      return value.size <= 2 * 1024 * 1024; // Validate only if a file is chosen
    })
    .test("fileType", "Only JPG, PNG, and JPEG formats are allowed", value => {
      if (!value || typeof value === "string") return true; // Ignore validation if no file is selected
      return ["image/jpeg", "image/png", "image/jpg"].includes(value.type);
    }),
  phone: yup
    .string("Enter your phone number")
    .matches(/^\d{10}$/, "Phone number must be exactly 10 digits"),

  alternate_number: yup
    .string("Enter your alternate phone number")
    .matches(/^\d{10}$/, "Alternate phone number must be exactly 10 digits")
});

export const personalDetailsSchema = yup.object().shape({
  personalDetails: yup.object().shape({
    name: yup.string("Enter your name").required("Name is required"),
    email: yup
      .string("Enter your email")
      .email("Enter a valid email")
      .required("Email is required"),
    phone: yup
      .string("Enter your phone number")
      .matches(/^\d{10}$/, "Phone number must be exactly 10 digits")
      .required("Phone number is required"),
    alternate_number: yup
      .string("Enter your alternate phone number")
      .matches(/^\d{10}$/, "Alternate phone number must be exactly 10 digits")
  })
});

export const addressDetailsSchema = yup.object().shape({
  addressDetails: yup.object().shape({
    address: yup.string().required("Address is required"),
    house_no: yup.string().required("House number is required"),
    floor: yup.string().required("Floor number is required"),
    tal: yup.string().required("Tal is required"),
    district: yup.string().required("District is required"),
    city: yup.string().required("City is required"),
    state: yup.string().required("State is required"),
    zip: yup.string().required("Zip code is required"),
    country: yup.string().required("Country is required")
  })
});
export const validationSchema = [personalDetailsSchema, addressDetailsSchema];
