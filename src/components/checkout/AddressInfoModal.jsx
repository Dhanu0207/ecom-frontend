import { Description, Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
import React from 'react'
import { FaTimes } from 'react-icons/fa'

const AddressInfoModal = ({open, setOpen, children}) => {
  return (
     <Dialog open={open} onClose={() => setOpen(false)} className="relative z-50">
        {/* The backdrop, rendered as a fixed sibling to the panel container */}
        <DialogBackdrop className="fixed inset-0 bg-black/70 backdrop-blur-md" />
        {/* Full-screen container to center the panel */}
        <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
          {/* The actual dialog panel  */}
          <DialogPanel
                className="
                  relative
                  w-full
                  max-w-2xl
                  mx-auto
                  overflow-hidden
                  rounded-3xl
                  bg-slate-900/80
                  backdrop-blur-2xl
                  border
                 border-purple-400/40
                  shadow-[0_20px_80px_rgba(168,85,247,0.35)]
                "
              >
            {/* <DialogTitle className="font-bold">Deactivate account</DialogTitle>
            <Description>This will permanently deactivate your account</Description>
            <p>Are you sure you want to deactivate your account? All of your data will be permanently removed.</p> */}
           <div className='px-8 py-8'>
            {children}
           </div>
            {/* <div className="flex gap-4">
              <button onClick={() => setOpen(false)}>Cancel</button>
              <button onClick={() => setOpen(false)}>Deactivate</button>  
            </div> */}
            <div className='absolute top-5 right-5'>
              <button onClick={() => setOpen(false)} type='button'>
                <FaTimes
                 className='text-white hover:text-pink-400 transition-all duration-300'
                              size={22}
                            />
              </button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
  )
}

export default AddressInfoModal