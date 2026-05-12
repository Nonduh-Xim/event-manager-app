import { useFormik } from "formik";
import * as Yup from "yup";

export default function Register({ totalPrice }) {

  const formik = useFormik({

    initialValues: {
      firstName: "",
      surname: "",
      email: "",
      password: "",
      confirmPassword: "",
    },

    validationSchema: Yup.object({

      firstName: Yup.string()
        .max(15, "Must be 15 characters or less")
        .required("First name is required"),

      surname: Yup.string()
        .max(20, "Must be 20 characters or less")
        .required("Surname is required"),

      email: Yup.string()
        .email("Invalid email")
        .required("Email is required"),

      password: Yup.string()
        .min(8, "Minimum 8 characters")
        .matches(/[a-z]/, "Needs lowercase letter")
        .matches(/[A-Z]/, "Needs uppercase letter")
        .matches(/[0-9]/, "Needs number")
        .matches(
          /[!@#$%^&*]/,
          "Needs special character"
        )
        .required("Password is required"),

      confirmPassword: Yup.string()
        .oneOf(
          [Yup.ref("password"), null],
          "Passwords must match"
        )
        .required("Confirm your password"),
    }),

    onSubmit: (values) => {

      console.log(values);

      alert("Registration Successful!");

    },
  });

  return (

    <div className="form-container">

      {totalPrice > 0 && (
        <TotalPrice totalPrice={totalPrice} />
      )}

      <h1>Register</h1>

      <form onSubmit={formik.handleSubmit}>

        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={formik.values.firstName}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        {formik.touched.firstName &&
        formik.errors.firstName ? (
          <p className="error">
            {formik.errors.firstName}
          </p>
        ) : null}

        <input
          type="text"
          name="surname"
          placeholder="Surname"
          value={formik.values.surname}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        {formik.touched.surname &&
        formik.errors.surname ? (
          <p className="error">
            {formik.errors.surname}
          </p>
        ) : null}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        {formik.touched.email &&
        formik.errors.email ? (
          <p className="error">
            {formik.errors.email}
          </p>
        ) : null}

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        {formik.touched.password &&
        formik.errors.password ? (
          <p className="error">
            {formik.errors.password}
          </p>
        ) : null}

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formik.values.confirmPassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        {formik.touched.confirmPassword &&
        formik.errors.confirmPassword ? (
          <p className="error">
            {formik.errors.confirmPassword}
          </p>
        ) : null}

        <button type="submit">
          Register
        </button>

      </form>

    </div>
  );
}
