import React from 'react'
import { FaBuilding, FaCheckCircle, FaEdit, FaStreetView, FaTrash } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { MdLocationOn, MdPinDrop, MdPublic } from "react-icons/md";
import { selectUserCheckoutAddress } from '../../store/reducers/actions';
 
const AddressList = ({addresses, setSelectedAddress, setOpenAddressModal, setOpenDeleteModal } ) => {
   const dispatch = useDispatch();
//    const selectedUserAddress = addresses[1];
//    const selectedUserAddress = addresses?.[0];
const { selectedUserCheckoutAddress } = useSelector((state) => state.auth);
    const onEditButtonHandler  = (addresses) => {
        setSelectedAddress(addresses);
        setOpenAddressModal(true);  
    };

    const onDeleteButtonHandler= (addresses) => {
          setSelectedAddress(addresses); 
          setOpenDeleteModal(true);
    };
   
   const handleAddressSelection = (addresses) => {
    dispatch(selectUserCheckoutAddress(addresses));
   };
   console.log("Addresses Data:", addresses);
console.log("Type:", typeof addresses);
    return (
    <div className='space-y-4 '>
        {addresses.map((address) => (
            <div
            key={address.addressId}
            onClick={() => handleAddressSelection(address)}
            className={`
                        p-5
                        rounded-2xl
                        cursor-pointer
                        relative
                        transition-all
                        duration-300
                        border
                        ${
                        selectedUserCheckoutAddress?.addressId === address.addressId
                           ? "bg-purple-500/20 border-purple-400 shadow-[0_0_25px_rgba(168,85,247,0.4)]"
                           : "bg-white/5 border-white/10 hover:bg-white/10"
                        }
                        `}> 
            <div className='flex items-start'>
                <div className='space-y-1'>
                    <div className='flex items-center'>
                       <FaBuilding size={14} className='mr-2 text-purple-300'/>
                       <p className="font-semibold text-white">{address.buildingName}</p>
                      {selectedUserCheckoutAddress?.addressId === address.addressId && (
                       <FaCheckCircle className='text-purple-400 ml-2 text-lg'/>
                      ) }
                    </div>
                    <div className='flex items-center'>
                       <FaStreetView size={17} className='mr-2 text-gray-400'/>
                       <p className="text-gray-300">
                              {address.street}
                              </p>
                    </div>
                    <div className='flex items-center'>
                       <MdLocationOn size={17} className='mr-2 text-gray-400'/>
                       <p className="text-gray-300">
                                       {address.city}, {address.state}
                                       </p>
                    </div>
                     <div className='flex items-center'>
                      <MdPinDrop size={17} className='mr-2 text-gray-400'/>
                       <p className="text-gray-300">
                        {address.pincode}
                        </p>
                    </div>
                    <div className='flex items-center'>
                       <MdPublic size={17} className='mr-2 text-gray-400'/>
                       <p className="text-gray-300">
                                    {address.country}
                                    </p>
                    </div>
                </div>
            </div> 
            <div className='flex gap-3 absolute top-4 right-2'>
                 <button
                     onClick={(e) => {
                        e.stopPropagation();
                        onEditButtonHandler(address);
                     }}
                     >
                    <FaEdit size={18} className='text-teal-700'/>
                 </button>
                 <button
                     onClick={(e) => {
                        e.stopPropagation();
                        onDeleteButtonHandler(address);
                     }}
                     >
                 <FaTrash size={17} className='text-rose-600'/>
                 </button>

            </div>   
                
        </div>
        ))}
    </div>
  )
}

export default AddressList;