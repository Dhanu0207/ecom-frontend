import {
  FaBell,
  FaMoon,
  FaSearch,
  FaUserCircle,
} from "react-icons/fa";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-40 h-20 bg-white/10 backdrop-blur-xl border-b border-white/20">
      <div className="h-full px-8 flex justify-between items-center">
        <div className="relative">
          <FaSearch className="absolute left-4 top-4 text-gray-300" />
          <input
            placeholder="Search..."
            className="pl-12 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white outline-none w-80"
          />

        </div>

        <div className="flex items-center gap-6 text-white text-xl">
          <FaMoon className="cursor-pointer" />
          <FaBell className="cursor-pointer" />
          <FaUserCircle className="text-4xl cursor-pointer" />
        </div>
      
      </div>
    </header>
  );
};

export default Navbar;