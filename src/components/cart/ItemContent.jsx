
import { useState } from "react";
import { HiOutlineTrash } from "react-icons/hi";
import SetQuantity from "./SetQuantity";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { data } from "react-router-dom";
import {
  increaseCartQuantity,
  decreaseCartQuantity,
  removeFromCart,
} from "../../store/reducers/actions";
import truncateText from "../../utils/truncateText";
const ItemContent = ({
  productId,
  productName,
  images,
  description,
  quantity,
  price,
  specialPrice,
  cartId,
}) => {
  const [currentQuantity, setCurrentQuantity] = useState(quantity);

  const itemPrice = Number(specialPrice || price);
     const dispatch =useDispatch();
const handleQtyIncrease = (cartItem) => {
  dispatch(
    increaseCartQuantity(
      cartItem,
      toast,
      currentQuantity,
      setCurrentQuantity
    )
  );
};

const handleQtyDecrease = (cartItem) => {
  dispatch(
    decreaseCartQuantity(
      cartItem,
      toast,
      currentQuantity,
      setCurrentQuantity
    )
  );
};
const handleQtyInputChange = (value) => {
  const qty = Number(value);

  if (isNaN(qty) || qty < 1) return;

  setCurrentQuantity(qty);

  dispatch({
    type: "ADD_CART",
    payload: {
      images,
      productName,
      description,
      specialPrice,
      price,
      productId,
      quantity: qty,
    },
  });
};

const removeItemFromCart = (cartItems) => {
    dispatch(removeFromCart(cartItems,toast));
};
  const handleRemove = () => {
    // dispatch remove item action here
    console.log("Remove:", productId);
  };
return (
 <div
  className="
    grid
    grid-cols-11
    gap-4
    items-center

    mb-4
    p-5

    bg-white/50
    backdrop-blur-xl

    border
    border-white/30

    rounded-3xl

    shadow-[0_8px_32px_rgba(31,38,135,0.15)]
  "
>
    {/* Product */}
    <div className="col-span-4">
      <div className="flex items-start gap-4">
        <img
          // src={images?.[0]?.imageUrl || images?.[0] || images}
          src="http://localhost:8080/images/placehold.jpg"
          alt={productName}
          className="
                    w-28
                    h-28
                    object-cover

                    rounded-2xl

                    border
                    border-white/20

                    shadow-lg
                  "
        />

        <div className="flex-1 min-w-0">
          <h3 className="
                  text-xl
                  font-bold
                  text-slate-800
                ">
            {truncateText(productName)}
          </h3>

          {description && (
            <p className="text-sm text-slate-500 mt-1 line-clamp-2">
              {description}
            </p>
          )}  

          <button
            onClick={() => removeItemFromCart({
                   images,
                    productName,
                    description,
                    specialPrice,
                    price,
                    productId,
                    quantity: currentQuantity,
            })}
            className="
                      flex
                      items-center
                      gap-2

                      mt-3

                      px-4
                      py-2

                      text-sm

                      bg-red-500/10
                      text-red-600

                      rounded-xl

                      hover:bg-red-500/20

                      transition
                    "
          >
            <HiOutlineTrash size={16} />
            Remove
          </button>
        </div>
      </div>
    </div>

    {/* Price */}
    <div className="justify-self-center text-slate-700 font-semibold ">
      ${itemPrice.toFixed(2)}
    </div>

    {/* Quantity */}
    <div className="justify-self-center col-span-4">
      <SetQuantity
  quantity={currentQuantity}
  cardCounter={true}
  handleQtyIncrease={() =>
    handleQtyIncrease({
      images,
      productName,
      description,
      specialPrice,
      price,
      productId,
      quantity: currentQuantity,
    })
  }
  handleQtyDecrease={() =>
    handleQtyDecrease({
      images,
      productName,
      description,
      specialPrice,
      price,
      productId,
      quantity: currentQuantity,
    })
  }
  handleQtyInputChange={handleQtyInputChange}
/>
    </div>

    {/* Total */}
    <div className=" justify-self-center text-slate-700 font-semibold">
      ${(itemPrice * currentQuantity).toFixed(2)}
    </div>
  </div> 
);
}
export default ItemContent;
// import { useState } from "react";
// import { HiOutlineTrash } from "react-icons/hi";
// import SetQuantity from "./SetQuantity";
// const ItemContent = ({
//     productId,
//     productName,
//     images,
//     description,
//     quantity,
//     price,
//     discount,
//     specialPrice,
//     cartId,
// }) => {
//     const [currentQuantity, setCurrentQuantity] =useState(quantity);
//     return (
//        <div className="grid md:grid-cols-5 grid-cols-4 md:text-md text-sm gap-4 items-center border-[1px] border-slate-200">
//            <div className="md:col-span-2 justify-self-start flex flex-col gap-2">
//             <div className="flex md:flex-row flex-col lg:gap-4 sm:gap-3 gap-0 items-start">
                
//                 <h3 className="lg:text-[17px] text-sm font-semibold text-slate-600">
//                     {productName}
//                      </h3>
//             </div>
         
//            {/* <div className="md:w-36 sm:w-24 w-12">
//             <img
//             // src={images}
//             src={images?.[0]?.imageUrl || images?.[0]}
//             alt={productName}
//             className="md:h-36 m:h-24 h-12 w-full object-cover rounded-md"/>
           
//            <div className="flex items-start gap-5 mt-3">
//             <button
//             onClick={() => {}}
//             className="flex items-center font-semibold space-x-2 px-4 py-1 text-xs border border-rose-600 text-rose-600  rounded-md hover:bg-red-50 transition-colors duration-200">
//                 <HiOutlineTrash size={16} className="text-rose-600"/>
//                 Remove
//             </button>
//             </div> */}
//            {/* </div>  */}
//            <div className="flex md:flex-row flex-col gap-4 items-start">
//   <img
//     src={images?.[0]?.imageUrl || images?.[0]}
//     alt={productName}
//     className="md:h-24 md:w-24 h-16 w-16 object-cover rounded-md"
//   />

//   <div>
//     <h3 className="lg:text-[17px] text-sm font-semibold text-slate-600">
//       {productName}
//     </h3>

//     <p className="text-xs text-slate-500 mt-1">
//       {description}
//     </p>

//     <button
//       onClick={() => {}}
//       className="flex items-center gap-2 mt-3 px-3 py-1 text-xs border border-rose-600 text-rose-600 rounded-md hover:bg-red-50"
//     >
//       <HiOutlineTrash size={16} />
//       Remove
//     </button>
//   </div>
// </div>
//         </div>
//         <div className="justify-self-center lg:text-[17px] text-sm text-slate-600 font-semibold">
//             {Number(specialPrice)}
              
//         </div>
//          <div className="justify-self-center lg:text-[17px] text-sm text-slate-600 font-semibold">
//             <SetQuantity 
//             quantity={currentQuantity} 
//             cardCounter={true}
//             handleQtyIncrease={() => {}}
//             handleQtyDecrease={() => {}}/>
              
//         </div>
//          <div className="justify-self-center lg:text-[17px] text-sm text-slate-600 font-semibold">
//             {Number(currentQuantity) * Number(specialPrice )}
              
//         </div>
//     </div>
//     )
// };

// export default ItemContent;  

//   const handleQtyIncrease = (cartItems) => {
//     // setCurrentQuantity((prev) => prev + 1);
//    dispatch(
//   increaseCartQuantity(
//     cartItems,
//     toast,
//     currentQuantity,
//     setCurrentQuantity
//   )
// );

    // dispatch update quantity action here


//   const handleQtyDecrease = () => {
//     if (currentQuantity > 1) {
//       setCurrentQuantity((prev) => prev - 1);

//       // dispatch update quantity action here
//     }
//   };

//   return (
//     <div className="grid md:grid-cols-5 grid-cols-4 gap-4 items-center border-b border-slate-200 py-4">
//       {/* Product */}
//       {/* <div className="md:col-span-2">
//         <div className="flex md:flex-row flex-col gap-4 items-start">
//           <img
//             src={Array.isArray(images) ? images[0] : images}
//             alt={productName}
//             className="md:w-24 md:h-24 w-16 h-16 object-cover rounded-md border"
//           />

//           <div className="flex flex-col gap-2">
//             <h3 className="lg:text-[17px] text-sm font-semibold text-slate-700">
//               {productName}
//             </h3>

//             {description && (
//               <p className="text-xs text-slate-500 line-clamp-2">
//                 {description}
//               </p>
//             )}

//             <button
//               onClick={handleRemove}
//               className="flex items-center gap-2 text-xs border border-rose-600 text-rose-600 px-3 py-1 rounded-md hover:bg-rose-50 transition w-fit"
//             >
//               <HiOutlineTrash size={16} />
//               Remove
//             </button>
//           </div>
//         </div> */}
//         <div className="md:col-span-2">
//   <div className="flex items-start gap-4">
//     <img
//       src={images}
//       alt={productName}
//       className="w-24 h-24 object-cover rounded-md border"
//     />

//     <div className="flex-1 min-w-0">
//       <h3 className="text-lg font-semibold text-slate-700 break-words">
//         {productName}
//       </h3>

//       <p className="text-sm text-slate-500 mt-1">
//         {description}
//       </p>

//       <button
//         onClick={() => {}}
//         className="flex items-center gap-2 mt-3 px-3 py-1 text-xs border border-rose-600 text-rose-600 rounded-md hover:bg-rose-50"
//       >
//         <HiOutlineTrash size={16} />
//         Remove
//       </button>
//     </div>
//   </div>
// </div>
//       </div>

//       {/* Price */}
//       <div className="justify-self-center text-slate-700 font-semibold">
//         ₹{itemPrice.toFixed(2)}
//       </div>

//       {/* Quantity */}
//       <div className="justify-self-center">
//         <SetQuantity
//           quantity={currentQuantity}
//           cartCounter={true}
//           handleQtyIncrease={handleQtyIncrease}
//           handleQtyDecrease={handleQtyDecrease}
//         />
//       </div>

//       {/* Total */}
//       <div className="justify-self-center text-slate-700 font-semibold">
//         ₹{(itemPrice * currentQuantity).toFixed(2)}
//       </div>
//     </div>
//   );