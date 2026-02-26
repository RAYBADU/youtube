import React from "react";

const Sidebar = () => {


// wanna implement the side bar slide in and out

  return (
    <aside className="w-auto text-sm px-2 py-4 bg-[#181817] text-white h-screen fixed top-14 left-0 max-md:hidden ">
      <ul className="mt-14 space-y-10">
        <li className=" cursor-pointer flex items-center flex-col hover:bg-[#0f0f0f] py-3">
          <i className="fa-solid fa-house "></i>
          Home
        </li>

        <li className=" cursor-pointer flex items-center flex-col hover:bg-[#0f0f0f] py-3">
          <i className="fa-solid fa-compass"></i>
          Explore
        </li>

        <li className=" cursor-pointer flex items-center flex-col hover:bg-[#0f0f0f] py-3">
          <i className="fa-brands fa-youtube "></i> Subscriptions
        </li>

        <li className=" cursor-pointer flex items-center flex-col hover:bg-[#0f0f0f] py-3">
          <i className="fa-solid fa-box-archive"></i>
          Library
        </li>

        <li className=" cursor-pointer flex items-center flex-col hover:bg-[#0f0f0f] py-3">
          <i className="fa-solid fa-user"></i>
          You
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
