import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { AiOutlineLogin } from "react-icons/ai";
import InputField from "../shared/InputField";
import { useDispatch } from "react-redux";
import { authenticateSignInuser } from "../../store/reducers/actions";
import toast from "react-hot-toast";
import Spinners from "../shared/Spinners";
import { LoginImage } from "../../utils/constants";

const LogIn = ()=> {
   const navigate = useNavigate();
   const[loader, setLoader] =useState(false);
   const dispatch = useDispatch();
   const {
    register,
    handleSubmit,
    reset,
    formState: {errors},
   } = useForm({
    mode: "onTouched",
   });

   const loginHandler = async (data) => {
    console.log("Login Click");
    dispatch(authenticateSignInuser(data, toast, reset, navigate, setLoader));  
   };

return (
    <div className="min-h-[calc(100vh-70px)] flex">
      {/* LEFT SECTION */}
      <div className="hidden lg:flex w-[60%] relative overflow-hidden">
        <img
          src={LoginImage}
          alt="Shopping"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50 flex items-center">
          <div className="px-16 max-w-xl">
            <h1 className="text-white text-7xl font-black leading-none">
              Luxury
              <br />
              Shopping
            </h1>

            <p className="mt-6 text-lg text-white/90 leading-8">
              Discover premium collections and exclusive deals crafted for
              modern shoppers.
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div
        className="
          w-full
          lg:w-[40%]
          flex
          items-center
          justify-center
          bg-gradient-to-br
          from-slate-950
          via-slate-900
          to-black
          px-5
          py-10
        "
      >
        <form
          onSubmit={handleSubmit(loginHandler)}
          className="
            w-full
            max-w-md
            bg-white/10
            backdrop-blur-xl
            border
            border-white/20
            rounded-3xl
            shadow-2xl
            p-8
          "
        >
          {/* Header */}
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
              <AiOutlineLogin className="text-white text-4xl" />
            </div>

            <h1 className="text-white text-4xl font-bold mt-4">
              Welcome Back
            </h1>

            <p className="text-white/70 mt-2 text-center">
              Sign in to continue shopping
            </p>
          </div>

          {/* Inputs */}
          <div className="space-y-4">
            <InputField
              label="Username"
              id="username"
              type="text"
              required
              message="Username is required"
              placeholder="Enter your username"
              register={register}
              errors={errors}
            />

            <InputField
              label="Password"
              id="password"
              type="password"
              required
              message="Password is required"
              placeholder="Enter your password"
              register={register}
              errors={errors}
            />
          </div>

          {/* Login Button */}
          <button
  type="submit"
  disabled={loader}
  className={`
    mt-6
    w-full
    py-3
    rounded-xl
    text-white
    font-semibold
    flex
    items-center
    justify-center
    gap-2
    transition-all
    duration-300
    hover:scale-[1.02]
    ${
      loader
        ? "bg-gray-500 cursor-not-allowed"
        : "bg-gradient-to-r from-purple-600 to-pink-500 hover:shadow-lg hover:shadow-purple-500/30"
    }
  `}
>
  {loader ? (
    <>
      <Spinners />
      Loading...
    </>
  ) : (
    "Login"
  )}
</button>

          {/* Signup Link */}
          <p className="text-center text-white/70 mt-6">
            Don't have an account?
            <Link
              to="/register"
              className="
                ml-2
                text-purple-400
                font-semibold
                hover:text-pink-400
                transition-colors
              "
            >
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default LogIn;

//    return(
//         <div className="min-h-[calc(100dvh-70px)] flex justify-center items-center">
//             <form onSubmit={handleSubmit(loginHandler)}
//             className="sm:w-[450px] w-[360px] shadow-custom py-8 sm:px-8 px-4 rounded-md">
//               <div className="flex flex-col items-center justify-center">
//                 <AiOutlineLogin className="text-slate-800 text-5xl"/>
//                 <h1 className="text-slate-800 text-center font-montserrat lg:text-3xl text-2xl font-bold">
//                     Login Here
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
//                  <InputField 
//                     label="Password"
//                     required
//                     id="password"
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
//                            <>Login</> 
//                         )}
                
//                     </button>
//                     <p className="text-center text-sm text-slate-700 mt-6">
//                         Don't have an account? 
//                         <Link className="font-semibold underline hover:text-black"
//                         to="/register">
//                         <span> SignUp</span>
//                         </Link>
//                     </p>
//             </form>
//         </div>
//     );