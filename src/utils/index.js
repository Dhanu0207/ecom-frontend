// export const bannerLists = [
//       {
//     id: 1,
//     image: "https://placehold.co/600x400.png",
//     title: "Home Comfort",
//     subtitle: "Living Room",
//     description: "Upgrade your space with cozy and stylish sofas"
//   },
//   {
//     id: 2,
//     image: "https://placehold.co/600x400.png",
//     title: "Entertainment Hub",
//     subtitle: "Smart TV",
//     description: "Experience the latest in home entertainment"
//   },
//   {
//     id: 3,
//     image: "https://placehold.co/600x400.png",
//     title: "Modern Furniture",
//     subtitle: "Bedroom Collection",
//     description: "Transform your bedroom with elegant furniture"
//   }
//   export const bannerLists = [
//   {
//     id: 1,
//     images: "https://picsum.photos/600/400?random=1",
//     title: "Home Comfort",
//     subtitle: "Living Room",
//     description: "Upgrade your space with cozy and stylish sofas",
//     image:"https://placehold.co/600x400/png"
//   },
//   {
//     id: 2,
//     images: "https://picsum.photos/600/400?random=2",
//     title: "Entertainment Hub",
//     subtitle: "Smart TV",
//     description: "Experience the latest in home entertainment",
//     image:"https://placehold.co/600x400/png"
//   },
//   {
//     id: 3,
//     images: "https://picsum.photos/600/400?random=3",
//     title: "Modern Furniture",
//     subtitle: "Bedroom Collection",
//     description: "Transform your bedroom with elegant furniture",
//     image:"https://placehold.co/600x400/png"
//   }
// ];
import { href } from "react-router-dom";
import {
  bannerImageOne,
  bannerImageThree,
  bannerImageTwo
} from "./constants";
import { Icon } from "@mui/material";
import { FaBoxOpen, FaHome, FaStore, FaTachometerAlt, FaThList } from "react-icons/fa";
import { current } from "@reduxjs/toolkit";

// ];
export const bannerLists = [
  {
    id: 1,
    title: "Home Comfort",
    subtitle: "Living Room",
    description: "Upgrade your space with cozy and stylish sofas",
    image: bannerImageOne,
    bgColor:
  "bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400",
  },
  {
    id: 2,
    title: "Entertainment Hub",
    subtitle: "Smart TV",
    description: "Experience the latest in home entertainment",
    image: bannerImageTwo,
    bgColor:  "bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500",
  },
  {
    id: 3,
    title: "Playful Picks",
    subtitle: "Kids Clothing",
    description: "Bright and fun styles for kids",
    image: bannerImageThree,
    bgColor:
"bg-gradient-to-r from-emerald-500 via-green-500 to-lime-500",
  },
];

export const adminNavigation = [
  {name:"Dashboard",
    href:"/admin",
    Icon: FaHome,
    current: true,
   },
   {name:"Products",
    href:"/admin/products",
    Icon: FaBoxOpen,
   },
   {name:"Categories",
    href:"/admin/categories",
    Icon: FaThList,  
  },
  {name:"Sellers",
    href:"/admin/sellers",
    Icon: FaStore,
  } 

];