import React from "react";

const Nav = () => {
  return (
    <nav className=" bg-[#181817] flex items-center justify-between px-6 py-3  text-white font-[roboto] fixed top-0 left-0 right-0 z-10 shadow-lg ">
      {/* Youtube logo and font */}

      {/* hamburger btn */}

      <div className="flex space-x-2 items-center ">
        <button>
          <i className="fa-solid fa-bars text-white cursor-pointer ml-3 max-md:ml-0 text-xl"></i>
        </button>
        <i className="fa-brands fa-youtube text-red-500 text-2xl max-md:text-lg "></i>
        <h2 className="font-bold text-lg ">YouTube</h2>
      </div>

      {/* search box */}
      <div className="flex items-center space-x-2 max-md:text-sm ">
        <input
          type="text"
          placeholder="Search"
          className="bg-black/50 border border-gray-700 rounded-l-full px-4 py-1 w-64 max-sm:w-24 focus:outline-none focus:border-white max-sm:hidden md:block "
        />
        <button className="bg-gray-900 hover:bg-gray-800 py-1 size-10 rounded-full">
          <i className="fa-solid fa-magnifying-glass cursor-pointer"></i>
        </button>

        <button className="bg-gray-900 size-8 rounded-full">
          <i className="fa-solid fa-microphone text-white cursor-pointer"></i>
        </button>
      </div>

      {/* notification and user profile */}

      <div className="flex items-center space-x-4 max-md:text-sm">
        <button className="flex items-center space-x-1 rounded-full bg-gray-900 px-2 py-1 cursor-pointer">
          <i className="fa-solid fa-plus text-white text-sm"></i>
          <p>Create</p>
        </button>

        <button className="cursor-pointer max-md:hidden">
          <i className="fa-solid fa-bell text-white cursor-pointer"></i>
        </button>
        <button className="bg-gray-500 rounded-full size-8 cursor-pointer">
          <i className="fa-solid fa-user text-white"></i>
        </button>
      </div>
    </nav>
  );
};

export default Nav;
