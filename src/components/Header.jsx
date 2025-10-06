import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleBar } from "../utils/sideBarSlice";
import { serachItems } from "../utils/searchSlice";
import { Link } from "react-router-dom";

const Header = () => {
  const [searchText, setSearchText] = useState([]);

  const dispatch = useDispatch();
  const handleBarClick = () => {
    dispatch(toggleBar());
  };

  const handleSearchText = (e) => {
    setSearchText(e.target.value);
  };
  const handleOnSearchClick = () => {
    dispatch(serachItems(searchText));
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      dispatch(serachItems(searchText));
    }
  };
  return (
    <div className="flex items-center justify-between px-4 m-2">
      <div className="flex ">
        <img
          onClick={handleBarClick}
          className="h-5 cursor-pointer"
          alt="logo"
          src="\burger-menu.svg"
        />

        <img className="h-5 pl-8" alt="logo" src="\youtube-logo.svg" />
      </div>

      <div className="flex  justify-center w-3/4  ">
        <input
          value={searchText}
          type="text"
          className="w-2/4 rounded-l-full border-gray-400 border-2 px-3 py-2"
          placeholder="Serach"
          onChange={handleSearchText}
          onKeyDown={handleKeyDown}
        />

        <button
          onClick={handleOnSearchClick}
          className="rounded-r-full border-gray-400 cursor-pointer border-2 border-l-0 p-2 mr-6"
        >
          🔍
        </button>

        <img className="h-8 my-1 " alt="logo" src="\micro.svg" />
      </div>
      <div className="flex items-center ">
        <button className="px-4 font-semibold rounded-full bg-gray-100 p-2">
          + Create
        </button>
        <img className="h-6 pl-6 pr-8" alt="logo" src="\notification.svg" />
        <img className="h-6" alt="logo" src="\user.jpg" />
      </div>
    </div>
  );
};

export default Header;
