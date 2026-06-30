
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Pagination, Navigation, Autoplay, EffectFade } from "swiper/modules";

// // Import Swiper styles
// import 'swiper/css';
// // import { Pagination } from '@mui/material';
// import { bannerLists } from "../../utils";
// import { Link } from "react-router-dom";
// const colors =  ["bg-banner-color1","bg-banner-color2","bg-banner-color3"];
// const HeroBanner = () => {
//     return (
//         <div className="py-2 rounded-md">
//             <Swiper
//               grabCursor = {true}
//                autoplay ={{
//                 delay:3000,
//                 disableOnInteraction: false,
//                }}
//                navigation
//                modules={[Pagination, EffectFade, Navigation,Autoplay]}
//                pagination={{clickable:true}}
//                scrollbar={{draggable:true}}
//                 slidesPerView={1}>
//                {bannerLists.map((item,i) => (
//                 <SwiperSlide key={item.id}>
//   <div className="relative rounded-md sm:h-[500px] h-96 overflow-hidden">
//     <img
//       src={item.images}
//       alt={item.title}
//       className="w-full h-full object-cover"
//     />
//     <div className="hidden lg:flex justify-center w-1/2 p-8">
//     <div className="absolute inset-0 flex items-center justify-center bg-black/40">
//       <div className="text-center">
//         <h3 className="text-3xl text-white font-bold">
//           {item.title}
//         </h3>
//         <h1 className="text-5xl text-white font-bold mt-2">
//             {item.subtitle}
//         </h1>
//         <p className="text-white font-bold mt-2">
//           {item.description}
//         </p>
//             <Link className="mt-6 inline-block bg-blue-500 text-white py-2 px-4 rounded hover:opacity-80"
//             to="/products">
//              Shop
//              </Link>
//       </div>
//     </div>
//     <div className="w-full flex justify-center lg:w-1/2 p-4">
//           <img src={item?.image}></img>
//     </div>
//     </div>
//   </div>
// </SwiperSlide>
//                ))}         
             
//             </Swiper>
               
//         </div>
//     )
// }
// export default HeroBanner;

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import "swiper/css/effect-fade";
// Import Swiper styles
import 'swiper/css';
// import { Pagination } from '@mui/material';
import { bannerLists } from "../../utils";
import { Link } from "react-router-dom";
const colors =  ["bg-banner-color1","bg-banner-color2","bg-banner-color3"];
const HeroBanner = () => {
    return (
        <div className="py-2 rounded-md">
            <Swiper
              grabCursor = {true}
               autoplay ={{
                delay:3000,
                disableOnInteraction: false,
               }}
               navigation
               modules={[Pagination, EffectFade, Navigation,Autoplay]}
               pagination={{clickable:true}}
               scrollbar={{draggable:true}}
                slidesPerView={1}>
               {bannerLists.map((item,i) => (
<SwiperSlide key={item.id}>
 <div
  className={`
    relative
    h-[450px]
    rounded-3xl
    overflow-hidden
    shadow-2xl
    ${item.bgColor}
  `}
>
    <div className="container mx-auto h-full">
      <div className="flex h-full items-center">

        {/* Left Content */}
        {/* Left Content */}
<div className="w-full lg:w-1/2 px-8 flex">
  <div
    className="
      bg-white/10
      backdrop-blur-xl
      border
      border-white/20
      rounded-3xl
      p-8
      shadow-xl
      max-w-xl
    "
  >
    <h3 className="text-white text-3xl font-semibold">
      {item.title}
    </h3>

    <h1 className="text-white text-6xl font-bold mt-2">
      {item.subtitle}
    </h1>

    <p className="text-white mt-4">
      {item.description}
    </p>

    <Link
      to="/products"
      className="
        inline-block
        mt-6
        bg-black
        text-white
        px-6
        py-3
        rounded-xl
      "
    >
      Shop
    </Link>
  </div>
</div>
        {/* Right Product Image */}
        <div className="hidden lg:flex w-1/2 justify-center items-center">
         <img
        src={item.image}
        alt={item.title}
        className="
          max-h-[400px]
          object-contain
          drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)]
          transition-all
          duration-500
          hover:scale-105
  "
/>
        </div>

      </div>
    </div>
  </div>
</SwiperSlide>
               ))}         
             
            </Swiper>
               
        </div>
    )
}
export default HeroBanner;
