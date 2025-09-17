import React, { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { IoMdClose } from "react-icons/io";

const SideNavBar = ({ open, setOpen }) => {
  const sidebarRef = useRef();

  // Close sidebar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [setOpen]);

  // NavLink active style
  const activeClass = "text-yellow-400 font-bold";
  const inactiveClass = "text-white hover:text-gray-300";

  return (
    <div
      ref={sidebarRef}
      className={`fixed top-0 left-0 h-full w-[250px] bg-[#1b1717b8] font-bold p-6 flex flex-col gap-6 text-2xl transform ${
        open ? "translate-x-0" : "-translate-x-full"
      } transition-transform duration-500 ease-in-out shadow-lg z-50`}
    >
      {/* Close Button */}
      <button
        className="self-end text-3xl hover:text-gray-300"
        onClick={() => setOpen(false)}
      >
        <IoMdClose />
      </button>

      {/* NavLinks */}
      <NavLink
        to="/create-bootcamp"
        onClick={() => setOpen(false)}
        className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
      >
        CREATE BOOTCAMP
      </NavLink>

      <NavLink
        to="/create-course"
        onClick={() => setOpen(false)}
        className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
      >
        CREATE COURSE
      </NavLink>

      <NavLink
        to="/update-bootcamp"
        onClick={() => setOpen(false)}
        className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
      >
        UPDATE BOOTCAMP
      </NavLink>

      <NavLink
        to="/AllBootCamp"
        onClick={() => setOpen(false)}
        className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
      >
        ALL BOOT CAMP
      </NavLink>
    </div>
  );
};

export default SideNavBar;
