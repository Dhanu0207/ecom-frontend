import React from 'react'
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { AiOutlineLogin } from "react-icons/ai";
import InputField from "../shared/InputField";
import { useDispatch } from "react-redux";
import { authenticateSignInuser, registerNewUser } from "../../store/reducers/actions";
import toast from "react-hot-toast";
import { FaUserPlus } from 'react-icons/fa';
import { RegisterImg, SignUpImg } from '../../utils/constants';

const Register = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
   const[loader, setLoader] =useState(false);
   const {
    register,
    handleSubmit,
    reset,
    formState: {errors},
   } = useForm({
    mode: "onTouched",
   });

   const registerHandler = async (data) => {
    console.log("Register Click");
    dispatch(registerNewUser(data, toast, reset, navigate, setLoader));
   };
   return (
  <div className="min-h-[calc(100dvh-70px)] flex">

    {/* LEFT SIDE */}
   <div className="hidden lg:flex w-[60%] relative overflow-hidden">
  <img
    src={RegisterImg}
    alt="Register"
    className="w-full h-full object-cover animate-banner"
  />


      <div className="absolute inset-0 bg-black/50 flex flex-col justify-center px-16">
        <h1 className="text-white text-6xl font-black">
          Join
          <br />
          D-SHOP
        </h1>

        <p className="text-white/80 mt-4 text-lg max-w-md">
          Create your account and unlock premium shopping experiences.
        </p>
      </div>

    </div>

    {/* RIGHT SIDE */}
    <div className="
      w-full
      lg:w-1/2

      flex
      items-center
      justify-center

      bg-gradient-to-br
      from-slate-950
      via-slate-900
      to-black

      p-4
    ">

      <form
        onSubmit={handleSubmit(registerHandler)}
        className="
          w-full
          max-w-md

          bg-white/10
          backdrop-blur-xl

          border
          border-white/20

          rounded-3xl

          shadow-[0_8px_32px_rgba(0,0,0,0.35)]

          p-8

          hover:bg-white/15
          transition-all
          duration-300
        "
      >

        <div className="flex flex-col items-center mb-8">

          <div
            className="
              h-20
              w-20

              rounded-full

              bg-gradient-to-r
              from-purple-600
              to-pink-500

              flex
              items-center
              justify-center

              shadow-lg
            "
          >
            <FaUserPlus className="text-white text-4xl" />
          </div>

          <h1 className="text-white text-4xl font-black mt-4">
            Create Account
          </h1>

          <p className="text-white/70 mt-2">
            Start your shopping journey today
          </p>

        </div>

        <div className="flex flex-col gap-4">

          <InputField
            label="Username"
            required
            id="username"
            type="text"
            message="*Username is required"
            placeholder="Enter your Username"
            register={register}
            errors={errors}
          />

          <InputField
            label="Email"
            required
            id="email"
            type="email"
            message="*Email is required"
            placeholder="Enter your Email"
            register={register}
            errors={errors}
          />

          <InputField
            label="Password"
            required
            id="password"
            min={6}
            type="password"
            message="*Password is required"
            placeholder="Enter your Password"
            register={register}
            errors={errors}
          />

        </div>

        <button
          disabled={loader}
          type="submit"
          className="
            mt-6
            w-full

            py-3

            rounded-xl

            bg-gradient-to-r
            from-purple-600
            to-pink-500

            text-white
            font-bold

            hover:scale-[1.02]
            hover:shadow-lg

            transition-all
            duration-300
          "
        >
          {loader ? "Creating Account..." : "Register"}
        </button>

        <p className="text-center text-white/70 mt-6">
          Already have an account?

          <Link
            to="/login"
            className="
              ml-2
              text-purple-400
              font-semibold

              hover:text-pink-400
              transition-all
            "
          >
            Login
          </Link>
        </p>

      </form>

    </div>

  </div>
);  
}

export default Register;
// return(
//         <div className="min-h-[calc(100dvh-70px)] flex justify-center items-center">
//             <form onSubmit={handleSubmit(registerHandler)}
//             className="sm:w-[450px] w-[360px] shadow-custom py-8 sm:px-8 px-4 rounded-md">
//               <div className="flex flex-col items-center justify-center">
//                 <FaUserPlus className="text-slate-800 text-5xl"/>
//                 <h1 className="text-slate-800 text-center font-montserrat lg:text-3xl text-2xl font-bold">
//                     Register Here
//                 </h1>
//                 </div> 
//                 <hr className="mt-2 mb-5 text-black "/>
//                  <div className="flex flex-col gap-3">
//                     <InputField  
//                     label="Username"
//                     required
//                     id="username"
//                     type='text'
//                     message="*Username is required"
//                     placeholder="Enter your Username"
//                     register={register}
//                     errors={errors}
//                       />
//                        <InputField 
//                     label="Email"
//                     required
//                     id="email"
//                     type='email'
//                     message="*email is required"
//                     placeholder="Enter your email "
//                     register={register}
//                     errors={errors}
//                       /> 
//                  <InputField 
//                     label="Password"
//                     required
//                     id="password"
//                     min={6}
//                     type='password'
//                     message="*password is required"
//                     placeholder="Enter your Password "
//                     register={register}
//                     errors={errors}
//                       />

//                     </div> 
//                     <button
//                     disabled={loader}
//                     className="bg-blue-600 text-white w-full py-2 rounded-md
//                      flex gap-2 items-center justify-center font-semibold
//                       text-white w-full py-2 hover:text-slate-400 transition-colors duration-100 rounded-sm my-3"
//                     type="submit">
//                         { loader ? (
//                           <>Loading... </>  
//                         ):(
//                            <>Register</> 
//                         )}
                 
//                     </button>
//                     <p className="text-center text-sm text-slate-700 mt-6">
//                         Already have an account? 
//                         <Link className="font-semibold underline hover:text-black"
//                         to="/login">
//                         <span>Login</span>
//                         </Link>
//                     </p>
//             </form>
//         </div>
//     );