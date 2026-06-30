import { Triangle } from "react-loader-spinner";

const Loader = ({text}) => {
    return ( 
        <div className="flex justify-center items-center w-full h-[450px]">
            <div className="flex flex-col items-center gap-1">
              <Triangle  
                visib le={true}
                height="80" 
                width="80"
                color="#4682b4"
                ariaLabel="triangle-loading"
                wrapperStyle={{}}
                wrapperClass=""/>
                <p className="text-slate-950">
                    {text ? text : "Please Wait...." }
                </p>
                </div>
                </div>
            );
}
export default Loader;