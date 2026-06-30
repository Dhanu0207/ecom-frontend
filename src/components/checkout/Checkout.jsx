import React, { useEffect, useState } from "react";
import { Stepper, Step, StepLabel, Button, Skeleton } from "@mui/material";
import AddressInfo from "./AddressInfo";
import { useDispatch, useSelector } from "react-redux";
import { getUserAddresses, selectUserCheckoutAddress } from "../../store/reducers/actions";
import toast from "react-hot-toast";
import ErrorPage from "../shared/ErrorPage";
import PaymentMethod from "./PaymentMethod";
import OrderSummary from "./OrderSummary";
import StripePayment from "./StripePayment";
import PaypalPayment from "./PaypalPayment";


const Checkout = () => {
  const [activeStep, setActiveStep] = useState(0);
  const dispatch = useDispatch();
  const {isLoading, errorMessage} = useSelector((state) => state.errors);
    const {cart, totalPrice} = useSelector((state) => state.carts);
  const {address, selectedUserCheckoutAddress} = useSelector((state) => state.auth); 
  // const dispatch = useDispatch();
  // const { address } = useSelector(
  //   (state) => state.auth
  // );
  const {paymentMethod } = useSelector((state) => state.payment);

  const steps = [
    "Address",
    "Payment Method", 
    "Order Summary",
    "Payment",
  ];
  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  }
  //  const handleNext = () => {
  //   if(activeStep === 0 && !selectedUserCheckoutAddress){
  //     toast.error("Please select checkout address before proceeding.")
  //   }
  //      if(activeStep === 1 &&( !selectedUserCheckoutAddress || !paymentMethod)){
  //     toast.error("Please select payment  address before proceeding.")
  //   }
  //   setActiveStep((prevStep) => prevStep + 1);
  // }
  const handleNext = () => {

  if(activeStep === 0 && !selectedUserCheckoutAddress){
    toast.error("Please select checkout address before proceeding.");
    return;
  }

  if(activeStep === 1 && !paymentMethod){
    toast.error("Please select payment method before proceeding.");
    return;
  }

  setActiveStep((prevStep) => prevStep + 1);
};
  useEffect(() => {
    dispatch(getUserAddresses());
  }, [dispatch]);

  return (
    <div
      className="
        py-14
        min-h-[calc(100vh-100px)]
        bg-gradient-to-br
        from-slate-950
        via-purple-950
        to-black
        px-4
      "
    >
      <Stepper
          activeStep={activeStep}
          alternativeLabel
          sx={{
            "& .MuiStepLabel-label": {
              color: "#ffffff",
              fontWeight: 700,
            },
            "& .Mui-active": {
              color: "#a855f7 !important",
            },
            "& .Mui-completed": {
              color: "#ec4899 !important",
            },
          }}
        >
        {steps.map((label, index) => (
          <Step key={index}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
      {isLoading ? (
        <div className="lg:w-[80%] mx-auto py-5">
           <Skeleton/>
        </div>
      ) : (
        <div className="mt-10 max-w-6xl mx-auto">
        {activeStep === 0 && <AddressInfo address={address}/>}
        {activeStep === 1 && <PaymentMethod/>}
        {activeStep === 2 && <OrderSummary
        totalPrice={totalPrice}
        cart={cart}
        address={selectedUserCheckoutAddress}
        paymentMethod={paymentMethod} />} 
        {activeStep === 3 &&
        <>
           {/* {paymentMethod === "Stripe" ? (
            <StripePayment/>
          ):(
                <PaypalPayment/>
           )} */}
           {paymentMethod === "Stripe" && (
                <StripePayment />
              )}

              {paymentMethod === "Paypal" && (
                <PaypalPayment />
              )}
        </>}
      </div>
    )}
   
      {/* <div
      className="flex justify-between items-center px-4 fixed z-50 h-24 bottom-0 bg-purple left-0 w-full py-4 border-slate-200 "
      style={{boxShadow: "0 -2px 4px rgba(100,100,100,0.15)"}}>
            */}
<div
          className="
            flex justify-between items-center
            px-6
            fixed z-50
            h-24
            bottom-0 left-0
            w-full py-4
            bg-black/20
            backdrop-blur-xl
            border-t border-white/10
          "
          style={{
            boxShadow: "0 -2px 20px rgba(0,0,0,0.4)"
          }}>

            <Button
                variant='outlined'
                disabled={activeStep === 0 }
                onClick={handleBack} >
                                  back
                                </Button> 
     {activeStep !== steps.length-1 &&(
      <button
      onClick={handleNext}
      disabled= {
        errorMessage || (
          (activeStep === 0 ? !selectedUserCheckoutAddress : 
            activeStep === 1 ? !paymentMethod
            : false
          )
        )
      }
      className={`bg-customBlue font-semibold px-6 h-10 rounded-md text-white cursor-pointer
      ${errorMessage || 
        (activeStep === 0 && !selectedUserCheckoutAddress) ||
        (activeStep === 1 && !paymentMethod)
        ? "opacity-60"
        : ""
      }`}>
        Proceed
      </button>
     )}
      </div>
    {errorMessage && <ErrorPage message={errorMessage}/>}
    </div>

  );
};

export default Checkout;