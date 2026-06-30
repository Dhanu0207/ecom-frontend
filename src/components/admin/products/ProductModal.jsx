import { Dialog, DialogPanel } from "@headlessui/react";
import ProductForm from "./ProductForm";

const ProductModal = ({
  open,
  setOpen,
  product,
}) => {
  return (
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      className="relative z-50"
    >
      {/* Backdrop */}
      <div
        className="
        fixed
        inset-0
        bg-black/60
        backdrop-blur-sm
      "
      />

      <div
        className="
        fixed
        inset-0
        flex
        items-center
        justify-center
        p-4
      "
      >
        <DialogPanel
          className="
          w-full
          max-w-4xl
          rounded-3xl
          bg-white/10
          backdrop-blur-2xl
          border
          border-white/20
          shadow-2xl
          p-8
        "
        >
          <div className="flex justify-between items-center mb-8">

            <h2 className="text-3xl font-bold text-white">

              {product ? "Edit Product" : "Add Product"}

            </h2>

            <button
              onClick={() => setOpen(false)}
              className="
              h-10
              w-10
              rounded-full
              bg-red-500
              hover:bg-red-600
              text-white
            "
            >
              ✕

            </button>

          </div>

          <ProductForm
            product={product}
            setOpen={setOpen}
          />

        </DialogPanel>

      </div>

    </Dialog>
  );
};

export default ProductModal;