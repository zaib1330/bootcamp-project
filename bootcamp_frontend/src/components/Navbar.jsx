import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CgProfile } from "react-icons/cg";
import { IoMdMenu } from "react-icons/io";
import SideNavBar from "./SideNavBar"; // ✅ reuse your sidebar component

const Navbar = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  // Get user from localStorage
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/Signin");
  };

  return (
    <>
      <nav className="flex justify-between h-[10vh] items-center px-6 py-4 bg-[#090808] text-white">
        {/* Logo */}
        <h1 className="text-xl font-bold text-yellow-400">Learnify</h1>

        {/* Right side */}
        <div className="flex items-center gap-4">
          {!user ? (
            <>
            <Link to="/"><button className="px-2 py-1 rounded-lg bg-yellow-400 text-black font-semibold hover:bg-yellow-500">
                Home
              </button></Link>
              <Link
                to="/signup"
                className="px-2 py-1 rounded-lg bg-yellow-400 text-black font-semibold hover:bg-yellow-500"
              >
                Sign Up
              </Link>
              <Link
                to="/Signin"
                className="px-2 py-1 rounded-lg bg-yellow-400 text-black font-semibold hover:bg-yellow-500"
              >
                Sign In
              </Link>
            </>
          ) : (
            <>
              {/* Hamburger Menu */}
              <button
                onClick={() => setOpen(true)}
                className="text-3xl hover:text-gray-300"
              >
                <IoMdMenu />
              </button>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="px-2 py-1 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600"
              >
                Logout
              </button>

              {/* Avatar */}
              <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-700 flex items-center justify-center">
                {user.Url ? (
                  <img
                    src={user.Url}
                    alt="avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <CgProfile className="text-2xl text-white" />
                )}
              </div>
            </>
          )}
        </div>
      </nav>

      {/* Sidebar */}
      <SideNavBar open={open} setOpen={setOpen} />
    </>
  );
};

export default Navbar;
