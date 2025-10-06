import React from "react";

export const VideoCard = ({ info }) => {
  if (!info) return null;

  const { snippet, statistics } = info;
  const { channelTitle, thumbnails, title, publishedAt } = snippet;

  return (
    <div className="w-80 p-1 m-1 ">
      <div>
        <img
          className="rounded-xl"
          alt="thumbnails"
          src={thumbnails.medium.url}
        />
      </div>
      <h1 className="font-semibold">{title}</h1>
      <p>{channelTitle}</p>
      <span>{statistics.viewCount} views</span>.<span>{publishedAt} </span>
    </div>
  );
};
