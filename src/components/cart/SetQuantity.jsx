import { useState } from "react";

const btnStyles="border-[1.2px] border-slate-800 px-3 py-1 rounded ";
// const SetQuantity = ({
//     quantity,
//     cardCounter,
//     handleQtyIncrease,
//     handleQtyDecrease,

// }) =>  {
    
    const SetQuantity = ({
  quantity,
  cardCounter,
  handleQtyIncrease,
  handleQtyDecrease,
  handleQtyInputChange,

}) => {
    const [isEditing, setIsEditing] = useState(false);
 return(<div className="flex gap-8 items-center">
    {cardCounter ? null :  <div className="font-semibold">QUANTITY</div>}
    <div className="flex md:flex-row flex-col gap-4 items-center lg:text-[22px] text-sm">
        <button
        // disabled={quantity<=1}
        className={btnStyles}
        onClick={handleQtyDecrease}>
            -

        </button>

{isEditing ? (
  <input
    autoFocus
    type="number"
    value={quantity}
    onBlur={() => setIsEditing(false)}
    onChange={(e) => handleQtyInputChange(e.target.value)}
    className="w-14 text-center border rounded"
  />
) : (
  <div
    onClick={() => setIsEditing(true)}
    className="cursor-pointer text-red-500 px-3 py-1"
  >
    {quantity}
  </div>
)}
          {/* <div className="flex md:flex-row flex-col gap-4 items-center lg:text-[22px] text-sm"> */}
        <button
        // disabled={quantity>=1}
        className={btnStyles}
        onClick={handleQtyIncrease}>

            +

        </button>
    </div>
 </div>
)};
export default SetQuantity;
         {/* <input
  type="number"
  min="1"
  value={quantity}
  onChange={(e) => handleQtyInputChange(e.target.value)}
  className="w-14 text-center border rounded text-red-500"
/> */}