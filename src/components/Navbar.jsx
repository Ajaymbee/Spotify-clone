

import React from "react";
import search from "../assets/search.png";
import install from "../assets/install.png";

const Navbar = () => {
  return (
    <div className="w-full h-14 bg-black flex flex-row items-center justify-between px-4 fixed top-0 left-0">
      {/*  LEFT SECTION */}
      <div className="flex flex-row items-center gap-4">
        {/* Spotify Logo */}
        <svg
          stroke="currentColor"
          fill="currentColor"
          viewBox="0 0 496 512"
          className="text-white"
          width="30px"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M248 8C111.1 8 0 119.1 0 256s111.1 248 248 248 248-111.1 248-248S384.9 8 248 8zm100.7 364.9c-4.2 0-6.8-1.3-10.7-3.6-62.4-37.6-135-39.2-206.7-24.5-3.9 1-9 2.6-11.9 2.6-9.7 0-15.8-7.7-15.8-15.8 0-10.3 6.1-15.2 13.6-16.8 81.9-18.1 165.6-16.5 237 26.2 6.1 3.9 9.7 7.4 9.7 16.5s-7.1 15.4-15.2 15.4zm26.9-65.6c-5.2 0-8.7-2.3-12.3-4.2-62.5-37-155.7-51.9-238.6-29.4-4.8 1.3-7.4 2.6-11.9 2.6-10.7 0-19.4-8.7-19.4-19.4s5.2-17.8 15.5-20.7c27.8-7.8 56.2-13.6 97.8-13.6 64.9 0 127.6 16.1 177 45.5 8.1 4.8 11.3 11 11.3 19.7-.1 10.8-8.5 19.5-19.4 19.5zm31-76.2c-5.2 0-8.4-1.3-12.9-3.9-71.2-42.5-198.5-52.7-280.9-29.7-3.6 1-8.1 2.6-12.9 2.6-13.2 0-23.3-10.3-23.3-23.6 0-13.6 8.4-21.3 17.4-23.9 35.2-10.3 74.6-15.2 117.5-15.2 73 0 149.5 15.2 205.4 47.8 7.8 4.5 12.9 10.7 12.9 22.6 0 13.6-11 23.3-23.2 23.3z"></path>
        </svg>

        <div className=' h-fit p-2 rounded-full'>
          <svg data-encore-id="icon" role="img" aria-hidden="true" fill='white' width="30px"

            class="e-91000-icon e-91000-baseline" viewBox="0 0 24 24"><path d="M13.5 1.515a3 3 0 0 0-3 0L3 5.845a2 2 0 0 0-1 1.732V21a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-6h4v6a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V7.577a2 2 0 0 0-1-1.732z"></path></svg>
        </div>

        {/* Search Box */}
        <div className="flex flex-row bg-gray-300/20 rounded-full p-2 hover:bg-gray-400/40 transition-all duration-500">
          <img
            src={search}
            alt="search"
            className="object-contain filter brightness-0 invert w-6"
          />
          <input
            className="placeholder:text-white/20 pl-2 text-white focus:outline-none bg-transparent"
            type="text"
            placeholder="What do you wanna play?"
          />
        </div>
      </div>

      {/*  RIGHT SECTION */}
      <div className="flex flex-row items-center gap-6">
        {/* Links */}
        <div className="flex flex-row gap-5 border-r border-gray-500 pr-6">
          <h3 className="text-gray-400 font-bold hover:scale-104 hover:text-white transition">Premium</h3>
          <h3 className="text-gray-400 font-bold hover:scale-104 hover:text-white transition">Support</h3>
          <h3 className="text-gray-400 font-bold hover:scale-104 hover:text-white transition">Download</h3>
        </div>

        {/* Install App */}
        <div className="flex flex-row items-center gap-4">
          <div className="flex items-center gap-2">
            <img
              src={install}
              alt="install"
              className="object-contain filter brightness-0 invert w-4"
            />
            <h3 className="text-gray-400 font-bold hover:scale-104 hover:text-white transition">
              Install App
            </h3>
          </div>
          <h3 className="text-gray-400 font-bold hover:scale-104 hover:text-white transition">
            Sign up
          </h3>
          <button className="bg-white rounded-full px-3 py-1 font-semibold hover:scale-105 transition">
            Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
