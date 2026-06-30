import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
} from "@headlessui/react";

import CategoryForm from "./CategoryForm";

const CategoryModal = ({
  open,
  setOpen,
  category,
}) => {
  return (
    <Dialog
      open={open}
      onClose={setOpen}
      className="relative z-50"
    >
      <DialogBackdrop
        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
      />

      <div className="fixed inset-0 flex items-center justify-center p-4">

      <DialogPanel
        transition
       className="
            w-full
            max-w-lg
            rounded-3xl
            bg-white/10
            backdrop-blur-2xl
            border
            border-white/20
            p-8
            shadow-[0_0_50px_rgba(99,102,241,0.35)]
            duration-300
            data-[closed]:scale-95
            data-[closed]:opacity-0
              "
        >

          <CategoryForm
            category={category}
            setOpen={setOpen}
          />

        </DialogPanel>

      </div>

    </Dialog>
  );
};

export default CategoryModal;