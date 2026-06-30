
import toast from "react-hot-toast";
import api from "../../../api/api";
// import { data } from "react-router-dom";

export const fetchProducts = (queryString) => async (dispatch) => {
  console.log("Query:", queryString);

  try {
    dispatch({ type: "IS_FETCHING" });

    const response = await api.get(
      `/public/products?${queryString}`
    );

    console.log("Response:", response.data);

    const data = response.data;

    dispatch({
      type: "FETCH_PRODUCTS",
      payload: data.content,
      pageNumber: data.pageNumber,
      pageSize: data.pageSize,
      totalElements: data.totalElements,
      totalPages: data.totalPages,
      lastPage: data.lastPage,
    });

    dispatch({ type: "IS_SUCCESS" });
  } catch (error) {
    console.log(error);

    dispatch({
      type: "IS_ERROR",
      payload:
        error?.response?.data?.message || "Failed to fetch products",
    });
  }
};

export const fetchCategories = () => async (dispatch) => {
  try {
    dispatch({ type: "CATEGORY_LOADER" });

    const response = await api.get(`/public/categories`);
    console.log("Categories API Response:", response.data);

    const data = response.data;

    dispatch({
      type: "FETCH_CATEGORIES",
      payload: data.content,
      pageNumber: data.pageNumber,
      pageSize: data.pageSize,
      totalElements: data.totalElements,
      totalPages: data.totalPages,
      lastPage: data.lastPage,
    });

    dispatch({ type: "CATEGORY_SUCCESS" });
  } catch (error) {
    console.log(error);

    dispatch({
      type: "IS_ERROR",
      payload:
        error?.response?.data?.message   ||
        "Failed to fetch Categories",
    });
  }
};

export const addToCart = (data, qty = 1) =>
  (dispatch, getState) => {

    const { products } = getState().products;
    const { cart } = getState().carts;

    const getProduct = products.find(
      (item) => item.productId === data.productId
    );

    const cartItem = cart.find(
      (item) => item.productId === data.productId
    );

    const currentQty = cartItem ? cartItem.quantity : 0;
    const requestedQty = currentQty + qty;

    if (getProduct && getProduct.quantity >= requestedQty) {
      //  dispatch({
      //   type: "ADD_CART",
      //   payload: {
      //     ...data,
      //     quantity: qty,
      //   },
      // });
      dispatch({
  type: "ADD_CART",
  payload: {
    ...data,
    quantity: qty,
    stock: getProduct.quantity, // available stock
  },
});

      toast.success(`${data.productName} added to cart`);

      localStorage.setItem(
        "cartItems",
        JSON.stringify(getState().carts.cart)
      );
    } else {
      toast.error("Out of Stock");
    }
  };

export const increaseCartQuantity =
  (data, toast, currentQuantity, setCurrentQuantity) =>
  (dispatch, getState) => {

    if (currentQuantity + 1 > data.stock) {
      toast.error("Out of Stock");
      return;
    }

    const newQuantity = currentQuantity + 1;

    setCurrentQuantity(newQuantity);

    dispatch({
      type: "ADD_CART",
      payload: {
        ...data,
        quantity: newQuantity,
      },
    });

    localStorage.setItem(
      "cartItems",
      JSON.stringify(getState().carts.cart)
    );
  };

export const decreaseCartQuantity =
  (data, toast, currentQuantity, setCurrentQuantity) =>
  (dispatch, getState) => {

    if (currentQuantity <= 1) {
      toast.error("Minimum quantity is 1");
      return;
    }

    const newQuantity = currentQuantity - 1;

    setCurrentQuantity(newQuantity);

    dispatch({
      type: "ADD_CART",
      payload: {
        ...data,
        quantity: newQuantity,
      },
    });

    localStorage.setItem(
      "cartItems",
      JSON.stringify(getState().carts.cart)
    );
    }
    export const removeFromCart = (data, toast) => (dispatch, getState) => {
      dispatch({type : "REMOVE_CART" , payload: data});
      toast.success(`${data.productName} removed from cart`);
       localStorage.setItem(
      "cartItems",
      JSON.stringify(getState().carts.cart)
    ); 
  };
  export const authenticateSignInuser = 
  (sendData,toast, reset, navigate, setLoader) => async (dispatch) => {
      try{
          setLoader(true);
          const { data } = await api.post("/auth/signin",sendData);
          dispatch({ type: "LOGIN_USER" , payload: data });
          localStorage.setItem("auth",JSON.stringify(data));
          reset()
          toast.success("Login Success");
          navigate("/");
        }catch(error){
            console.log(error);
            toast.error(error?.response?.data?.message || "Internal Server Error");  
      } finally {
        setLoader(false); 
      }
  } 

  export const registerNewUser = 
  (sendData,toast, reset, navigate, setLoader) => async (dispatch) => {
      try{
          setLoader(true);
          const { data } = await api.post("/auth/signup",sendData);
          dispatch({ type: "LOGIN_USER" , payload: data });
          localStorage.setItem("auth",JSON.stringify(data));
          reset()
          toast.success(data?.message || "User Registered Successfully");
          navigate("/login");
        }catch(error){
            console.log(error);
            toast.error(error?.response?.data?.message ||error?.response?.data?.password || "Internal Server Error");  
      } finally {
        setLoader(false); 
      }
  } 
  
export const logOutUser = (navigate) => (dispatch) => {
  dispatch({type:"LOG_OUT"});

  localStorage.removeItem("auth");
  navigate("/login");
};
export const addUpdateUserAddress = (sendData, toast, addressId, setOpenAddressModal) =>
 async (dispatch, getState ) => {
  const { user } = getState().auth ;
     dispatch({ type:"BUTTON_LOADER" });  
       try{
        if(!addressId) {
          const { data } = await api.post("/addresses", sendData);
        } else {
         await api.put(`/addresses/${addressId}`, sendData); 
        }
          // const { data } = await api.post("/addresses", sendData);
          dispatch(getUserAddresses());
          toast.success("Address Saved Successfully");
          dispatch({ type:"IS_SUCCESS ", payload: null });  

        
        }catch(error){
            console.log(error);
            toast.error(error?.response?.data?.message || "Internal Server Error");  
            dispatch({ type:"IS_ERROR", payload: null });  
        } finally {
        setOpenAddressModal(false); 
      }
 
  // localStorage.removeItem("auth");
  // navigate("/login");
};

export const getUserAddresses = () => async (dispatch, getState) => {
  try {
    dispatch({ type: "IS_FETCHING" });

    const response = await api.get(`/addresses`);
    console.log("Categories API Response:", response.data);

    
    dispatch({
      type: "USER_ADDRESS",payload: response.data
    });

    dispatch({ type: "IS_SUCCESS" });
  } catch (error) {
    console.log(error); 

    dispatch({
      type: "IS_ERROR",
      payload:
        error?.response?.data?.message   ||
        "Failed to fetch User's Address",
    });
  }
};
export const deleteUserAddress = 
(toast, addressId, setOpenDeleteModal) => async (dispatch, getState) => {
  try {
    dispatch({ type: "BUTTON_LOADER" });
    await api.delete(`/addresses/${addressId}`);
    console.log("Categories API Response:", response.data);
    dispatch({ type: "IS_SUCCESS" });
    dispatch(getUserAddresses());
    dispatch(clearCheckoutAddress());
    toast.success("Address Saved Successfully"); 
  } catch (error) {
    console.log(error); 

    dispatch({
      type: "IS_ERROR",
      payload:
        error?.response?.data?.message   ||
        "Some Error Occured",
    });
  }finally{
     setOpenDeleteModal(false);
  }
};
export const clearCheckoutAddress = () => {
  return{
    type:"REMOVE_CHECKOUT_ADDRESS", 
  }
}
export const selectUserCheckoutAddress = (address) => {
      return{
        type: "SELECT_CHECKOUT_ADDRESS",
        payload: address,
      }
};

export const addPaymentMethod = (method ) => {
      return{
        type: "ADD_PAYMENT_METHOD",
        payload: method,
      }
};
 
 export const createUserCart = (sendCartItems) => async (dispatch, getState) => {
  try {
     dispatch({type: "IS_FETCHING" });
     await  api.post('/carts/create', sendCartItems);
     await dispatch(getUserCart());
  } catch (error) {
    console.log(error); 

    dispatch({
      type: "IS_ERROR",
      payload:
        error?.response?.data?.message   ||
        "Failed to create cart items",
     });
  }
};

 export const getUserCart = () => async (dispatch, getState) => {
  try {
     dispatch({type: "IS_FETCHING" });
     
    const {data} = await api.get('/carts/users/cart');
    dispatch({
      type: "GET_USER_CART_PRODUCTS",
      payload: data.products,
      totalPrice : data.totalPrice,
      cartId : data.cartId 
    })
    localStorage.setItem("cartItems", JSON.stringify(getState().carts.cart));
    dispatch({type: "IS_SUCCESS"});
  } catch (error) {
    console.log(error); 
    dispatch({
      type: "IS_ERROR",
      payload:
        error?.response?.data?.message   ||
        "Failed to fetch cart items",
     });
  }
};

  //  export const addToCart = (data, qty = 1 ) => 
//  (dispatch, getState) => {
//   console.log(getState());
//         const { products } =getState().products;
//         const getProduct =products.find(
//           (item) => item.productId === data.productId
//         );
//  const isQuantityExist = getProduct.quantity >= qty;
//  if(isQuantityExist){
//   dispatch({ type: "ADD_CART" , payload:{...data, quantity: qty}});
//   toast.success(`${data?.productName} added to the cart`);
//    localStorage.setItem("cartItems", JSON.stringify(getState().carts.cart));
        
//   }
//  else{
//       toast.error("Out of Stock");
//  }
         
//  };

  // if(isQuantityExist){
  //     const newQuantity =  currentQuantity + 1;
  //     setCurrentQuantity(newQuantity);
      
      // dispatch({
      //   type : "ADD_CART",
      //   payload:{...data, quantity: newQuantity + 1},

      // });
//       dispatch({
//   type: "ADD_CART",
//   payload: {
//     ...data,
//     quantity: newQuantity,
//   },
// });
//       localStorage.setItem("cartItems",JSON.stringify(getState().carts.cart));
//      } else {
//        toast.error("Quantity Reached to Limit");
//      }
//    };

  // export const increaseCartQuantity =
  //  (data,toast,currentQuantity,setCurrentQuantity) =>
  // (dispatch,getState) => {
  //       const { products } = getState().products;
  //   // const { cart } = getState().carts;
  //   const getProduct = products.find(
  //     (item) => item.productId === data.productId
  //   );  
  //    console.log(getState())
  //    const isQuantityExist = getProduct.quantity >= currentQuantity + 1;
//   export const increaseCartQuantity =
// (data, toast, currentQuantity, setCurrentQuantity) =>
// (dispatch, getState) => {

//   co nst { products } = getState().products;

//   const getProduct = products.find(
//     (item) => item.productId === data.productId
//   );

//   const isQuantityExist =
//     getProduct.quantity >= currentQuantity + 1;
// import { data } from "react-router-dom";
// import api from "../../../api/api";
// export const fetchProducts=(queryString)=> async (dispatch)=>{
//   console.log("Query:",queryString);
//   console.log("Response:",data);  
//   try{
//         dispatch({type:"IS_FETCHING"});
//      const { data }=await api.get(`/public/products?pageNumber=0&pageSize=2&${queryString}`);
//      dispatch({
//         type:"FETCH_PRODUCTS",
//         payload:data.content,
//         pageNumber:data.pageNumber,
//         pageSize:data.pageSize,
//         totalElements:data.totalElements,
//         totalPages:data.totalPages,
//         lastPage:data.lastPage,

//      });
//      dispatch({type:"IS_SUCCESS"});
//     }catch(error)
//     {
//       console.log(error);
//       dispatch({
//         type:"IS_ERROR",
//         payload:error?.response?.data?.message||"Failed to fetch products",

//       });
//     }
// }
// export const fetchCategories = ()=> async (dispatch)=>{
//     try{
//         dispatch({type:"CATEGORY_LOADER"});
//      const { data }=await api.get(`/public/categories`);
//      console.log("Categories API Response:", data);
//      dispatch({
//         type:"FETCH_CATEGORIES",
//         payload:data.content,
//         pageNumber:data.pageNumber,
//         pageSize:data.pageSize,
//         totalElements:data.totalElements,
//         totalPages:data.totalPages,
//         lastPage:data.lastPage,
//      });
//      dispatch({type:"CATEGORY_SUCCESS"});
//     }catch(error)
//     {
//       console.log(error);
//       dispatch({
//         type:"IS_ERROR",
//         payload:error?.response?.data?.message||"Failed to fetch Categories",

//       });
//     }
// }