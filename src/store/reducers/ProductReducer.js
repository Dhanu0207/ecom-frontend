import { act } from "react";

const intitialState={
    products:[],
    categories: [],
    pagination:{},

};
export const productReducer=(state =intitialState,action)=>{
   switch(action.type){
    case "FETCH_PRODUCTS":
        return {
               ...state,
               products:action.payload,
               pagination:{
                ...state.pagination,
                pageNumber:action.pageNumber,
                pageSize:action.pageSize,
                totalElements:action.totalElements,
                totalPages:action.totalPages,
                lastPage:action.lastPage,
               },
          };

      
          case "FETCH_CATEGORIES":
            return{
                ...state,
                categories : action.payload,
                 pagination:{
                ...state.pagination,
                pageNumber:action.pageNumber,
                pageSize:action.pageSize,
                totalElements:action.totalElements,
                totalPages:action.totalPages,
                lastPage:action.lastPage,
               },
            };

          
         default :
         return state;
   }
};
  //   case "FETCH_PRODUCTS":
        // return {
        //        ...state,
        //        products:action.payload,
        //        pagination:{
        //         ...state.pagination,
        //         pageNumber:action.pageNumber,
        //         pageSize:action.pageSize,
        //         totalElements:action.totalElements,
        //         totalPages:action.totalPages,
        //         lastPage:action.lastPage,
        //        },
        //   };
