import { FaExclamationTriangle } from "react-icons/fa";
// import ProductCard from "../ProductCard";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchCategories, fetchProducts } from "../../store/reducers/actions";
import Paginations from "../shared/Paginations";
import Loader from "../shared/Loader";
import useProductFilter from "../hooks/userProductFilter";
import Filter from "./Filter";
import ProductCard from "../shared/ProductCard";
import luxuryimage from "../../assets/luxuryimage.jpg";
// import Filter from "./Filter";
// import Filter from "./Filter";



const Products=()=>{
    
    const { isLoading,errorMessage }=useSelector(
            (state) => state.errors
    );
    // const isLoading=false;
    // const errorMessage="";
    const {products,categories,pagination} = useSelector(
     (state)=>state.products
    )
    const dispatch=useDispatch();
    useProductFilter();

    useEffect(()=>
    {
        dispatch(fetchCategories());
    },[dispatch]);
    
            //   {
        //     productId: 652,
        //     productName: "Iphone Xs max",
        //     image:"https://placehold.co/600x400",
        //     description:"Experience the latest in mobile technology with advent features",
        //     quantity:0,
        //     price: 1450,
        //     discount :10.0,
        //     specialPrice:1305.0,
        //   },
        //   {
        //     productId: 654,
        //     productName: "MacBook Air M2s",
        //     image:"https://placehold.co/600x400",
        //     description:"Experience the latest in mobile technology with advent features",
        //     quantity:10,
        //     price: 2250,
        //     discount :20.0,
        //     specialPrice:2040.0, 
        // }
// ];
    // return(
    //     <div className=" lg:px-14 sm:px-8 px-4 py-14 2xl:w-[90%] 2xl:mx-auto">
    //         {/* < categories={categories ? categories : []}/> */}
    //         <Filter categories={categories ? categories : []}/>
    //         {isLoading ? (
    //         //    <Loader/>
    //         <Loader/>
    //         ) : errorMessage ? (
    //             <div className="flex justify-center items-center h-[200px]">
    //                <FaExclamationTriangle className="text-slate-800 text-3xl mr-2"/>
    //                <span className="text-slate-800 text-lg font-medium">
    //                 {errorMessage}
    //                </span>
    //             </div>
                  
    //         ):(
    //          <div className="min-h-[700px]">
    //               <div className="pb-6 pt-14 grid 2xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 gap-y-6 gap-x-6">
    //                       {products &&
    //                          products.map((item,i)=>
    //                         //  <ProductCard key={i} {...item}/>
    //                          <ProductCard key={i} {...item}/>
    //                          )}
    //                       </div>
    //                   <div className="flex justify-center pt-10">
    //                     {/* <Paginations
    //                     numberOfPage = {pagination?.totalPages || 1}
    //                     totalProducts= {pagination?.totalElements || 0}/> */}
    //                     <Paginations
    //                      numberOfPage = {pagination?.totalPages || 1}
    //                 totalProducts= {pagination?.totalElements || 0}
    //                     />
    //                   </div>
    //             </div>
    //          )}
        
    //     </div>
    // )
    return (
  // <div
  //   className="min-h-screen bg-cover bg-center bg-fixed"
  //   // style={{
  //   //   backgroundImage:
  //   //     `url(${luxuryimage})`,
  //   // }}
  // >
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
      ">
      <div className="lg:px-14 sm:px-8 px-4 py-14 2xl:w-[90%] 2xl:mx-auto">

        {/* Hero Heading */}
        <div className="text-center mb-10">
          <h1
          className="
            text-6xl
            font-black
            tracking-[0.25em]
            bg-gradient-to-r
            from-yellow-300
            via-white
            to-yellow-300
            bg-clip-text
            text-transparent
          "
        >
            LUXURY COLLECTION
          </h1>

          <p className="text-white/80 mt-4 text-lg">
            Discover premium fashion, electronics and lifestyle products
          </p>
        </div>

        {/* Filter Glass Card */}
        <div
        className="
              bg-white/[0.05]
              backdrop-blur-2xl
              border
              border-white/20
              rounded-3xl
              shadow-[0_8px_32px_rgba(31,38,135,0.25)]
              p-6
            "
        >
          <Filter categories={categories ? categories : []} />
        </div>

        {isLoading ? (
          <Loader />
        ) : errorMessage ? (
          <div className="flex justify-center items-center h-[200px] text-white">
            <FaExclamationTriangle className="text-red-400 text-3xl mr-2" />

            <span className="text-lg font-medium">
              {errorMessage}
            </span>
          </div>
        ) : (
          <div
           className="
              min-h-[700px]
              mt-10
              bg-white/[0.08]
              backdrop-blur-2xl
              border
              border-white/20
              rounded-3xl
              shadow-[0_8px_32px_rgba(0,0,0,0.45)]
              p-8
              relative
              overflow-hidden
            "
          >
            <div className="
              absolute
              top-0
              left-1/2
              -translate-x-1/2
              w-[500px]
              h-[500px]
              bg-purple-500/20
              blur-[180px]
              pointer-events-none
            "/>
            {/* Product Grid */}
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
              {products &&
                products.map((item, i) => (
                  <ProductCard key={i} {...item} />
                ))}
            </div>
            {/* Pagination */}
            <div className="flex justify-center pt-10">
              <Paginations
                numberOfPage={pagination?.totalPages || 1}
                totalProducts={pagination?.totalElements || 0}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  </div>
);
}
export default Products;