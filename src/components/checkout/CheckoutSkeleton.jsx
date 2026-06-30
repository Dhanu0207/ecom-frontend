// import React from "react";
// import { Skeleton } from "@mui/material";

// const CheckoutSkeleton = () => {
//   return (
//     <div className="py-14 min-h-[calc(100vh-100px)] px-4 md:px-8">
      
//       {/* Stepper Skeleton */}
//       <div className="flex justify-between items-center mb-10">
//         {[1, 2, 3, 4].map((item) => (
//           <div key={item} className="flex flex-col items-center flex-1">
//             <Skeleton variant="circular" width={40} height={40} />
//             <Skeleton
//               variant="text"
//               width={80}
//               height={30}
//               className="mt-2"
//             />
//           </div>
//         ))}
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
//         {/* Form Section */}
//         <div className="lg:col-span-2 bg-white rounded-lg p-6 shadow">
//           <Skeleton variant="text" width="30%" height={40} />

//           <div className="space-y-4 mt-4">
//             <Skeleton variant="rounded" height={56} />
//             <Skeleton variant="rounded" height={56} />
//             <Skeleton variant="rounded" height={56} />

//             <div className="grid grid-cols-2 gap-4">
//               <Skeleton variant="rounded" height={56} />
//               <Skeleton variant="rounded" height={56} />
//             </div>

//             <Skeleton variant="rounded" height={120} />
//           </div>
//         </div>

//         {/* Order Summary */}
//         <div className="bg-white rounded-lg p-6 shadow">
//           <Skeleton variant="text" width="50%" height={40} />

//           {[1, 2, 3].map((item) => (
//             <div key={item} className="flex gap-4 my-4">
//               <Skeleton variant="rounded" width={80} height={80} />
//               <div className="flex-1">
//                 <Skeleton variant="text" width="90%" height={30} />
//                 <Skeleton variant="text" width="60%" height={25} />
//                 <Skeleton variant="text" width="40%" height={25} />
//               </div>
//             </div>
//           ))}

//           <Skeleton variant="rounded" height={50} className="mt-6" />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CheckoutSkeleton;


// const CheckoutSkeleton = () => {
//   return (
//     <div className="w-full min-h-screen p-6">
//       <Skeleton variant="rounded" width="100%" height="100%" />
//     </div>
//   );
// };

// export default CheckoutSkeleton;
import React from "react";
import { Skeleton } from "@mui/material";

const CheckoutSkeleton = () => {
  return (
    <div className="py-14 px-6 min-h-[calc(100vh-100px)]">
      {/* Page Title */}
      <Skeleton variant="text" width={200} height={40} />

      {/* Stepper */}
      <Skeleton
        variant="rounded"
        width="100%"
        height={60}
        className="mt-6"
      />

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        {/* Left Section */}
        <div className="lg:col-span-2">
          <Skeleton variant="rounded" width="100%" height={450} />
        </div>

        {/* Right Section */}
        <div>
          <Skeleton variant="rounded" width="100%" height={450} />
        </div>
      </div>
    </div>
  );
};

export default CheckoutSkeleton;