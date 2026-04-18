import React, { useRef, useState } from "react";
import { toast } from "react-toastify";
import { axiosInstance } from "../lib/axios";
import { useNavigate } from "react-router-dom";

const Otp = ({email}) => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputsRef = useRef([]);

  const navigate = useNavigate();

  const handleChange = (e, index) => {
    const value = e.target.value;

    // allow only numbers
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // move to next input
    if (value && index < 3) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    // move back on backspace
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

 const handleVerify = async () => {
   try {
     const finalOtp = otp.join("");

     const response = await axiosInstance.post("/verify-otp", {
       Otp: finalOtp,
       email:email
     });

     console.log(response.data, "resp");

     toast.success(response.data?.message || "OTP verified successfully!");

     navigate("/signin");
   } catch (error) {
     console.log(error, "error");

     toast.error(error.response?.data?.message || "OTP verification failed");
   }
 };

  return (
    <div className="= flex items-center justify-center text-gray-800">
      <div className="text-center">
        <h2 className="text-xl font-bold mb-2">Verify OTP</h2>

        <p className="text-sm text-gray-500 mb-6">
          Enter the 4-digit code sent to your email
        </p>

        {/* OTP Inputs */}
        <div className="flex justify-center gap-3 mb-6">
          {otp.map((val, index) => (
            <input
              key={index}
              ref={(el) => (inputsRef.current[index] = el)}
              value={val}
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              maxLength={1}
              className="w-12 h-12 border rounded-lg text-center text-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          ))}
        </div>

        {/* Button */}
        <button
          onClick={handleVerify}
          className="w-full cursor-pointer bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
        >
          Verify OTP
        </button>

        {/* Resend */}
        <p className="text-sm mt-4 text-gray-500">
          Didn’t receive code?{" "}
          <span className="text-blue-500 cursor-pointer">Resend</span>
        </p>
      </div>
    </div>
  );
};

export default Otp;
