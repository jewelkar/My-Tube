import React, { useEffect, useState } from "react";
import { VideoCard } from "./VideoCard";
import { YOTUBE_API } from "../utils/constant";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import store from "../utils/store";

const VideoSection = () => {
  const serachText = useSelector((store) => store.search.items);

  const [videos, setVideos] = useState("");

  useEffect(() => {
    fetchApi();
  }, []);
  const fetchApi = async () => {
    const data = await fetch(YOTUBE_API);
    const result = await data.json();

    setVideos(result.items);
  };

  const filterVideos =
    videos &&
    videos.filter(
      (video) =>
        video.snippet.title.toLowerCase().includes(serachText.toLowerCase()) ||
        video.snippet.channelTitle
          .toLowerCase()
          .includes(serachText.toLowerCase())
    );
  return (
    <div className="flex flex-wrap">
      {filterVideos &&
        filterVideos.map((video) => (
          <Link key={video.id} to={"/watch?v=" + video.id}>
            <VideoCard info={video} />
          </Link>
        ))}
    </div>
  );
};

export default VideoSection;
