import React from "react";
import { useNavigate } from "react-router-dom";
import { axiosInstance } from "../lib/axios";
import { toast } from "react-toastify";
const Signin = () => {
const [formData,setFormData] = React.useState({
    email:"",
    password:""
})  

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    console.log(name, value, "name:value");
  }
    const navigate = useNavigate();
    const handleSignin = async() => {
      try {
        const response = await axiosInstance.post(`/signin`, formData);
        console.log(response, "signin response");
        toast.success(response.data?.message || "Signin successful");
          navigate("/home");
      } catch (error) {
        console.log(error, "err");
        toast.error(error.response?.message || error.response?.data?.message || "Signin failed");
      }
    }
  return (
    <div className="min-h-screen  text-primary flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-80">
        <h2 className="text-2xl font-bold text-center mb-6">Sign In</h2>

        <input
          type="email"
          placeholder="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full mb-3 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
        />    
         
        <input
          type="password"
          placeholder="Password"
          name="password"
          value={formData.password}   
          onChange={handleChange}
          className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
        />

        <button className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
        onClick={handleSignin}
        >
          Login
        </button>

        <p className="text-sm text-center mt-4">
          Don't have an account?{" "}
          <span className="text-blue-500 cursor-pointer" onClick={() => navigate("/signup")}>
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Signin;
