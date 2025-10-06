const GOOGLE_API_KEY = "AIzaSyCxYr_nL5e7bepHdCFvxDyItW5ZtNnqN-8";

export const YOTUBE_API =
  "https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=IN&key=" +
  GOOGLE_API_KEY;

export const BENGALI_YOUTUBE_API =
  "https://www.googleapis.com/youtube/v3/videos?part=snippet&q=বাংলা&type=video&regionCode=IN&relevanceLanguage=bn&maxResults=10&key=" +
  GOOGLE_API_KEY;

export const YOUTUBE_COMMENTS_API =
  "https://youtube.googleapis.com/youtube/v3/comments?part=snippet&parentId=UgzDE2tasfmrYLyNkGt4AaABAg&key=" +
  GOOGLE_API_KEY;
