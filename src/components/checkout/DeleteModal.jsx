import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import { FaTrash } from "react-icons/fa";
import Spinners from "../shared/Spinners";

export const DeleteModal = ({
  open,
  setOpen,
  title,
  onDeleteHandler,
  loader,
  setOpenDeleteModal,
}) => {
  return (
    <Dialog open={open} onClose={setOpen} className="relative z-50">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
      />

      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <DialogPanel
          transition
          className="
            w-full
            max-w-md
            rounded-2xl
            bg-white
            p-6
            shadow-2xl
            transition-all
          "
        >
          <div className="flex flex-col items-center text-center">
            <FaTrash className="text-red-500 text-5xl mb-4" />

            <h2 className="text-xl font-bold text-gray-800 mb-2">
              Delete Confirmation
            </h2>

            <p className="text-gray-600 mb-6">
              Are you sure you want to delete{" "}
              <span className="font-semibold">{title}</span> ?
            </p>

            <div className="flex gap-4 w-full">
              <button
                onClick={() => setOpen(false)}
                className="
                  flex-1
                  py-3
                  rounded-xl
                  border
                  border-gray-300
                  font-medium
                  hover:bg-gray-100
                  transition
                "
              >
                Cancel
              </button>

              <button
                onClick={onDeleteHandler}
                disabled={loader}
                className="
                  flex-1
                  py-3
                  rounded-xl
                  bg-red-600
                  text-white
                  font-medium
                  hover:bg-red-700
                  transition
                  disabled:opacity-50
                  flex
                  items-center
                  justify-center
                  gap-2
                "
              >
                {loader ? (
                  <>
                    <Spinners />
                    Deleting...
                  </>
                ) : (
                  "Delete"
                )}
              </button>
            </div>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
};

export default DeleteModal;