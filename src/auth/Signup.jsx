import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { axiosInstance } from "../lib/axios";
import { toast, ToastContainer } from "react-toastify";
import Otp from "./Otp";
import Modal from "../components/Modal";

const Signup = () => {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
    const [formData, setFormData] = useState({
        name:"",
        email:"",
        password:"",
        c_password:""
    })

    const handleChange = (e) => {
        const {name, value} = e.target
        setFormData({
            ...formData,
            [name]: value
        })
        console.log(name, value ,"name:value")
    }
    const navigate = useNavigate();
    const handleSignup = () => {
        navigate("/signin");
    }

    const handleSubmit = async () => {
      try {
        const response = await axiosInstance.post(`/signup`, formData);
        console.log(response, "signup response");
        setFormData({
          name: "",
          email: "",
          password: "",
          c_password: "",
        });
        setEmail(formData.email);
        toast.success(response.data?.message || "Otp sent to your email");
        setOpen(true);  
      } catch (error) {
        console.log(error,"err");
        toast.error(error.response?.message || error.response?.data?.message || "Signup failed");
      }
    }

  return (
    <div className="min-h-screen flex items-center justify-center text-gray-800 bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-80">
        <h2 className="text-2xl font-bold text-center mb-6">Sign Up</h2>

        <input
          type="text"
          name="name"
          value={formData.name}
          placeholder="Name"
          className="w-full mb-3 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          value={formData.email}
          placeholder="Email"
          onChange={handleChange}
          className="w-full mb-3 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
        />

        <input
          type="password"
          name="password"
          value={formData.password}
          placeholder="Password"
          onChange={handleChange}
          className="w-full mb-3 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
        />

        <input
          type="password"
          name="c_password"
          value={formData.c_password}
          onChange={handleChange}
          placeholder="Confirm Password"
          className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
        />

        <button
          className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
          onClick={handleSubmit}
        >
          Create Account
        </button>

        <p className="text-sm text-center mt-4">
          Already have an account?{" "}
          <span className="text-blue-500 cursor-pointer" onClick={handleSignup}>
            Sign In
          </span>
        </p>
      </div>
      <ToastContainer />

      {/* OTP Modal */}
      {open && (
        <Modal isOpen={open} onClose={() => setOpen(false)}>
          <Otp
            email={email}
          />
        </Modal>
      )}
    </div>
  );
};

export default Signup;
