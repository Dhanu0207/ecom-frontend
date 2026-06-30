
import { Pagination, PaginationItem } from "@mui/material";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

const Paginations = ({ numberOfPage,totalProducts }) => {
    const [searchParams]= useSearchParams();
    const  pathname  =useLocation().pathname;
    const params = new URLSearchParams(searchParams);
    const navigate = useNavigate();
    const paramValue = searchParams.get("pageNumber")
             ? Number(searchParams.get("pageNumber"))
             : 1;
    const onChangeHandler = (event,value) => {
        params.set("pageNumber",value.toString());
        navigate(`${pathname}?${params}`);
    }         

 
    return (
     <div className="flex justify-center py-8">
    <Pagination
        count={numberOfPage}
        page={paramValue}
        siblingCount={0}
        boundaryCount={2}
        shape="rounded"
        color="primary"
        onChange={onChangeHandler}
        sx={{
            "& .MuiPaginationItem-root": {
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.3)",
            },
            "& .Mui-selected": {
                backgroundColor: "#9333ea !important",
                color: "#fff",
            },
        }}
    />
</div>
    )
};

export default Paginations;