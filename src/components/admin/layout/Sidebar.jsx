import {
  FaHome,
  FaBoxOpen,
  FaTags,
  FaShoppingCart,
  FaUsers,
  FaStore,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

import { NavLink } from "react-router-dom";

const menu = [
  {
    name: "Dashboard",
    icon: <FaHome />,
    path: "/admin/dashboard",
  },
  {
    name: "Products",
    icon: <FaBoxOpen />,
    path: "/admin/products",
  },
  {
    name: "Categories",
    icon: <FaTags />,
    path: "/admin/categories",
  },
  {
    name: "Orders",
    icon: <FaShoppingCart />,
    path: "/admin/orders",
  },
  {
    name: "Users",
    icon: <FaUsers />,
    path: "/admin/users",
  },
  {
    name: "Sellers",
    icon: <FaStore />,
    path: "/admin/sellers",
  },
  {
    name: "Analytics",
    icon: <FaChartBar />,
    path: "/admin/analytics",
  },
  {
    name: "Settings",
    icon: <FaCog />,
    path: "/admin/settings",
  },
];

const Sidebar = () => {
  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-white/10 backdrop-blur-xl border-r border-white/20 shadow-xl">

      <div className="h-20 flex items-center justify-center text-white text-3xl font-bold">
        D-SHOP
      </div>

      <div className="mt-8 px-5">

        {menu.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `w-full flex items-center gap-4 p-4 rounded-2xl mb-3 transition-all duration-300 ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "text-white hover:bg-white/20"
              }`
            }
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}

      </div>

      <div className="absolute bottom-8 left-0 w-full px-5">

        <button className="w-full flex items-center gap-4 bg-red-500 hover:bg-red-600 text-white p-4 rounded-2xl">

          <FaSignOutAlt />

          Logout

        </button>

      </div>

    </aside>
  );
};

export default Sidebar;