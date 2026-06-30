import { MdArrowBack, MdShoppingCart } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import ItemContent from "./ItemContent";
// import { useSelector } from "react-redux";
    
const Cart = () => {
  // For Redux
  // const { cart } = useSelector((state) => state.carts);

  // Temporary subtotal
  const dispatch = useDispatch();
  const { cart } = useSelector((state) => state.carts);
 const totalPrice = cart?.reduce(
  (acc, cur) =>
    acc + Number(cur.specialPrice || cur.price) * Number(cur.quantity),
  0
);
//   if(!cart || cart.length === 0) return <h1>Cart is Empty</h1>;
//   const subtotal = 400;
if (!cart || cart.length === 0) {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
      <MdShoppingCart size={70} className="text-slate-400" />
      <h1 className="text-2xl font-bold">Your Cart is Empty</h1>

      <Link
        to="/products"
        className="bg-blue-500 text-white px-6 py-2 rounded-md"
      >
        Shop Now
      </Link>
    </div>
  );
}

  return (
 <div
  className="
    lg:px-14
    sm:px-8
    px-4
    py-10

    min-h-screen

    bg-[url('https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a')]
    bg-cover
    bg-center
    bg-fixed
  "
>
      {/* Header */}
      <div
  className="
            flex
            flex-col
            items-center
            mb-12

            bg-white/40
            backdrop-blur-xl

            border
            border-white/30

            rounded-3xl

            py-8

            shadow-lg
          "
        >
        <h1 className="text-4xl font-bold text-gray-900 flex items-center gap-3">
          <MdShoppingCart size={36} className="text-gray-700" />
          Cart
        </h1>

        <p className="text-lg text-gray-600 mt-2">
          All Your Selected Items
        </p>
      </div>

      
      <div className="grid grid-cols-11 gap-4 pb-4 border-b border-slate-200 font-semibold">
  <div className="col-span-4 text-lg text-slate-800">
    Product
  </div>

  <div className="justify-self-center text-lg text-slate-800">
    Price
  </div>

  <div className="col-span-4 justify-self-center text-lg text-slate-800">
    Quantity
  </div>

  <div className="justify-self-center text-lg text-slate-800">
    Total
  </div>
</div>
      <div>
         {cart && cart.length > 0 && 
         cart.map((item,i) => <ItemContent key={i} {...item}/>)}
      </div>

      {/* Cart Items */}
      {/* <div className="py-6"> */}
        {/* Example Item */}
        {/* <div className="grid md:grid-cols-5 grid-cols-4 gap-4 items-center border-b border-slate-200 py-4">
          <div className="md:col-span-2 flex items-center gap-4">
            <img
              src="https://placehold.co/100x100"
              alt="Product"
              className="w-20 h-20 object-cover rounded"
            />  

            <div>
              <h3 className="font-semibold text-slate-800">
                Product Name
              </h3>
              <p className="text-sm text-slate-500">
                Category
              </p>
            </div>
          </div>

          <div>$100</div>

          <div>2</div>

          <div className="font-semibold">
            $200
          </div>
        </div>
      </div> */}

      {/* Cart Summary */}
      <div className="border-t border-slate-200 pt-6 flex justify-end">
        <div
            className="
              w-full
              max-w-md

              bg-white/40
              backdrop-blur-xl

              border
              border-white/30

              rounded-3xl

              p-6

              shadow-lg
            "
          >
         <div className="flex justify-between text-lg font-semibold">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
        </div>

          <p className="text-slate-500 mt-2">
            Taxes and shipping calculated at checkout.
          </p>

          <Link to="/checkout">
            <button
              className="mt-4 w-full py-3 rounded-md bg-blue-500 text-white font-semibold flex items-center justify-center gap-2 hover:bg-blue-600 transition"
            >
              Checkout
              <MdShoppingCart size={20} />
            </button>
          </Link>
          <Link className="flex gap-2 items-center mt-2 text-slate-500 " to="/products">
           <MdArrowBack/>
           <span>Continue Shopping</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;

// export default Cart;
{/* Table Header */}
      {/* <div className="grid md:grid-cols-5 grid-cols-4 gap-4 pb-4 border-b border-slate-200 font-semibold">
        <div className="md:col-span-2 text-lg text-slate-800">
          Product
        </div>

        <div className="text-lg text-slate-800">
          Price
        </div>

        <div className="text-lg text-slate-800">
          Quantity
        </div>

        <div className="text-lg text-slate-800">
          Total
        </div>
      </div> */}