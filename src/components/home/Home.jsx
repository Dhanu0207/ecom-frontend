// import { useDispatch, useSelector } from "react-redux";
// import HeroBanner from "./HeroBanner";
// import { useEffect } from "react";
// import { fetchProducts } from "../../store/reducers/actions";
// import ProductCard from "../shared/ProductCard";
// import Loader from "../shared/Loader";
// import { FaExclamationTriangle } from "react-icons/fa";
// import luxuryimage from "../../assets/luxuryimage.jpg";

// const Home = () => {
//     const dispatch =useDispatch();
//     const {products} =useSelector((state) => state.products);
//     const { isLoading,errorMessage }=useSelector(
//             (state) => state.errors
//     );

//     useEffect(() => {
//         dispatch(fetchProducts());
//     },[dispatch]);

//     return(
//         <div
//   className="min-h-screen bg-cover bg-center bg-fixed"
//   style={{
//     backgroundImage: `url(${luxuryimage})`,
//   }}
// >
//   <div
//     className="
//       min-h-screen
//       bg-gradient-to-b
//       from-black/60
//       via-black/50
//       to-black/80
//     "
//   >
//     <div className="lg:px-14 sm:px-8 px-4 py-14 2xl:w-[90%] 2xl:mx-auto">
//            <div className="py-6">
//             <HeroBanner/>
//              </div> 
//              <div className="py-5">
//                 <div className="flex flex-col justify-center items-center space-y-2">
//                     <h1 className="text-slate-800 text-4xl font-serif font-bold ">Products</h1>
//                     <span className="text-slate-700">
//                              Discover our Branded and best quality Items in the store!!
//                      </span>
//                 </div>
//                 {isLoading ? (
//                     <Loader/>
//                 ): errorMessage ? (
//                       <div className="flex justify-center items-center h-[200px]">
//                                        <FaExclamationTriangle className="text-slate-800 text-3xl mr-2"/>
//                                        <span className="text-slate-800 text-lg font-medium">
//                                         Error Occured
//                                        </span>
//                                     </div>
//                     ) : (
            
//                                 <div className="pb-6 pt-14 grid 2xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 gap-y-6 gap-x-6">
//                                             {products && products?.slice(0,20)
//                                                 .map((item,i)=>
//                                                 <ProductCard key={i} {...item}/>
//                                             )}
//                 </div>
//                     );
//             </div>
//         </div>
//     </div>
// );
// }

// export default Home;
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { FaExclamationTriangle } from "react-icons/fa";

import HeroBanner from "./HeroBanner";
import ProductCard from "../shared/ProductCard";
import Loader from "../shared/Loader";
import { fetchProducts } from "../../store/reducers/actions";
import luxuryimage from "../../assets/luxuryimage.jpg";

const Home = () => {
  const dispatch = useDispatch();

  const { products } = useSelector((state) => state.products);

  const { isLoading, errorMessage } = useSelector(
    (state) => state.errors
  );

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed"
      style={{
        backgroundImage: `url(${luxuryimage})`,
      }}
    >
      <div
        className="
          min-h-screen
          bg-gradient-to-b
          from-black/60
          via-black/50
          to-black/80
        "
      >
        <div className="lg:px-14 sm:px-8 px-4 py-14 2xl:w-[90%] 2xl:mx-auto">
          {/* Hero Banner */}
          <div className="py-6">
            <HeroBanner />
          </div>

          {/* Products Section */}
          <div className="py-5">
            <div className="text-center mb-10">
              <h1
                className="
                  text-5xl md:text-6xl
                  font-black
                  tracking-[0.15em]
                  bg-gradient-to-r
                  from-yellow-300
                  via-white
                  to-yellow-300
                  bg-clip-text
                  text-transparent
                "
              >
                PRODUCTS
              </h1>

              <p className="text-white/80 mt-4 text-lg">
                Discover our branded and best quality items in the store!
              </p>
            </div>

            {isLoading ? (
              <Loader />
            ) : errorMessage ? (
              <div className="flex justify-center items-center h-[200px]">
                <FaExclamationTriangle className="text-red-400 text-3xl mr-2" />

                <span className="text-white text-lg font-medium">
                  {errorMessage || "Error Occurred"}
                </span>
              </div>
            ) : (
              <div
                className="
                  bg-white/[0.08]
                  backdrop-blur-2xl
                  border
                  border-white/20
                  rounded-3xl
                  shadow-[0_8px_32px_rgba(0,0,0,0.45)]
                  p-8
                "
              >
                <div
                  className="
                    grid
                    2xl:grid-cols-4
                    lg:grid-cols-3
                    sm:grid-cols-2
                    gap-x-6
                    gap-y-6
                  "
                >
                  {products?.slice(0, 20).map((item, i) => (
                    <ProductCard key={i} {...item} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;