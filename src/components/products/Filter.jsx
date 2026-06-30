import { FormControl,InputLabel, MenuItem, Select, Tooltip,Button } from "@mui/material";
import { useEffect, useState } from "react";
import {FiArrowDown, FiArrowUp, FiRefreshCw, FiSearch} from "react-icons/fi";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";


const Filter=({categories })=>{
    // const categories=[
    //     {categoryId:1,categoryname:"Electronics"},
    //     {categoryId:2,categoryname:"Clothing"},
    //     {categoryId:3,categoryname:"Furniture"},
    //     {categoryId:4,categoryname:"Books"},
    //     {categoryId:5,categoryname:"Toys"},             
    // ];
   const [searchParams] = useSearchParams();
   const params = new URLSearchParams(searchParams);
   const pathname = useLocation().pathname;
    const navigate = useNavigate();
    console.log("pathname =", pathname);

    const [category,setCategory]=useState("all");
    const [sortOrder,setSortOrder]=useState("asc");
    const [searchTerm,setSearchTerm]=useState("");

    useEffect(()=>{
        const currentCategory = searchParams.get("category") || "all";
        const currentSortOrder = searchParams.get("sortOrder") || "asc";
        const currentSearchTerm = searchParams.get("keyword") || "";
        setCategory(currentCategory);
        setSortOrder(currentSortOrder);
        setSearchTerm(currentSearchTerm);
    },[searchParams]);
   
    useEffect(()=>{
        const handler = setTimeout(()=>{
            if(searchTerm){
                searchParams.set("keyword",searchTerm);
            }else{
                searchParams.delete("keyword");
            }
            navigate(`${pathname}?${searchParams.toString()}`);
        },700)
        return()=>{
            clearTimeout(handler);
        };  
    },[searchParams,searchTerm,navigate,pathname]);

    const handleCategoryChange=(event)=>{
        const selectedCategory = event.target.value;
        if(selectedCategory==="all"){
            params.delete("category");
        }else{
            params.set("category",selectedCategory);
        }
        navigate(`${pathname}?${params}`)
        setCategory(event.target.value);
    };

    const toggleSortOrder=()=>{
        setSortOrder((prevOrder)=>{
            const newOrder = (prevOrder==="asc") ? "desc" : "asc" ;
            params.set("sortOrder",newOrder);
            navigate(`${pathname}?${params}`);
            return newOrder;
        })
    };
    const handleClearFilters=()=>{
           navigate({pathname : window.location.pathname});
    };
    return(
                // Search Bar//
        <div
            className="
                grid
                lg:grid-cols-[1fr_auto]
                gap-4
                items-center
            "
            >
            <div className="relative w-full">
                <input
                    type="text"
                    placeholder="Search Products"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="
                        w-full

                        bg-white/10
                        backdrop-blur-xl

                        border
                        border-white/20

                        rounded-2xl

                        py-3
                        pl-12
                        pr-4

                        text-white
                        placeholder:text-white/50

                        focus:outline-none
                        focus:border-yellow-300

                        transition-all
                    "
                    />
                <FiSearch
                className="
                    absolute
                    left-4
                    top-1/2
                    -translate-y-1/2
                    text-white/60
                "
                size={20}
                />
            </div>
              {/* Category selection */}
            <div className="flex sm:flex-row flex-col gap-4 items-center">
                <FormControl
                        size="small"
                        sx={{
                            minWidth: 140,

                            "& .MuiOutlinedInput-root": {
                            color: "white",
                            },

                            "& .MuiInputLabel-root": {
                            color: "rgba(255,255,255,0.7)",
                            },

                            "& .MuiSvgIcon-root": {
                            color: "white",
                            },

                            "& fieldset": {
                            borderColor: "rgba(255,255,255,0.2)",
                            },

                            "&:hover fieldset": {
                            borderColor: "rgba(255,255,255,0.4)",
                            },
                        }}
                        >
                            <InputLabel id="category-select-label"  >
                            Category
                            </InputLabel>
                            <Select
                            labelId="category-select-label"
                            value={category}
                            onChange={handleCategoryChange}
                            label="Category"
                            className="min-w-[120px] text-slate-800 border-slate-700">   
                               <MenuItem value="all">All</MenuItem>
                               {categories.map((item)=>(
                                  <MenuItem key={item.categoryId} value={item.categoryName}>
                                    {item.categoryName}
                                    </MenuItem>
                               ))}
                            </Select>
                    </FormControl>   
                    {/* Sort button & clear Filter */}
                    <Tooltip title={`Sorted by price:${sortOrder}`}>
                    <Button variant="contained" 
                     onClick={toggleSortOrder}
                     color="primary"
                     className="flex items-center gap-2 h-10 cursor-pointer">
                        SortBy
                        {sortOrder === "asc" ? (
                            <FiArrowUp size={20}/>
                        ):(
                            <FiArrowDown size={20}/>
                        )
}
                </Button>
                    </Tooltip>
                    <button onClick={handleClearFilters}
                    className="flex items-center gap-2 bg-rose-900 text-white px-3 py-2 cursor-pointer rounded-md transition duration-300 ease-in shadow-md focus:outline-none">
                        <FiRefreshCw className="font-semibold" size={16}/>
                        <span className="font-semibold">Clear Filter</span>
                    </button>
            </div>
        </div>

    )
}
export default Filter;