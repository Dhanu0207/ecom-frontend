import { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import ProductViewModal from "./ProductViewModal";
import truncateText from "../../utils/truncateText";
import About from "../About";
import { useDispatch } from "react-redux";
import { addToCart } from "../../store/reducers/actions";
import toast from "react-hot-toast";

const ProductCard=({
    productId,
    productName,
    images,
    description,
    quantity,
    price,
    discount,
    specialPrice,
    About =false,
})=>{
    const [openProductViewModal,setOpenProductViewModal]=useState(false);
    const btnLoader = false;
    const [selectedViewProduct,setSelectedViewProduct]=useState("");
    const isAvailable=quantity && Number(quantity)>0;
    const dispatch = useDispatch(); 
    const handleProductView=(product)=>{
        if (!About){
              setSelectedViewProduct(product);
        setOpenProductViewModal(true);
        }
      

    };
    console.log("IMAGE URL =",images);
     
    const addToCartHandler = (cartItems) => {
        dispatch(addToCart(cartItems, 1,toast));
    }

    return(

        <div
            className="
                group

                bg-white/[0.08]
                backdrop-blur-xl

                border
                border-white/20

                rounded-3xl

                overflow-hidden

                transition-all
                duration-500

                hover:bg-white/[0.12]
                hover:border-white/30

                hover:-translate-y-2

                hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]
            "
            >
                <div
                    className="
                        absolute
                        inset-0

                        bg-gradient-to-br
                        from-white/5
                        via-transparent
                        to-white/5

                        pointer-events-none
                    "
                    />
            <div onClick={()=>{
                handleProductView({id:
                        productId,
                        productName,
                        images,
                        description,
                        quantity,
                        price,
                        discount,
                       specialPrice,

                })
            }} className="
                    w-full
                    overflow-hidden
                    aspect-[3/2]
                    bg-black/20
                    ">
             
                <img
                    src={images}
                    alt={productName}
                className="
                    w-full
                    h-full

                    object-cover

                    cursor-pointer

                    transition-all
                    duration-700

                    group-hover:scale-110
                "
                />

            </div>
             <div className="p-4">
              <h2 onClick={()=>{
                handleProductView({id:
                        productId,
                        productName,
                        images,
                        description,
                        quantity,
                        price,
                        discount,
                       specialPrice,
                       

                })
            }}
                className="
                    text-lg
                    font-bold
                    text-white
                    mb-2
                    cursor-pointer
                    group-hover:text-yellow-300
                    transition-all
                    ">
                {truncateText(productName,30)}</h2>
                 <div className="min-h-20 max-h-20">
                 <p className="text-white/70 text-sm">{truncateText(description,80)}</p>
              </div>
              {!About && (<div className="flex items-center justify-between">              
                {specialPrice?(
                <div className="flex flex-col">
                 <span className="text-white/40 line-through">
                    ${Number(price).toFixed(2)}
                 </span>
                  <span className="text-xl font-bold text-yellow-300">
                    ${Number(specialPrice).toFixed(2)}
                 </span>

              </div>
              ) : (
                 <span className="text-xl font-bold text-slate-700">
                    {" "}
                    ${Number(price).toFixed(2)}
                 </span>

              ) }
              <button
              disabled={!isAvailable || btnLoader}
              onClick={()=> addToCartHandler({
                     productId,
                    productName,
                    images,
                    description,
                    quantity,
                    price,
                    discount,
                    specialPrice,
              })} 
              className={` ${
                              isAvailable
                            ? "bg-gradient-to-r from-violet-600 to-purple-500 hover:from-violet-500 hover:to-purple-400"
                                : "bg-gray-500"
                                    }
                               text-white
                                py-2
                                px-3
                                rounded-xl
                                w-36
                                flex
                               justify-center
                                items-center
                                font-medium
                                transition-all
                                duration-300
                                cursor-pointer
                                `}>
                <FaShoppingCart className="mr-2"/>
                {isAvailable ? "Add to Cart":"Out of Stocks"}

              </button>
              </div>
             
              )}
              </div>
             <ProductViewModal
             open={openProductViewModal}
             setOpen={setOpenProductViewModal}
             product={selectedViewProduct}
             isAvailable={isAvailable}
             />
            </div>
    )
}
export default ProductCard;