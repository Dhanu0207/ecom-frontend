import React from 'react'
import { formatPriceCalculation } from '../../formatPrice'

const OrderSummary = ({ totalPrice, cart, address, paymentMethod}) => {
  return (
    <div className='container mx-auto px-4'>
        {/* <div className='flex flex-wrap'> */}
        <div className='flex flex-col lg:flex-row gap-6'>
            <div className='w-full lg:w-8/12 pr-4'>
            <div className='space-y-4'>
             <div
                    className="
                    p-6
                    rounded-3xl
                    bg-white/5
                    backdrop-blur-xl
                    border border-white/10
                    shadow-[0_20px_60px_rgba(168,85,247,0.15)]
                    "
                    >
                <h2 className='text-2xl font-bold text-white mb-4'>Billing Address</h2>
                  <p className='text-gray-300'>
                    <strong className='text-white'>Building Name: </strong> 
                        {address?.buildingName}
                        </p> 

                     <p className='text-gray-300'>
                        <strong className='text-white'>City: </strong>
                        {address?.city}
                        </p>

                          <p className='text-gray-300'>
                           <strong className='text-white'>Street: </strong> 
                        {address?.street} 
                        </p>
                          <p className='text-gray-300'>
                           <strong className='text-white'>State: </strong> 
                        {address?.state} 
                        </p>
                          <p className='text-gray-300'>
                           <strong className='text-white'>Pincode: </strong> 
                        {address?.pincode} 
                        </p>
                          <p className='text-gray-300'>
                           <strong className='text-white'>Country: </strong> 
                        {address?.country} 
                        </p>
             </div>
             <div
                className="
                p-6
                rounded-3xl
                bg-white/5
                backdrop-blur-xl
                border border-white/10
                shadow-[0_20px_60px_rgba(168,85,247,0.15)]
                "
                >
                <h2 className='text-2xl font-bold text-white mb-4'>
                    Payment Method:
                </h2>
                <p>
                    <strong>Method: </strong>
                    {paymentMethod}
                </p>
             </div>
            <div
                className="
                p-6
                rounded-3xl
                bg-white/5
                backdrop-blur-xl
                border border-white/10
                shadow-[0_20px_60px_rgba(168,85,247,0.15)]
                "
                >
                <h2 className='text-2xl font-bold text-white mb-4'>
                    Order Items
                </h2>
                <div className='space-y-2'>
                  {cart?.map((item) => (
                    <div key={item?.productId} className='flex items-center'>
                        <img src={`${import.meta.env.VITE_BACK_END_URL}/images/${
                            item?.image
                        }`}  alt='Product'
                        className='w-16 h-16 rounded-xl object-cover'/>
                        <div className='text-gray-300 ml-3'>
                            <p>{item?.productName}</p>
                            <p>{item?.quantity} x ${item?.specialPrice} = ${
                                // item.quantity * item.specialPrice
                                formatPriceCalculation(item?.quantity, item?.specialPrice)
                                }</p>
                        </div>
                    </div>
                  ))}
                </div> 
             </div>
            </div>
            </div>
            <div className='w-full lg:w-4/12 mt-4 lg:mt-0'>
            <div
                    className="
                    p-6
                    rounded-3xl
                    bg-white/5
                    backdrop-blur-xl
                    border border-white/10
                    shadow-[0_20px_60px_rgba(168,85,247,0.15)]
                    space-y-4
                    sticky top-6
                    "
                    >
                <h2 className='text-2xl font-bold text-white mb-4'>Order Summary</h2>
          
               <div className="space-y-2">
                     <div className="flex justify-between">
                    <span className='text-gray-300'>Products</span>
                    <span>${formatPriceCalculation(totalPrice,1)}</span>
                    </div>

                    <div className="flex justify-between">
                   <span className='text-gray-300'>Tax (0%)</span>
                    <span>$0.00</span>
                    </div>

         <div className="flex justify-between font-semibold">
                <span className='text-white font-bold'>
                    SubTotal
                </span>

                <span className='text-white font-bold'>
                    ${formatPriceCalculation(totalPrice,1)}
                </span>
            </div>

            <hr className="border-white/10" />

            <div className="flex justify-between text-xl font-bold text-white">
                <span>Total</span>

                <span>
                    ${formatPriceCalculation(totalPrice,1)}
                </span>
            </div>
            </div>                  
            </div>
            </div>
          </div>
        </div>

  )
}

export default OrderSummary