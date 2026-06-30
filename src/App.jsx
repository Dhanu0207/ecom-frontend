// import './App.css'
// import Home from './components/home/Home';
// import Products from './components/products/Products'
// import { BrowserRouter as Router,Routes,Route, Navigate } from 'react-router-dom'; 
// import NavBar from './components/shared/NavBar';
// import About from './components/About';
// import Contact from './components/Contact';
// import { Toaster } from 'react-hot-toast';
// import React from 'react';
// import Cart from './components/cart/Cart';
// import LogIn from './components/auth/LogIn';
// import PrivateRoute from './components/PrivateRoute';
// import Register from './components/auth/Register';
// import Checkout from './components/checkout/Checkout';
// import AdminLayout from './components/admin/layout/AdminLayout';
// import Dashboard from "./components/admin/dashboard/Dashboard";
// import ProductList from "./components/admin/products/ProductList";
// function App() {
// return(
//   <React.Fragment>
// <Router>
//   <NavBar/>
//    <Routes>
//      <Route path='/' element={ <Home/> }/>
//      <Route path='/' element={<Navigate to="/login " replace />} />
//     <Route path='/products' element={ <Products /> }/>
//      <Route path='/about' element={ <About /> }/>
//      <Route path='/contact' element={ <Contact /> }/>
//  <Route path='/cart' element={ <Cart /> }/>
 

//  <Route path='/' element={<PrivateRoute />}>
//  <Route path='/checkout' element={ <Checkout /> }/>
//  </Route>

//     <Route path='/' element={<PrivateRoute publicPage/>}>
//       <Route path='/login' element={ <LogIn  /> }/>
//       <Route path='/register' element={ <Register /> }/> 
//  </Route>
// {/* 
//     <Route path='/' element={<PrivateRoute />}>
//        {/* <Route path='/login' element={ <AdminLayout   /> }/> */}
//       {/* <Route path='/register' element={ <Register /> }/>  */}
//     {/* <Route path="/admin/*" element={<AdminLayout />} /> */}
//  {/* </Route> */}
//  <Route path="/admin" element={<PrivateRoute />}>
//     <Route element={<AdminLayout />}>
//         <Route index element={<Dashboard />} />
//         <Route path="dashboard" element={<Dashboard />} />
//         <Route path="products" element={<ProductList />} />
//     </Route>
// </Route>
//    </Routes>

// </Router>
// <Toaster position='bottom-center'/>
// </React.Fragment>
// )
// }

// export default App;
// //   <Routes>
// //     {/* <Route path='/' element={ <Home/> }/> */}
// //     <Route path='/' element={<Navigate to="/login" replace />} />
// //     <Route path='/products' element={ <Products /> }/>
// //     <Route path='/about' element={ <About /> }/>
// //     <Route path='/contact' element={ <Contact /> }/>
// //     <Route path='/cart' element={ <Cart /> }/>
// //     <Route path='/' element={<PrivateRoute publicPage/>}>
// //      <Route path='/login' element={ <LogIn  /> }/>
// //      <Route path='/register' element={ <Register /> }/> 
// // </Route>
// //   </Routes>
// {/* <Routes>

//   {/* Public Routes */}
//   // <Route element={<PrivateRoute publicPage />}>
//   //   <Route path="/login" element={<LogIn />} />
//   //   <Route path="/register" element={<Register />} />
//   // </Route>

//   // {/* Protected Routes */}
//   // <Route element={<PrivateRoute />}>
//   //   <Route path="/" element={<Home />} />
//   //   <Route path="/products" element={<Products />} />
//   //   <Route path="/about" element={<About />} />
//   //   <Route path="/contact" element={<Contact />} />
//   //   <Route path="/cart" element={<Cart />} />

//   //   {/* Add Profile Route */}
//   //   <Route path="/profile" element={<Profile />} />
//   // </Route>

// // </Routes> */}
import "./App.css";
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import Home from "./components/home/Home";
import Products from "./components/products/Products";
import About from "./components/About";
import Contact from "./components/Contact";
import Cart from "./components/cart/Cart";
import Checkout from "./components/checkout/Checkout";

import LogIn from "./components/auth/LogIn";
import Register from "./components/auth/Register";

import NavBar from "./components/shared/NavBar";
import PrivateRoute from "./components/PrivateRoute";

import AdminLayout from "./components/admin/layout/AdminLayout";
import Dashboard from "./components/admin/dashboard/Dashboard";
import ProductList from "./components/admin/products/ProductList";
import CategoryList from "./components/admin/categories/CategoryList";

import { Toaster } from "react-hot-toast";

function AppContent() {
  const location = useLocation();

  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminRoute && <NavBar />}

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} /> 
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />

        {/* Login/Register */}
        <Route element={<PrivateRoute publicPage />}>
          <Route path="/login" element={<LogIn />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* Protected User Routes */}
        <Route element={<PrivateRoute />}>
          <Route path="/checkout" element={<Checkout />} />
        </Route>

        {/* Admin Routes */}
        <Route element={<PrivateRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="products" element={<ProductList />} />
            <Route path="categories" element={<CategoryList />} />
          </Route>
        </Route>

        {/* Unknown Routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Toaster position="bottom-center" />
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;