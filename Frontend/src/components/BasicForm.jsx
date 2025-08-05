import { basicSchema } from '../schemas';
import { useFormik } from 'formik';
import { useNavigate } from "react-router-dom";

const onSubmit = () => {
  conaole.log("submitted")
};

const BasicForm = () => {
  const navigate = useNavigate();
  const formik = useFormik({

    initialValues: {
      age: "",
      email: "",
      password: "",
      confirmPassword: ""
    },
    validationSchema: basicSchema,
    onSubmit: (values) => {
      console.log("form info:", values);
      navigate('/home');
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#121212]">
      <form
        onSubmit={formik.handleSubmit}
        className="bg-[#1e1e1e] p-8 rounded-xl shadow-md w-full max-w-md border border-green-500"
      >
        <h2 className="text-2xl text-green-400 mb-6 text-center font-bold">ThinkBoard SignUp</h2>

        <label className="block text-gray-300 mb-1">Age</label>
        <input
          type="number"
          id="age"
          placeholder='Age'
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.age}
          className={`w-full mb-4 px-4 py-2 rounded-md bg-[#2a2a2a] text-white border ${formik.errors.age && formik.touched.age ? 'border-red-500' : 'border-gray-600'} focus:outline-none focus:ring-2 focus:ring-green-400`}
        />
        {formik.errors.age && formik.touched.age && (
          <div className="text-red-500 text-sm mb-4">{formik.errors.age}</div>
        )}

        <label className="block text-gray-300 mb-1">Email</label>
        <input
          type="email"
          id="email"
          placeholder='Email'
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.email}
          className={`w-full mb-4 px-4 py-2 rounded-md bg-[#2a2a2a] text-white border ${formik.errors.email && formik.touched.email ? 'border-red-500' : 'border-gray-600'} focus:outline-none focus:ring-2 focus:ring-green-400`}
        />
        {formik.errors.email && formik.touched.email && (
          <div className="text-red-500 text-sm mb-4">{formik.errors.email}</div>
        )}

        <label className="block text-gray-300 mb-1">Password</label>
        <input
          type="password"
          id="password"
          placeholder='Password'
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.password}
          className={`w-full mb-4 px-4 py-2 rounded-md bg-[#2a2a2a] text-white border ${formik.errors.password && formik.touched.password ? 'border-red-500' : 'border-gray-600'} focus:outline-none focus:ring-2 focus:ring-green-400`}
        />
        {formik.errors.password && formik.touched.password && (
          <div className="text-red-500 text-sm mb-4">{formik.errors.password}</div>
        )}

        <label className="block text-gray-300 mb-1">ConfirmPassword</label>
        <input
          type="Password"
          id="confirmPassword"
          placeholder='Password'
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.confirmPasswordpassword}
          className={`w-full mb-4 px-4 py-2 rounded-md bg-[#2a2a2a] text-white border ${formik.errors.confirmPassword && formik.touched.confirmPassword ? 'border-red-500' : 'border-gray-600'} focus:outline-none focus:ring-2 focus:ring-green-400`}
        />
        {formik.errors.confirmPassword && formik.touched.confirmPassword && (
          <div className="text-red-500 text-sm mb-4">{formik.errors.confirmPassword}</div>
        )}


        <button
          type="submit"
          className="w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition"
        >
          ورود
        </button>
      </form>
    </div>
  );
};

export default BasicForm;
