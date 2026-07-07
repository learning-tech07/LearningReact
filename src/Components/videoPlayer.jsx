import React from "react";
import { useNavigate, useParams } from "react-router-dom";

const VideoPlayer = () => {

  const { videoId } = useParams();
  const navigate = useNavigate();

  return (
    <div>

      <h1>Video Player</h1>

      <h2>Playing Video : {videoId}</h2>

      <div>
        <p>AI Usage Limit</p>
      </div>

      <button
        onClick={() => {
          console.log("Saving Watch History...");
          navigate(-1);
        }}
      >
        Go Back
      </button>

      <button
        onClick={() => {
          navigate("/dashboard");
        }}
      >
        Go Analytics
      </button>

    </div>
  );
};

export default VideoPlayer;