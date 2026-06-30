import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

// const PrivateRoute = ({ children }) => {
//   const { user } = useSelector((state) => state.auth);

//   return user?.id ? children : <Navigate to="/login" replace />;
// };

// export default PrivateRoute;
const PrivateRoute = ({ publicPage = false }) => {
    const { user } = useSelector((state) => state.auth);
    if(publicPage){
        return user ? <Navigate to="/" /> : <Outlet/>
    }
    return user ? <Outlet/> : <Navigate to= "/login"/>;
}
export default PrivateRoute;