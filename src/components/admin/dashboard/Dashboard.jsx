import {
  FaBoxOpen,
  FaTags,
  FaShoppingCart,
  FaUsers,
  FaArrowUp,
} from "react-icons/fa";

import StatsCard from "./StatsCard";

const Dashboard = () => {
  return (
    <div className="space-y-8">

      {/* Heading */}

      <div>

        <h1 className="text-4xl font-bold text-white">
          Dashboard
        </h1>

        <p className="text-gray-400 mt-2">
          Welcome back Admin 👋
        </p>

      </div>

      {/* Stats Cards */}

      <div className="grid xl:grid-cols-4 md:grid-cols-2 gap-6">

        <StatsCard
          title="Total Products"
          value="128"
          icon={<FaBoxOpen />}
          color="bg-blue-500/20 text-blue-400"
        />

        <StatsCard
          title="Categories"
          value="14"
          icon={<FaTags />}
          color="bg-purple-500/20 text-purple-400"
        />

        <StatsCard
          title="Orders"
          value="326"
          icon={<FaShoppingCart />}
          color="bg-green-500/20 text-green-400"
        />

        <StatsCard
          title="Users"
          value="89"
          icon={<FaUsers />}
          color="bg-pink-500/20 text-pink-400"
        />

      </div>

      {/* Bottom Section */}

      <div className="grid lg:grid-cols-3 gap-6">

        {/* Sales Card */}

        <div
          className="
          lg:col-span-2
          rounded-3xl
          bg-white/10
          backdrop-blur-xl
          border
          border-white/20
          p-8
        "
        >

          <div className="flex justify-between">

            <div>

              <h2 className="text-2xl font-semibold text-white">
                Revenue
              </h2>

              <p className="text-gray-400 mt-2">
                Monthly Sales Overview
              </p>

            </div>

            <div
              className="
              h-14
              w-14
              rounded-2xl
              bg-green-500/20
              flex
              items-center
              justify-center
              text-green-400
              text-2xl
            "
            >
              <FaArrowUp />
            </div>

          </div>

          <div className="mt-12">

            <h1 className="text-6xl font-bold text-white">
              ₹2,45,000
            </h1>

            <p className="text-green-400 mt-3">
              +18% from last month
            </p>

          </div>

        </div>

        {/* Recent Activity */}

        <div
          className="
          rounded-3xl
          bg-white/10
          backdrop-blur-xl
          border
          border-white/20
          p-8
        "
        >

          <h2 className="text-2xl text-white font-semibold mb-6">
            Recent Activity
          </h2>

          {[
            "New Order Received",
            "Product Updated",
            "Category Added",
            "New User Registered",
            "Order Delivered",
          ].map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4 mb-5"
            >
              <div className="h-3 w-3 rounded-full bg-indigo-500" />

              <p className="text-gray-300">
                {item}
              </p>
            </div>
          ))}

        </div>

      </div>

    </div>
  );
};

export default Dashboard;