import { FormControl, FormControlLabel, Radio, RadioGroup } from '@mui/material'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addPaymentMethod, createUserCart } from '../../store/reducers/actions';

const PaymentMethod = () => {
    const dispatch = useDispatch();
    const { paymentMethod } = useSelector((state) => state.payment);
    const { cart, cartId } = useSelector((state) => state.carts);
    // const { isLoading, errorMessage } = useSelector((state) => state.errors);
    const { errorMessage } = useSelector(
  (state) => state.errors
);
    useEffect(() => {
        if(cart.length > 0 && !cartId && !errorMessage){
            const sendCartItems = cart.map((item) => {
                return{
                    productId: item.productId,
                    quantity: item.quantity, 
                };
            });

            dispatch(createUserCart(sendCartItems));
        }
   }, [dispatch, cart, cartId, errorMessage]);
    const paymentMethodHandler = (method) => {
        dispatch(addPaymentMethod(method));
    }
  return (
    <div
            className="
            max-w-xl
            mx-auto
            p-8
            mt-16
            rounded-3xl
            bg-white/5
            backdrop-blur-xl
            border border-white/10
            shadow-[0_20px_60px_rgba(168,85,247,0.2)]
            "
            >
        <h1 className='text-3xl font-bold text-white text-center mb-6'>Select Payment Method</h1>
        <FormControl>
        <RadioGroup
            aria-labelledby="payment method"
            value={paymentMethod}
            name="paymentMethod"
            onChange={(e) => paymentMethodHandler(e.target.value)}
        >
            <FormControlLabel
             value="Stripe" 
             control={<Radio color='primary' />}
              label="Stripe" 
              className='text-white'/>
            
            <FormControlLabel 
            value="Paypal" 
            control={<Radio color='primary' />} 
            label="Paypal"
            className='text-white' />
            
            {/* <FormControlLabel 
            value="UPI" 
            control={<Radio color='primary'  />}
            label="UPI"
             className ='text-gray-700'  />*/}
        </RadioGroup>
</FormControl>
    </div>
  )
}   

export default PaymentMethod