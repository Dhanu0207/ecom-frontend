import React, { useEffect } from 'react'
import InputField from '../shared/InputField'
import { AiOutlineLogin } from 'react-icons/ai'
import { Link } from 'react-router-dom'
import { FaAddressCard } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import Spinners from '../shared/Spinners'
import { useForm } from 'react-hook-form'
import { addUpdateUserAddress } from '../../store/reducers/actions'
import toast from 'react-hot-toast'

const AddAddressForm = ({ address, setOpenAddressModal}) => {
  const dispatch =useDispatch();
  const { btnLoader } = useSelector((state) => state.errors )
     const {
      register,
      handleSubmit,
      setValue,
      reset,
      formState: {errors},
     } = useForm({
      mode: "onTouched",
     }); 
        const onSavedAddress = async (data) => {
    console.log("Login Click"); 
    // dispatch(authenticateSignInuser(data, toast, reset, navigate, setLoader));  
   };
   const onSaveAddressHandler = async (data) => {
    dispatch(addUpdateUserAddress(
           data,
           toast,
           address?.addressId, 
           setOpenAddressModal,
    ));
  
   };
   useEffect(() => {
    if(address?.addressId){
      setValue("buildingName",address?.buildingName);
      setValue("city",address?.city);
      setValue("street",address?.street);
      setValue("state",address?.state);
      setValue("pincode",address?.pincode);
      setValue("country",address?.country);
    }
   })
    
  return (
    <div className="">
  <form onSubmit={handleSubmit(onSaveAddressHandler)}>
              <div className="flex flex-col justify-center items-center mb-8">
                <FaAddressCard className="text-purple-400 text-6xl mb-3"/>
                <h1 className="text-white text-center lg:text-3xl text-2xl font-bold">
                   {!address?.addressId ? 
                   "Add Address" :
                   "Update Address"
                  }
                    Add Address
                </h1>
                </div>
                 <div className="grid md:grid-cols-2 gap-5">
                    <InputField 
                    label="Buiding Name"
                    required
                    id="buildingName"
                    type='text'
                    message="*Building name is required"
                    placeholder="Enter your BuildingName"
                    register={register}
                    errors={errors}
                      />
                 <InputField 
                    label="City"
                    required
                    id="city"
                    type='text'
                    message="*city is required"
                    placeholder="Enter city "
                    register={register}
                    errors={errors}
                      />
               <InputField 
                    label="State"
                    required
                    id="state"
                    type='text'
                    message="*State is required"
                    placeholder="Enter State"
                    register={register}
                    errors={errors}
                      />

                     <InputField 
                    label="Pincode"
                    required
                    id="pincode"
                    type='text'
                    message="*Pincode is required"
                    placeholder="Enter pincode"
                    register={register}
                    errors={errors}
                      />   
                <InputField 
                    label="Street"
                    required
                    id="street"
                    type='text'
                    message="*Street is required"
                    placeholder="Enter Street"
                    register={register}
                    errors={errors}
                      />
                    
                <InputField 
                    label="Country"
                    required
                    id="country"
                    type='text'
                    message="*Country is required"
                    placeholder="Enter Country"
                    register={register}
                    errors={errors}
                      />

                    </div> 
                    <button
                    disabled={btnLoader}
                    className="
                            w-full
                            mt-8
                            py-3
                            rounded-xl
                            bg-gradient-to-r
                            from-purple-600
                            to-pink-500
                            text-white
                            font-semibold
                            hover:scale-[1.02]
                            transition-all
                            duration-300
                            disabled:opacity-50
                            "
                    type="submit">
                        { btnLoader ? (
                          <><Spinners/>  Loading... </>  
                        ):(
                           <>Save</> 
                        )}
                
                    </button>
                 
            </form>
        </div>
  )
}

export default AddAddressForm