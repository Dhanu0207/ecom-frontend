
const InputField = ({
  label,
  id,
  type,
  errors,
  register,
  required,
  message,
  className,
  min,
  value,
  placeholder,
}) => {
  return (
    <div className="flex flex-col gap-2 w-full">

      <label
        htmlFor={id}
        className={`
          ${className || ""}
          font-medium
          text-sm
          text-white
        `}
      >
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        defaultValue={value}
        className={`
          ${className || ""}

          px-4
          py-3

          rounded-xl

          bg-white/10
          backdrop-blur-md

          border

          ${
            errors[id]?.message
              ? "border-red-400"
              : "border-white/20"
          }

          text-white

          placeholder:text-white/50

          outline-none

          focus:border-purple-400
          focus:ring-2
          focus:ring-purple-500/30

          transition-all
          duration-300
        `}
        {...register(id, {
          required: { value: required, message },

          minLength: min
            ? {
                value: min,
                message: `Minimum ${min} characters required`,
              }
            : undefined,

          pattern:
            type === "email"
              ? {
                  value:
                    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Invalid email",
                }
              : type === "url"
              ? {
                  value:
                    /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/[\w\-._~:/?#[\]@!$&'()*+,;=]*)?$/,
                  message: "Please enter a valid URL",
                }
              : undefined,
        })}
      />

      {errors[id]?.message && (
        <p className="text-red-400 text-sm font-medium">
          {errors[id]?.message}
        </p>
      )}
    </div>
  );
};

export default InputField;
// const InputField = ({
//     label,
//     id,
//     type,
//     errors,
//     register,
//     required,
//     message,
//     className,
//     min,
//     value,
//     placeholder,
// }) => {
//     return(
//      <div className="flex flex-col gap-1 w-full">
//       <label htmlFor="id"
//       className={`${className ? className :""

//       }font-semibold text-sm text-slate-800`}>
//       {label}
//       </label>
//       <input type={type}
//       placeholder={placeholder}
//       className={`${
//         className ? className : ""  
//       }px-2 py-2 border outline-none bg-transparent text-slate-800 rounded-md ${
//         errors[id]?.message ? "border-red-500":"border-slate-700"
//       }`} 
//       {...register(id, {
//         required: {value: required, message},
//         minLength: min
//         ? {value: min, message: `Minimum ${min} character is required`}
//         : null,
//         pattern:
//           //      type === id
//           //  ? {
//           //   value:/^[a-zA-Z0-9]+@(?:[a-zA-Z0-9]+\.)+com+$/,
//           //   message:"Invalid email"
//           //  }:
//            type === "email"
//            ? {
//             value:/^[a-zA-Z0-9]+@(?:[a-zA-Z0-9]+\.)\.com+$/,
//             message:"Invalid email"
//            }  
//            :
//            type === "url"
//            ?{
//               value: /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/[\w\-._~:/?#[\]@!$&'()*+,;=]*)?$/,
//             message:"Please enter a Valid URL"
//            }
//            :null,

//       })}
//       />
//       {errors[id]?.message && (
//         <p className="text-sm font-semibold text-red-600 mt-0 ">
//             {errors[id]?.message}
//         </p>
//       )}

//      </div> 
//    );
// };
// export default InputField;