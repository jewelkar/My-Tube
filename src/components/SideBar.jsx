import React from "react";
import { useSelector } from "react-redux";
import store from "../utils/store";
import { Link } from "react-router-dom";

const SideBar = () => {
  const isOpen = useSelector((store) => store.toggle.isOpen);
  if (!isOpen) return null;
  return (
    <div className="p-3 m-3 w-1/7 bg-gray-50">
      <div>
        <Link to={"/"}>
          <p>Home</p>
        </Link>

        <p>Shorts</p>
        <p>Subscriptions</p>
      </div>
      <div className="mt-4">
        <h1 className="font-semibold">You﹥ </h1>
        <p>History</p>
        <p>Playlists</p>
        <p>Your videos</p>
        <p>Your courses</p>
        <p>Watch later</p>
        <p>Liked Videos</p>
        <p>Downloads</p>
      </div>
      <div className="mt-4">
        <h1 className="font-semibold">Subscriptions﹥ </h1>
        <p>English Speeches</p>
        <p>Tedx Talks</p>
        <p>Firstposts</p>
        <p>Your courses</p>
        <p>Watch later</p>
        <p>Liked Videos</p>
      </div>
    </div>
  );
};

export default SideBar;
