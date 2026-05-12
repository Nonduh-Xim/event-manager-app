import { useFormik } from "formik";
import * as Yup from "yup";


export default function Login({ totalPrice }) {

  const formik = useFormik({

    initialValues: {
      email: "",
      password: ""
    },

    validationSchema: Yup.object({

      email: Yup.string()
        .email("Invalid email")
        .required("Email is required"),

      password: Yup.string()
        .min(8, "Minimum 8 characters")
        .required("Password is required")

    }),

    onSubmit: (values) => {

      console.log(values);

      alert("Login Successful!");

    }

  });

  return (

    <div className="form-container">

      {totalPrice > 0 && (
        <TotalPrice totalPrice={totalPrice} />
      )}
      <h1>Login</h1>

      <form onSubmit={formik.handleSubmit}>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        {formik.touched.email && formik.errors.email ? (
          <p className="error">{formik.errors.email}</p>
        ) : null}

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        {formik.touched.password && formik.errors.password ? (
          <p className="error">{formik.errors.password}</p>
        ) : null}

        <button type="submit">
          Login
        </button>

      </form>

    </div>

  );
}
