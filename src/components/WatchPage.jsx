import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { closeBar } from "../utils/sideBarSlice";
import { useParams, useSearchParams } from "react-router-dom";
import { YOUTUBE_COMMENTS_API } from "../utils/constant";

const WatchPage = () => {
  // const closeBar = useSelector((store) => store.toggle.isOpen);
  const [comments, setComments] = useState();
  const dispatch = useDispatch();
  const [searchParamas] = useSearchParams();

  useEffect(() => {
    serachComments();
    dispatch(closeBar());
  }, []);
  const serachComments = async () => {
    const data = await fetch(YOUTUBE_COMMENTS_API);
    const result = await data.json();
    setComments(result.items);

    // console.log(result[0].items.snippet.textDisplay);
  };

  // const filterComments =
  //   comments &&
  //   comments.filter((comment) => comment.id == searchParamas.get("v"));
  // console.log(filterComments);

  return (
    <div className="p-2 m-2">
      <iframe
        className="rounded-xl"
        width="1000"
        height="600"
        src={"https://www.youtube.com/embed/" + searchParamas.get("v")}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      ></iframe>
      <div>
        <h1>Comments</h1>
        {comments &&
          comments.map((comment) => (
            <div key={comment.id}>{comment.snippet.textDisplay}</div>
          ))}
      </div>
    </div>
  );
};

export default WatchPage;
