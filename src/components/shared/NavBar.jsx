 import { Badge } from "@mui/material";
import { useEffect, useState } from "react";
import { FaShoppingCart, FaSignInAlt, FaStore, FaUserMinus, FaUserPlus } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import { RxCross2, RxCrosshair2 } from "react-icons/rx";
import { IoIosMenu } from "react-icons/io"; 
import { useSelector } from "react-redux";
import { UserMenu } from "./UserMenu";
const NavBar = () => {
    console.log("NavBar Rendered")
    const path=useLocation().pathname;
    const isLoggedIn = true;
    const [navBarOpen,setNavbarOpen] = useState (false);
    const { cart } =useSelector ((state) => state.carts);
    const { user } =useSelector ((state) => state.auth);

   
//     return (
//  <div
//   className="
//     h-[70px]
//     sticky
//     top-0
//     z-50
//     flex
//     items-center

//     bg-black/40
//     backdrop-blur-2xl
//     border-b
//     border-yellow-500/20

//     shadow-lg
//   "
// >
//             <div className="lg:px-14 sm:px-8 px-4 w-full flex justify-between">
//               <Link to="/" className="flex items-center text-2xl font-bold">
//              <FaStore className="mr-2 text-amber-400 text-3xl" />

//                         <span
//                         className="
//                             font-bold
//                             tracking-widest
//                             text-white
//                         "
//                         >
//                         D-SHOP
//                         </span>
//               </Link>  
//               <ul className={`flex sm:gap-10 gap-4 sm:items-center text-slate-800 sm:static absolute left-0 top-[70px] sm:shadow-none shadow-md ${
//                 navBarOpen ? "h-fit sm:pb-0 pb-5" : "h-0 overflow-hidden"
//               } transition-all duration-100 sm:h-fit sm:bg-none bg-gray-800 text-white sm:w-fit w-full sm:flex-row flex-col px-4 sm:px-0`}>
//                 <li className="font-[500] transition-all duration-150">
//                     <Link className={`${path === "/" ? "text-white" :"text-gray-200"}`} to= "/" >
//                         Home
//                     </Link>
//                 </li>
//                 <li className="font-[500] transition-all duration-150">
//                     <Link className={`${path === "/products" ? "text-white" :"text-gray-200"}`} to = "/products" >
//                         Products
//                     </Link>
//                 </li>
//                  <li className="font-[500] transition-all duration-150">
//                     <Link className={`${path === "/about" ? "text-white" :"text-gray-200"}`} to = "/about" >
//                         About
//                     </Link>
//                 </li>
//                  <li className="font-[500] transition-all duration-150">
//                     <Link className={`${path === "/contact" ? "text-white" :"text-gray-200"}`} to = "/contact" >
//                         Contact
//                     </Link>
//                 </li>
//                  <li className="font-[500] transition-all duration-150">
//                     <Link className={`${path === "/help" ? "text-white" :"text-gray-200"}`} to = "/help" >
//                         Support & Help
//                     </Link>
//                 </li>
//                  <li className="font-[500] transition-all duration-150">
//                     <Link className={`${path === "/cart" ? "text-white" :"text-gray-200"}`} to = "/cart" >
//                         <Badge 
//                         showZero
//                         badgeContent={cart?.length || 0}
//                         color="primary"
//                         overlap="circular"
//                         anchorOrigin={{vertical:'top' ,horizontal:'right',}}>
//                            <FaShoppingCart
//                             size={24}
//                             className="
//                                 hover:text-amber-400
//                                 transition-all
//                                 duration-300
//                             "
//                             />
//                         </Badge>
//                     </Link>
//                 </li>
//                    {user && user.id ? (
//                    <li className="font-[500] transition-all duration-150 ">
//                         <UserMenu/>
//                    </li>  
//                    ):(

                  
//                    <li className="font-[500] transition-all duration-150 ">
//                     <Link to={isLoggedIn ? "/profile" : "/login"} 
//                     className="flex items-center space-x-2 px-4 py-[6px]
//                     bg-gradient-to-r from-purple-600 to-red-500 
//                     text-white font-semibold rounded-md shadow-lg
//                     hover:from-purple-500 hover:to-red-400 transition 
//                     duration-300 ease-in-out transform" to = "/login" >
//                         {/* <FaSignInAlt/> */}
//                        {isLoggedIn ? (
//     <FaUserPlus size={20} />
//   ) : (
//     <FaUserMinus size={20} />
//   )}

//   <span>
//     {isLoggedIn ? "Login" : "✓"}
//   </span>
//                     </Link>
//                 </li>
//                  )}
//               </ul>
//               <button
//               onClick={() => setNavbarOpen(!navBarOpen)}
//               className="sm:hidden flex items-center sm:mt-0 mt-2">
//                 {navBarOpen ? (
//                     <RxCross2 className="text-white text-3xl"/>
//                 ):(
//                     <IoIosMenu className="text-white text-3xl"/>

//                 )}
//               </button>
//             </div>
//         </div>
//     );
return (
<div
  className="
    h-[70px]
    sticky
    top-0
    z-50

    bg-white/80
  

    border-b
    border-gray-200

    shadow-sm
    flex
    items-center
  "
>
    <div className="lg:px-14 sm:px-8 px-4 w-full flex justify-between items-center">

      {/* LOGO */}
      <Link to="/" className="flex items-center">
        <FaStore className="mr-2 text-amber-400 text-3xl" />

        <span
          className="
           text-gray-800
            font-black
            tracking-[0.2em]
            text-xl
          "
        >
          D-SHOP
        </span>
      </Link>

      {/* MENU */}
      <ul
        className={`flex sm:gap-8 gap-4 sm:items-center sm:static absolute left-0 top-[70px]
        ${
          navBarOpen
            ? "h-fit sm:pb-0 pb-5"
            : "h-0 overflow-hidden"
        }
        transition-all duration-300

        sm:h-fit
       bg-white/95
        sm:bg-transparent

        backdrop-blur-xl

        text-white

        sm:w-fit
        w-full

        sm:flex-row
        flex-col

        px-4
        sm:px-0`}
      >
        {/* HOME */}
        <li>
          <Link
            className={`${
              path === "/"
                ? "text-amber-400"
                : "text-gray-700"
            } hover:text-amber-500 transition-all duration-300`}
            to="/"
          >
            Home
          </Link>   
        </li>

        {/* PRODUCTS */}
        <li>
          <Link
            className={`${
              path === "/products"
                ? "text-amber-400"
                : "text-gray-700"
            } hover:text-amber-500 transition-all duration-300`}
            to="/products"
          >
            Products
          </Link>
        </li>

        {/* ABOUT */}
        <li>
          <Link
            className={`${
              path === "/about"
                ? "text-amber-400"
                : "text-gray-700"
            } hover:text-amber-500 transition-all duration-300`}
            to="/about"
          >
            About
          </Link>
        </li>

        {/* CONTACT */}
        <li>
          <Link
            className={`${
              path === "/contact"
                ? "text-amber-400"
                : "text-gray-700"
            } hover:text-amber-500 transition-all duration-300`}
            to="/contact"
          >
            Contact
          </Link>
        </li>

        {/* HELP */}
        <li>
          <Link
            className={`${
              path === "/help"
                ? "text-amber-400"
                : "text-gray-700"
            } hover:text-amber-500 transition-all duration-300`}
            to="/help"
          >
            Support & Help
          </Link>
        </li>

        {/* CART */}
        <li>
          <Link
            className={`${
              path === "/cart"
                ? "text-amber-400"
                : "text-gray-700"
            }`}
            to="/cart"
          >
            <div className="p-2 rounded-xl hover:bg-white/10 transition-all">
              <Badge
                showZero
                badgeContent={cart?.length || 0}
                color="primary"
                overlap="circular"
                anchorOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
              >
                <FaShoppingCart
                  size={22}
                  className="hover:text-amber-400 transition-all"
                />
              </Badge>
            </div>
          </Link>
        </li>

        {/* USER */}
        {user?.id ? (
          <li>
            <UserMenu />
          </li>
        ) : (
          <li>
            <Link
              to="/login"
              className="
                flex
                items-center
                gap-2

                px-4
                py-2

                rounded-xl

                bg-gradient-to-r
                from-purple-600
                to-pink-500

                text-white
                font-semibold

                hover:scale-105
                transition-all
              "
            >
              <FaSignInAlt />
              Login
            </Link>
          </li>
        )}
      </ul>

      {/* MOBILE MENU BUTTON */}
      <button
        onClick={() => setNavbarOpen(!navBarOpen)}
        className="sm:hidden flex items-center"
      >
        {navBarOpen ? (
          <RxCross2 className="text-white text-3xl" />
        ) : (
          <IoIosMenu className="text-white text-3xl" />
        )}
      </button>

    </div>
  </div>
);
};
export default NavBar;