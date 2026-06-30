import React, { useState } from 'react'
import CheckoutSkeleton from './CheckoutSkeleton';
import { FaAddressBook } from 'react-icons/fa';
import AddressInfoModal from './AddressInfoModal';
import AddAddressForm from './AddAddressForm';
import { useDispatch, useSelector } from 'react-redux';
import AddressList from './AddressList';
import DeleteModal from './DeleteModal';
import toast from 'react-hot-toast';
import { deleteUserAddress } from '../../store/reducers/actions';

const AddressInfo = ({ address }) => {
  const [openAddressModal, setOpenAddressModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [selectedAddress,  setSelectedAddress]  = useState("");
  const addNewAddressHandler = () => {
          setSelectedAddress("");
          setOpenAddressModal(true);
  };
  const dispatch = useDispatch();
  const deleteAddressHandler = () => {
    dispatch(deleteUserAddress(
      toast,
      selectedAddress?.addressId,
      setOpenDeleteModal
    ))
  };
  const noAddressExist = !address || address.length === 0;
  const { isLoading, btnLoader } = useSelector((state) => state.errors);
  return (
    <div className='pt-4'>
        {noAddressExist ? (
            <div
              className="
                p-10
                rounded-3xl
                max-w-xl
                mx-auto
                flex
                flex-col
                items-center
                justify-center
                backdrop-blur-xl
                bg-white/10
                border
                border-white/20
                shadow-[0_20px_60px_rgba(168,85,247,0.25)]
                  hover:scale-[1.02]
                  transition-all
                  duration-500
              "
            >
                   <FaAddressBook
                        size={60}
                        className='text-purple-400 mb-5 drop-shadow-lg'
                      />
                    <h1 className='text-white text-center font-bold text-3xl'>
                No Address added yet..
              </h1>
              <p className='mb-4 text-center text-gray-300'>
                Please add your address to complete purchase
              </p>
              <button 
              onClick={addNewAddressHandler}
               className='
                        px-6
                        py-3
                        rounded-xl
                        bg-gradient-to-r
                        from-purple-600
                        to-pink-500
                        text-white
                        font-semibold
                        hover:scale-105
                        transition-all
                        duration-300
                        '>
                Add Address 
              </button>
            </div>
        ):(
            <div
                  className="
                  relative
                  p-6
                  rounded-3xl
                  max-w-4xl
                  mx-auto
                  backdrop-blur-xl
                  bg-white/5
                  border border-white/10
                  ">
              <h1
                className="
                  text-white
                  text-center
                  font-bold
                  text-4xl
                  mb-8
                  drop-shadow-lg
                "
                       >
                  Select Address
              </h1>
             <p className="text-center text-gray-400 mb-8">
                {address.length} Saved Address(es)
              </p>
              {isLoading ? (
                     <div>
                      <CheckoutSkeleton/>  
                     </div> 
              ) : (
                <>
                <div className='space-y-4 pt-6'>
                  {/* <p>Address List here....</p> */}
              <AddressList
                  addresses={address}
                  setSelectedAddress={setSelectedAddress}
                  setOpenAddressModal={setOpenAddressModal}
                  setOpenDeleteModal={setOpenDeleteModal}
                />
                 </div>
                {address.length > 0 && (
               <div className='mt-6 flex justify-center'>
                  <button
                   onClick={addNewAddressHandler}
                   className="
                                px-6
                                py-3
                                rounded-xl
                                bg-gradient-to-r
                                from-purple-600
                                to-pink-500
                                text-white
                                font-semibold
                                hover:scale-105
                                transition-all
                                duration-300
                                ">
                       Add More 
                  </button>
                 </div>
                )} 
                </>
              )
            }
            
            </div>
        )}
     <AddressInfoModal
     open={openAddressModal}
     setOpen={setOpenAddressModal}>
      <AddAddressForm
      address ={selectedAddress}
      setOpenAddressModal= {setOpenAddressModal}/>
     </AddressInfoModal>
     
     <DeleteModal
     open={openDeleteModal}
     loader={btnLoader}
     setOpen={setOpenDeleteModal}
     title="Delete Address"
     onDeleteHandler={deleteAddressHandler}
     />
     
    </div>
  );
}

export default AddressInfo;