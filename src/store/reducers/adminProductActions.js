import toast from "react-hot-toast";
import api from "../../api/api";
import { fetchProducts } from "./actions";

/*
=========================================
ADD PRODUCT
=========================================
*/

export const addProduct =
(categoryId, sendData, image, setOpen) =>
async (dispatch) => {

    try {

        dispatch({ type: "BUTTON_LOADER" });

        const { data } = await api.post(
            `/admin/categories/${categoryId}/product`,
            sendData
        );

        if(image){

            const formData = new FormData();

            formData.append("images", image);

            await api.put(
                `/products/${data.productId}/images`,
                formData,
                {
                    headers:{
                        "Content-Type":"multipart/form-data"
                    }
                }
            );

        }

        toast.success("Product Added Successfully");

        dispatch(
            fetchProducts(
                "pageNumber=0&pageSize=10"
            )
        );

        setOpen(false);

        dispatch({
            type:"IS_SUCCESS"
        });

    } catch(error){

        console.log(error);

        toast.error(
            error?.response?.data?.message ||
            "Failed to add product"
        );

        dispatch({
            type:"IS_ERROR",
            payload:error?.response?.data?.message
        });

    }

};

/*
=========================================
UPDATE PRODUCT
=========================================
*/

export const updateProduct =
(productId, sendData, image, setOpen) =>
async(dispatch)=>{

    try{

        dispatch({type:"BUTTON_LOADER"});

        await api.put(
            `/admin/products/${productId}`,
            sendData
        );

        if(image){

            const formData=new FormData();

            formData.append("images",image);

            await api.put(
                `/products/${productId}/images`,
                formData,
                {
                    headers:{
                        "Content-Type":"multipart/form-data"
                    }
                }
            );

        }

        toast.success("Product Updated");

        dispatch(
            fetchProducts(
                "pageNumber=0&pageSize=10"
            )
        );

        setOpen(false);

    }catch(error){

        console.log(error);

        toast.error(
            error?.response?.data?.message ||
            "Update Failed"
        );

    }

};

/*
=========================================
DELETE PRODUCT
=========================================
*/

export const deleteProduct =
(productId)=>
async(dispatch)=>{

    try{

        await api.delete(
            `/admin/products/${productId}`
        );

        toast.success("Deleted Successfully");

        dispatch(
            fetchProducts(
                "pageNumber=0&pageSize=10"
            )
        );

    }catch(error){

        console.log(error);

        toast.error(
            error?.response?.data?.message ||
            "Delete Failed"
        );

    }

};