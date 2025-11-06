import Avatar from "@mui/material/Avatar";
import React from "react";

const StoryCircle = () => {
  return (
    <div>
      <div className="flex flex-col items-center mr-4 cursor-pointer">
        <Avatar
          sx={{ width: "5rem", height: "5rem" }}
          src="https://cdn.pixabay.com/photo/2025/09/03/13/33/cat-9813484_1280.jpg"
        ></Avatar>
        <p>Codewith...</p>
      </div>
    </div>
  );
};

export default StoryCircle;
