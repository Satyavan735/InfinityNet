import * as yup from "yup";
export const validationSchema = yup.object({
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
    .required("Profile image is required")
    .test("fileSize", "File size should be less than 2MB", value => {
      return value && value.size <= 2 * 1024 * 1024; // 2MB limit
    })
    .test("fileType", "Only JPG, PNG, and JPEG formats are allowed", value => {
      return (
        value && ["image/jpeg", "image/png", "image/jpg"].includes(value.type)
      );
    }),
  confirmpassword: yup
    .string("Confirm your password")
    .oneOf([yup.ref("password"), null], "Passwords must match")
    .required("Confirm Password is required")
});
